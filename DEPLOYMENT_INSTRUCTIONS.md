# Deployment Instructions for Vercel

## Prerequisites
1. Make sure you have the Vercel CLI installed: `npm install -g vercel`
2. Log in to your Vercel account: `vercel login`

## Deploying to Vercel

### Option 1: Deploy with Vercel CLI
1. Open a terminal in the `vercel-app` directory
2. Run `vercel --prod` to deploy to production

### Option 2: Deploy using Git Integration
1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Connect your repository to Vercel through the Vercel dashboard
3. Configure the build settings:
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`

## Troubleshooting

If you encounter any issues during deployment:

1. **Build Issues**: Make sure all dependencies are properly listed in package.json
2. **API Route Issues**: The API endpoint at `/api/process` is designed to return mock data since PyTorch is too heavy for serverless functions
3. **Routing Issues**: The vercel.json file is configured to serve the React app from the build directory

## Important Notes

- The neural style transfer functionality uses PyTorch which is too heavy for Vercel's serverless functions
- The API endpoint returns mock data instead of performing actual image processing
- For a production implementation, you would need to use a dedicated server or a different cloud service that supports heavy computational tasks