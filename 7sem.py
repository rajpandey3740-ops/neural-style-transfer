import copy
import time
from io import BytesIO
import argparse
import sys
import os

import torch
import torch.nn as nn
import torch.optim as optim
import torchvision.models as models
import torchvision.transforms as transforms
from PIL import Image
import requests

# device
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print(f"Using device: {device}")

# small size for speed (increase for better quality)
imsize = 512  # Increased for higher resolution

# helper: load image from path or URL
def image_loader(image_source):
    loader = transforms.Compose([
        transforms.Resize(imsize),
        transforms.CenterCrop(imsize),
        transforms.ToTensor()
    ])

    if isinstance(image_source, str) and (image_source.startswith("http://") or image_source.startswith("https://")):
        print("Downloading image from URL...")
        resp = requests.get(image_source, timeout=15)
        resp.raise_for_status()
        img = Image.open(BytesIO(resp.content)).convert("RGB")
    else:
        img = Image.open(image_source).convert("RGB")

    img = loader(img).unsqueeze(0)  # add batch dim
    return img.to(device, torch.float32)


# show tensor as image (expects batch size 1)
def imshow(tensor, title=None):
    tensor = tensor.cpu().clone().squeeze(0)
    img = transforms.ToPILImage()(tensor)
    plt.imshow(img)
    if title:
        plt.title(title)
    plt.axis("off")
    plt.pause(0.001)


# Gram matrix for style loss (expects input shape (1, C, H, W))
def gram_matrix(input_tensor):
    b, c, h, w = input_tensor.size()
    assert b == 1, "gram_matrix expects batch size 1"
    features = input_tensor.view(c, h * w)
    G = torch.mm(features, features.t())
    return G.div(c * h * w)


# Content loss module
class ContentLoss(nn.Module):
    def __init__(self, target):
        super().__init__()
        self.target = target.detach()
        self.loss = 0.0

    def forward(self, input):
        self.loss = nn.functional.mse_loss(input, self.target)
        return input


# Style loss module
class StyleLoss(nn.Module):
    def __init__(self, target_feature):
        super().__init__()
        self.target = gram_matrix(target_feature).detach()
        self.loss = 0.0

    def forward(self, input):
        G = gram_matrix(input)
        self.loss = nn.functional.mse_loss(G, self.target)
        return input


# Normalization module
class Normalization(nn.Module):
    def __init__(self, mean, std):
        super().__init__()
        mean = torch.tensor(mean).view(-1, 1, 1).to(device)
        std = torch.tensor(std).view(-1, 1, 1).to(device)
        self.mean = mean
        self.std = std

    def forward(self, img):
        return (img - self.mean) / self.std


# attempt to load MobileNetV2 with modern and fallback APIs
print("Loading VGG19 (feature extractor)...")
try:
    cnn = models.vgg19(weights=models.VGG19_Weights.DEFAULT).features.to(device).eval()
except Exception:
    # fallback for older torchvision versions
    cnn = models.vgg19(pretrained=True).features.to(device).eval()

for p in cnn.parameters():
    p.requires_grad = False

