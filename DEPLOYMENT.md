# Deployment Guide - Vercel

This guide will walk you through deploying the F1 Cinematic Website to Vercel, the recommended hosting platform for Next.js applications.

## 🚀 Prerequisites

- A [Vercel account](https://vercel.com/signup) (free tier available)
- Your project pushed to a Git repository (GitHub, GitLab, or Bitbucket)
- Node.js 18+ installed locally (for testing builds)

## 📦 Pre-Deployment Checklist

### 1. Verify Build

Test your production build locally:

```bash
npm run build
```

Ensure the build completes without errors. If you encounter issues:

- Fix TypeScript errors
- Resolve missing dependencies
- Check for environment variables

### 2. Environment Variables

Create a `.env.example` file (already in project) and document required variables:

```env
# Optional: Site URL for SEO
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Optional: Google Search Console verification
GOOGLE_VERIFICATION=your-verification-code
```

### 3. Optimize Assets

- Ensure images are optimized (use Next.js Image component)
- Compress large assets
- Remove unused dependencies

## 🌐 Deploying to Vercel

### Method 1: Vercel CLI (Recommended)

#### Step 1: Install Vercel CLI

```bash
npm i -g vercel
```

#### Step 2: Login to Vercel

```bash
vercel login
```

#### Step 3: Deploy

From your project root:

```bash
vercel
```

Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Your account or team
- **Link to existing project?** → No (first time) or Yes (updates)
- **Project name?** → `f1-cinematic-website` (or your choice)
- **Directory?** → `./` (current directory)
- **Override settings?** → No

#### Step 4: Production Deployment

For production:

```bash
vercel --prod
```

### Method 2: GitHub Integration (Recommended for Teams)

#### Step 1: Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

#### Step 2: Import Project on Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your Git repository
4. Vercel will auto-detect Next.js settings

#### Step 3: Configure Project

**Framework Preset**: Next.js (auto-detected)

**Build Command**: `npm run build` (default)

**Output Directory**: `.next` (default)

**Install Command**: `npm install` (default)

#### Step 4: Environment Variables

Add environment variables in Vercel dashboard:

1. Go to **Project Settings** → **Environment Variables**
2. Add variables:
   - `NEXT_PUBLIC_SITE_URL` = `https://your-domain.vercel.app`
   - `GOOGLE_VERIFICATION` = (if needed)

#### Step 5: Deploy

Click **"Deploy"** and wait for the build to complete.

## ⚙️ Vercel Configuration

### Automatic Configuration

Vercel automatically detects Next.js and configures:
- Build command: `next build`
- Output directory: `.next`
- Install command: `npm install`
- Node.js version: 18.x

### Custom Configuration (Optional)

Create `vercel.json` in project root for custom settings:

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["iad1"],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

## 🔧 Post-Deployment

### 1. Custom Domain (Optional)

1. Go to **Project Settings** → **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_SITE_URL` environment variable

### 2. Environment Variables for Production

Update production environment variables:

1. **Project Settings** → **Environment Variables**
2. Set `NEXT_PUBLIC_SITE_URL` to your production URL
3. Add any other required variables

### 3. Enable Analytics (Optional)

1. **Project Settings** → **Analytics**
2. Enable Vercel Analytics for performance monitoring

### 4. Preview Deployments

Every push to a branch creates a preview deployment:
- Preview URL: `https://your-project-git-branch.vercel.app`
- Automatic deployments for pull requests

## 🚀 Continuous Deployment

### Automatic Deployments

Vercel automatically deploys:
- **Production**: Pushes to `main` or `master` branch
- **Preview**: Pushes to other branches
- **Pull Requests**: Automatic preview URLs

### Manual Deployments

Redeploy from Vercel dashboard:
1. Go to **Deployments**
2. Click **"..."** on any deployment
3. Select **"Redeploy"**

## 📊 Monitoring & Analytics

### Vercel Analytics

Enable in project settings:
- Real-time performance metrics
- Web Vitals tracking
- User analytics

### Error Tracking

Consider integrating:
- **Sentry** for error tracking
- **LogRocket** for session replay
- **Vercel Logs** for server logs

## 🔒 Security Headers

Add security headers in `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
```

## 🐛 Troubleshooting

### Build Failures

**Error: Module not found**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

**Error: TypeScript errors**
```bash
# Check TypeScript configuration
npm run build
# Fix errors shown in output
```

**Error: Out of memory**
- Upgrade to Vercel Pro plan
- Or optimize build process
- Reduce bundle size

### Runtime Errors

**GSAP/ScrollTrigger errors**
- Ensure all animations use `useLayoutEffect`
- Validate DOM elements before animating
- Check for proper cleanup

**Three.js not rendering**
- Verify WebGL support
- Check browser console for errors
- Ensure client-side only rendering

### Performance Issues

**Slow page loads**
- Enable Vercel Edge Network
- Optimize images
- Use Next.js Image component
- Enable compression

**Large bundle size**
- Analyze bundle: `npm run build -- --analyze`
- Remove unused dependencies
- Use dynamic imports

## 📈 Performance Optimization

### Image Optimization

Use Next.js Image component:

```typescript
import Image from 'next/image'

<Image
  src="/image.jpg"
  alt="Description"
  width={1200}
  height={630}
  priority // For above-the-fold images
/>
```

### Font Optimization

Fonts are automatically optimized by Next.js:

```typescript
import { Orbitron } from 'next/font/google'

const orbitron = Orbitron({
  subsets: ['latin'],
  display: 'swap', // Prevents layout shift
})
```

### Code Splitting

Already implemented:
- Lazy loading with `React.lazy()`
- Dynamic imports for heavy components
- Route-based code splitting

## 🔄 Updating Deployments

### Automatic Updates

Pushes to main branch automatically trigger production deployment.

### Manual Updates

```bash
# Make changes
git add .
git commit -m "Update feature"
git push origin main

# Vercel automatically deploys
```

### Rollback

1. Go to **Deployments** in Vercel dashboard
2. Find previous working deployment
3. Click **"..."** → **"Promote to Production"**

## 📝 Deployment Checklist

- [ ] Build passes locally (`npm run build`)
- [ ] All environment variables set
- [ ] Custom domain configured (if applicable)
- [ ] Analytics enabled (optional)
- [ ] Security headers configured
- [ ] Error tracking set up (optional)
- [ ] Performance tested
- [ ] SEO meta tags verified
- [ ] Mobile responsiveness tested
- [ ] Cross-browser compatibility checked

## 🎯 Best Practices

1. **Always test builds locally** before deploying
2. **Use preview deployments** for testing
3. **Monitor performance** with Vercel Analytics
4. **Set up error tracking** for production
5. **Keep dependencies updated** regularly
6. **Optimize images** before uploading
7. **Use environment variables** for sensitive data
8. **Enable automatic deployments** for CI/CD

## 📞 Support

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Community](https://github.com/vercel/vercel/discussions)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

---

**Ready to deploy?** Follow the steps above and your F1 Cinematic Website will be live in minutes! 🚀
