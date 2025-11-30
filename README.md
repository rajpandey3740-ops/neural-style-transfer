# Neural Style Transfer Frontend

A React application for neural style transfer built with Create React App.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## 📦 Deployment

### Vercel Deployment

This project is configured for seamless Vercel deployment:

1. **Connect your repository** to Vercel
2. **Deploy** - Vercel will automatically:
   - Detect it's a Create React App project
   - Install dependencies
   - Run the build command with proper permissions
   - Deploy the `build/` directory

The `vercel.json` configuration ensures proper permissions and build settings.

### Manual Deployment

You can deploy the `build/` folder to any static hosting service:

```bash
npm run build
# Then upload the build/ folder to your hosting service
```

## 🛠️ Available Scripts

- `npm start` - Run development server
- `npm run build` - Create production build
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (one-way operation)

## 🔧 Configuration Files

- **vercel.json** - Vercel deployment configuration
- **.vercelignore** - Files to exclude from Vercel deployment
- **package.json** - Project dependencies and scripts

## 🐛 Troubleshooting

### Vercel Build Error (Exit Code 126)

If you encounter `Command "npm run build" exited with 126`, this is due to permission issues with node_modules binaries. The `vercel.json` configuration in this repo fixes this automatically.

### Local Build Issues

If the build fails locally:

```bash
# Fix permissions on binaries
chmod +x node_modules/.bin/*

# Try building again
npm run build
```

## 📝 License

This project is private and not licensed for public use.
