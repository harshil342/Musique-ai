# 🚀 GitHub & Vercel Deployment Guide

## Step 1: Push Your Code to GitHub

### Prerequisites
- Git installed on your computer
- GitHub account created

### Initialize Git Repository

Open your terminal/PowerShell in the project directory and run:

```powershell
# Initialize git repository
git init

# Add all files to staging
git add .

# Create first commit
git commit -m "Initial commit: AI Music Generation Platform"
```

### Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click the **"+"** icon in top right → **"New repository"**
3. Name it: `musique-ai` (or your preferred name)
4. **Don't** initialize with README (we already have code)
5. Click **"Create repository"**

### Push to GitHub

After creating the repository, GitHub will show you commands. Run:

```powershell
# Add GitHub as remote origin (replace YOUR-USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/musique-ai.git

# Rename branch to main (if needed)
git branch -M main

# Push code to GitHub
git push -u origin main
```

### Verify Upload
- Refresh your GitHub repository page
- You should see all your files uploaded

---

## Step 2: Deploy to Vercel (FREE)

### Why Vercel?
✅ **FREE tier includes:**
- Unlimited deployments
- 100GB bandwidth per month
- Automatic HTTPS
- **Made specifically for Next.js** (same company!)
- Serverless functions for API routes
- Automatic CI/CD from GitHub

### Deployment Steps

#### 1. Create Vercel Account
- Go to [vercel.com](https://vercel.com)
- Click **"Sign Up"**
- **Choose "Continue with GitHub"** (easiest option)
- Authorize Vercel to access your GitHub

#### 2. Import Your Repository
1. Click **"Add New"** → **"Project"**
2. Find your `musique-ai` repository
3. Click **"Import"**

#### 3. Configure Project
Vercel will auto-detect Next.js settings:

**Framework Preset:** Next.js ✅ (auto-detected)

**Root Directory:** `./` (leave as is)

**Build Command:** `npm run build` (auto-filled)

**Output Directory:** `.next` (auto-filled)

#### 4. Add Environment Variables
⚠️ **IMPORTANT:** Click **"Environment Variables"**

Add these variables (from your `.env.local` file):

| Name | Value |
|------|-------|
| `SONAUTO_API_KEY_1` | Your Sonauto API key |
| `GROQ_API_KEY_1` | Your Groq API key |
| `GROQ_API_KEY_2` | Your second Groq key (if you have one) |

**Note:** Don't include `NEXT_PUBLIC_` variables unless you specifically need them client-side.

#### 5. Deploy!
- Click **"Deploy"**
- Wait 2-3 minutes for build
- Vercel will give you a URL: `https://your-project.vercel.app`

### 🎉 Your App is LIVE!

---

## Step 3: Set Up Custom Domain (Optional)

### Free Vercel Subdomain
You automatically get: `your-project.vercel.app`

### Custom Domain (if you own one)
1. Go to Project Settings → Domains
2. Add your domain: `musique.ai`
3. Follow Vercel's DNS instructions
4. Vercel handles SSL automatically!

---

## Automatic Deployments

### How It Works
Every time you push to GitHub, Vercel automatically:
1. Detects the change
2. Builds your app
3. Deploys the new version
4. Updates your live site

### Making Updates

```powershell
# Make your code changes
# Then commit and push:

git add .
git commit -m "Updated hero animation"
git push

# Vercel automatically deploys! ✨
```

---

## Environment Variables Security

### ✅ DO's:
- Keep API keys in Vercel Environment Variables
- Never commit `.env.local` to GitHub
- Add `.env.local` to `.gitignore` (already done)

### ❌ DON'Ts:
- Don't hardcode API keys in code
- Don't share `.env.local` file
- Don't expose keys in client-side code

---

## Monitoring Your Deployment

### Vercel Dashboard Features:
- **Analytics:** Track visitors, page views
- **Logs:** Debug API routes and functions
- **Performance:** See build times and optimizations
- **Preview Deployments:** Test branches before merging

### Check Deployment Status:
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click your project
3. See deployment history and logs

---

## Troubleshooting

### Build Failed?
**Check Vercel Logs:**
1. Click on failed deployment
2. View build logs
3. Fix errors in your code
4. Push again

**Common Issues:**
- Missing environment variables
- TypeScript errors (run `npm run build` locally first)
- Import errors

### API Routes Not Working?
- Verify environment variables are set in Vercel
- Check function logs in Vercel dashboard
- Ensure API keys are valid

### Need Help?
- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Vercel Community: [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)

---

## Next Steps

✅ App deployed on Vercel
✅ Automatic deployments from GitHub
⬜ Set up Supabase for authentication (see SUPABASE_SETUP.md)
⬜ Add custom domain
⬜ Enable analytics
