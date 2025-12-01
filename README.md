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

### Prerequisites

- Vercel account
- Node.js (v14 or higher)
- Python (3.7 or higher)

### Deployment Steps

1. Push this code to a GitHub repository

2. Go to [Vercel](https://vercel.com/) and create a new project

3. Import your GitHub repository

4. Configure the project settings:
   - Framework Preset: Create React App
   - Root Directory: Leave empty (or set to the directory containing this code)
   - Build Command: `npm run build`
   - Output Directory: `build`

5. Add environment variables if needed (none required for this app)

6. Deploy the project

### Vercel Configuration

The `vercel.json` file in this project contains the necessary configuration for deploying to Vercel:
- Static file serving for the React frontend
- Serverless function handling for the API endpoints
- Routing configuration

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