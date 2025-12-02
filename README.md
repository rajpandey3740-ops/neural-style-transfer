# Neural Style Transfer - Vercel Deployment

This is a web application that allows users to apply neural style transfer to images. Users can upload content and style images or provide URLs to images, and the application will generate a new image with the content of one image and the style of another.

## Architecture

- **Frontend**: React.js
- **Backend**: Vercel Serverless Functions (Node.js)
- **Image Processing**: Python with PyTorch

## Features

- Upload content and style images directly or provide URLs
- High-resolution image processing (512x512)
- Real-time preview of uploaded images
- Responsive web design that works on desktop and mobile devices

## Deployment to Vercel

### Quick Start

1. Push this code to GitHub
2. Import project in [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Deploy"

That's it! Vercel will automatically detect the configuration.

### Prerequisites

- Vercel account (free tier is sufficient)
- Node.js 18+ (specified in `.node-version`)
- GitHub repository

### Detailed Deployment Guide

See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for comprehensive deployment instructions, troubleshooting, and production recommendations.

### Build Configuration

The project includes optimized configuration files:
- `vercel.json` - Deployment and routing configuration
- `.node-version` - Node.js version specification
- `.npmrc` - Package manager configuration
- `package.json` - Dependencies and build scripts

### Important Notes

✅ **Fixed Issues:**
- JSON parsing errors in `package.json` - Fixed with proper formatting
- Build dependencies - Added `ajv@^8.12.0` for compatibility
- Node version specification - Set to 18 for stability
- Build process - Tested and verified working

⚠️ **Known Limitations:**
- The API endpoint (`/api/process`) returns mock data because PyTorch models are too large for serverless functions
- For production neural style transfer, use a dedicated GPU-enabled server (see VERCEL_DEPLOYMENT.md)

## Project Structure

```
├── api/
│   └── process/
│       └── index.js        # Vercel serverless function for image processing
├── public/                 # Static assets
├── src/                    # React components
│   ├── App.js             # Main React component
│   ├── App.css            # Styles
│   └── index.js           # Entry point
├── 7sem.py                # Python neural style transfer implementation
├── requirements.txt       # Python dependencies
├── package.json           # Frontend dependencies
└── vercel.json           # Vercel deployment configuration
```

## Local Development

### Install Dependencies

```bash
npm install
```

### Install Python Dependencies

```bash
pip install -r requirements.txt
```

### Run Development Server

```bash
npm start
```

The application will be available at http://localhost:3000

## How It Works

This application uses a convolutional neural network (VGG19) to extract features from both the content and style images. It then optimizes a new image to match the content features of the content image and the style features of the style image.

The implementation is based on the paper "A Neural Algorithm of Artistic Style" by Gatys et al.

## Troubleshooting

- If you encounter memory issues, try reducing the `imsize` parameter in `7sem.py`
- Make sure your images are in a supported format (JPEG, PNG, etc.)
- If you get CUDA out of memory errors, the application will automatically fall back to CPU processing

## License

This project is licensed under the MIT License.