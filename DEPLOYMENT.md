# Deployment Guide for LungFlow

## Quick Deploy Options

### Option 1: Vercel (Recommended - Easiest)

1. **Push your code to GitHub** (if not already):
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "Add New Project"
   - Import your GitHub repository (`DivPandey/games`)
   - **Important**: Set the **Root Directory** to `lungflow`
   - Vercel will auto-detect Vite settings
   - Click "Deploy"
   - Done! Your app will be live in ~2 minutes

3. **Vercel will automatically**:
   - Build your app (`npm run build`)
   - Deploy it
   - Give you a URL like `lungflow.vercel.app`
   - Set up automatic deployments on every push

### Option 2: Netlify

1. **Push to GitHub** (same as above)

2. **Deploy to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your repository
   - **Build settings**:
     - Base directory: `lungflow`
     - Build command: `npm run build`
     - Publish directory: `lungflow/dist`
   - Click "Deploy site"

### Option 3: GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

## Manual Deployment

If you want to deploy manually:

1. **Build the app**:
   ```bash
   npm run build
   ```

2. **Upload the `dist` folder** to any static hosting service:
   - Netlify Drop
   - Cloudflare Pages
   - AWS S3 + CloudFront
   - Any web server

## Environment Variables

No environment variables needed for this app!

## Custom Domain

After deployment, you can add a custom domain in:
- **Vercel**: Project Settings → Domains
- **Netlify**: Site Settings → Domain Management

## Troubleshooting

- **404 errors**: Make sure your hosting service is configured for SPA (Single Page Application) routing
- **Build fails**: Check that all dependencies are in `package.json`
- **Assets not loading**: Ensure base path is correct in `vite.config.ts`

