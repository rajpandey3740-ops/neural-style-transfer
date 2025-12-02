# Vercel Deployment Guide

This guide will help you deploy the Neural Style Transfer application to Vercel.

## Prerequisites

- A [Vercel account](https://vercel.com/signup) (free tier is sufficient)
- A [GitHub account](https://github.com/signup) to host your repository
- Git installed on your local machine

## Deployment Steps

### 1. Push Code to GitHub

If you haven't already pushed your code to GitHub:

```bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Neural Style Transfer app"

# Add GitHub remote (replace with your repository URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

### 2. Import Project to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Select "Import Git Repository"
4. Choose your GitHub repository
5. Click "Import"

### 3. Configure Build Settings

Vercel should automatically detect the project settings. Verify the following:

- **Framework Preset**: Create React App (auto-detected)
- **Root Directory**: `./` (leave blank)
- **Build Command**: `npm run build` (auto-detected)
- **Output Directory**: `build` (auto-detected)
- **Install Command**: `npm install` (auto-detected)

### 4. Deploy

Click "Deploy" and wait for the build to complete. This usually takes 1-3 minutes.

### 5. Access Your Application

Once deployed, Vercel will provide you with a URL like:
- Production: `https://your-project-name.vercel.app`

## Configuration Files

The following files are configured for Vercel deployment:

### `vercel.json`
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### `package.json`
Includes:
- Node.js engine specification (>=18.0.0)
- Build scripts for React
- All necessary dependencies

### `.node-version`
Specifies Node.js version 18 for consistent builds

### `.npmrc`
Configuration for stable package installation

## Troubleshooting

### Build Fails with "Cannot find module"

**Solution**: The dependencies are properly specified in `package.json`. Vercel will automatically install them.

### Build Timeout

**Solution**: Vercel's free tier has a 45-second build timeout. Our app builds in ~10 seconds, well within the limit.

### API Routes Not Working

**Solution**: The `/api/process` endpoint is a serverless function. Make sure the `api/process/index.js` file exists and is properly configured.

### Images Not Loading

**Solution**: 
1. Check that images are properly base64 encoded
2. Verify CORS settings if using external image URLs
3. Check browser console for errors

## Environment Variables

This application doesn't require environment variables for basic functionality. If you need to add any:

1. Go to your project in Vercel Dashboard
2. Navigate to "Settings" → "Environment Variables"
3. Add your variables
4. Redeploy the project

## Custom Domain

To add a custom domain:

1. Go to "Settings" → "Domains" in your Vercel project
2. Click "Add"
3. Enter your domain name
4. Follow the instructions to configure DNS

## Monitoring and Logs

- **Real-time Logs**: Available in the Vercel Dashboard under "Deployments"
- **Analytics**: Enable Vercel Analytics in your project settings
- **Error Tracking**: Check the Functions tab for serverless function errors

## Updating Your Deployment

Vercel automatically deploys when you push to your GitHub repository:

```bash
# Make your changes
git add .
git commit -m "Your commit message"
git push origin main
```

Vercel will automatically:
1. Detect the push
2. Build the project
3. Deploy to production

## Performance Optimization

The app is already optimized with:
- ✅ Production React build
- ✅ Code splitting
- ✅ Minification
- ✅ Gzip compression
- ✅ Asset optimization

## Limitations

### Serverless Function Limitations

The current implementation uses a mock response for image processing because:
- PyTorch and neural network models are too large for serverless functions
- Vercel serverless functions have size and execution time limits

### Production Recommendations

For actual neural style transfer processing, consider:
1. **Dedicated Server**: Deploy the Python backend on a service like:
   - AWS EC2
   - Google Cloud Compute
   - DigitalOcean Droplets
   
2. **Cloud Functions with GPU**: Use services that support GPU:
   - AWS Lambda with GPU
   - Google Cloud Functions
   - Azure Functions

3. **Hybrid Architecture**: Keep frontend on Vercel, backend elsewhere:
   - Frontend: Vercel (fast, CDN-distributed)
   - Backend: GPU-enabled cloud service
   - Communication: REST API or WebSockets

## Support

For issues:
- Check Vercel's [documentation](https://vercel.com/docs)
- Review build logs in Vercel Dashboard
- Check the [Vercel Community](https://github.com/vercel/vercel/discussions)

## License

MIT License - See LICENSE file for details