# which feature indices we will use (these are string names in our sequential model below)
# ---------------- REPLACEMENT START ----------------
def get_style_model_and_losses(cnn, style_img, content_img,
                               content_layers=['conv_4'],  # VGG19 usually likes deeper layers for content
                               style_layers=['conv_1', 'conv_2', 'conv_3', 'conv_4', 'conv_5']):
    
    cnn = copy.deepcopy(cnn)

    # normalization module
    normalization = Normalization([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]).to(device)

    # just in case the input images are on cpu, move them to device
    style_img = style_img.to(device)
    content_img = content_img.to(device)

    content_losses = []
    style_losses = []

    model = nn.Sequential(normalization)

    i = 0  # increment every time we see a conv
    for layer in cnn.children():
        
        # --- THE FIX FOR RUNTIME ERROR ---
        if isinstance(layer, nn.ReLU):
            layer.inplace = False
        # ---------------------------------

        if isinstance(layer, nn.Conv2d):
            i += 1
            name = 'conv_{}'.format(i)
        elif isinstance(layer, nn.ReLU):
            name = 'relu_{}'.format(i)
            # The inplace version is already handled above
            layer = nn.ReLU(inplace=False)
        elif isinstance(layer, nn.MaxPool2d):
            name = 'pool_{}'.format(i)
        elif isinstance(layer, nn.BatchNorm2d):
            name = 'bn_{}'.format(i)
        else:
            raise RuntimeError('Unrecognized layer: {}'.format(layer.__class__.__name__))

        model.add_module(name, layer)

        if name in content_layers:
            # add content loss:
            target = model(content_img).detach()
            content_loss = ContentLoss(target)
            model.add_module("content_loss_{}".format(i), content_loss)
            content_losses.append(content_loss)

        if name in style_layers:
            # add style loss:
            target_feature = model(style_img).detach()
            style_loss = StyleLoss(target_feature)
            model.add_module("style_loss_{}".format(i), style_loss)
            style_losses.append(style_loss)

    # now we trim off the layers after the last content and style losses
    for i in range(len(model) - 1, -1, -1):
        if isinstance(model[i], ContentLoss) or isinstance(model[i], StyleLoss):
            break
        model = model[:(i + 1)]

    return model, style_losses, content_losses
# ---------------- REPLACEMENT END ----------------

    # trim the model after the last loss module
    for j in range(len(model) - 1, -1, -1):
        if isinstance(model[j], ContentLoss) or isinstance(model[j], StyleLoss):
            break
    model = model[: (j + 1)]

    return model, style_losses, content_losses


def get_input_optimizer(input_img, lr=0.02):
    # optimize the pixels of the input image
    return optim.Adam([input_img.requires_grad_()], lr=lr)


def run_style_transfer(cnn, content_img, style_img, input_img,
                       num_steps=100, style_weight=5e4, content_weight=1):
    print("Building the style-transfer model...")
    model, style_losses, content_losses = get_style_model_and_losses(cnn, style_img, content_img)

    optimizer = get_input_optimizer(input_img)

    print("Optimizing...")
    start_time = time.time()
    for step in range(num_steps):
        # ensure valid image range
        input_img.data.clamp_(0, 1)
        optimizer.zero_grad()
        model(input_img)
        style_score = sum(sl.loss for sl in style_losses) * style_weight
        content_score = sum(cl.loss for cl in content_losses) * content_weight
        total_loss = style_score + content_score
        total_loss.backward()
        optimizer.step()

        if step % 20 == 0 or step == num_steps - 1:
            elapsed = time.time() - start_time
            print(f"Step {step}/{num_steps} | Style: {style_score.item():.2f} | Content: {content_score.item():.2f} | Elapsed: {elapsed:.1f}s")

    input_img.data.clamp_(0, 1)
    return input_img


def main():
    parser = argparse.ArgumentParser(description='Neural Style Transfer')
    parser.add_argument('--content-url', type=str, help='URL of content image')
    parser.add_argument('--style-url', type=str, help='URL of style image')
    parser.add_argument('--content-path', type=str, help='Path to content image file')
    parser.add_argument('--style-path', type=str, help='Path to style image file')
    
    args = parser.parse_args()
    
    # Determine content source
    if args.content_url:
        content_img = image_loader(args.content_url)
    elif args.content_path:
        content_img = image_loader(args.content_path)
    else:
        print("Error: Must provide either --content-url or --content-path")
        sys.exit(1)
    
    # Determine style source
    if args.style_url:
        style_img = image_loader(args.style_url)
    elif args.style_path:
        style_img = image_loader(args.style_path)
    else:
        print("Error: Must provide either --style-url or --style-path")
        sys.exit(1)
    
    # start from the content image
    input_img = content_img.clone()
    
    output = run_style_transfer(
        cnn, content_img, style_img, input_img,
        num_steps=100,
        style_weight=50000,
        content_weight=1
    )
    
    # save result
    output_np = output.cpu().clone().squeeze(0)
    output_image = transforms.ToPILImage()(output_np)
    output_image.save("styled_output.jpg")
    print("Output saved as 'styled_output.jpg'")


if __name__ == "__main__":
    main()
