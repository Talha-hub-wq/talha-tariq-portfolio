# 🌐 Vercel Deployment Guide - Detailed Steps

## Overview

This guide walks you through deploying your Talha Tariq portfolio to Vercel. Vercel is the platform created by the Next.js team, making it perfect for Next.js applications.

**Key Benefits:**
- ✅ Free hosting with unlimited bandwidth
- ✅ Automatic deployments from GitHub
- ✅ Custom domain support
- ✅ SSL certificates (HTTPS) included
- ✅ Fast global CDN
- ✅ Environment variable management

---

## Prerequisites

Before starting, ensure you have:

- [ ] GitHub account (https://github.com)
- [ ] Your portfolio code pushed to GitHub
- [ ] Formspree ID ready
- [ ] Internet connection

---

## Step-by-Step Deployment

### Step 1: Create Vercel Account

1. Visit: https://vercel.com/signup
2. Choose "Continue with GitHub"
3. Authorize Vercel to access your GitHub account
4. Click "Authorize vercel"
5. You'll be redirected to Vercel dashboard

**You now have a free Vercel account!** ✅

### Step 2: Import Your Repository

1. Click "New Project" button
2. Under "Import Git Repository", search for your repository:
   - Type: `talha-tariq-portfolio`
   - Select your repository from the list
3. Click "Select"

### Step 3: Configure Project

1. **Project Name**: `talha-tariq-portfolio` (auto-filled)
2. **Framework Preset**: `Next.js` (auto-detected after root directory is set)
3. **Root Directory**: Click **Edit** → set to `portfolio` → **Continue**

   > **Important:** The Next.js app is inside the `portfolio/` folder, not the repo root.
   > If Root Directory is `.`, the site will deploy but show **404 NOT_FOUND**.

4. **Build Command**: `npm run build` (default — leave as is)
5. **Output Directory**: `.next` (default — leave as is)

### Step 4: Add Environment Variables

This is crucial for the contact form to work!

1. Scroll down to "Environment Variables"
2. Click "Add" button
3. Fill in:
   - **Name**: `NEXT_PUBLIC_FORMSPREE_ID`
   - **Value**: Your Formspree ID (e.g., `xyzabc123456`)
4. Click "Add"
5. You should see the variable listed

### Step 5: Deploy

1. Click the blue "Deploy" button
2. Vercel will start building your project
3. You'll see a progress screen with:
   - Building...
   - Optimizing...
   - Finalizing...

**Wait for the checkmark** ✅

### Step 6: Get Your URL

After deployment completes:

1. You'll see "Congratulations! Your project has been successfully deployed"
2. Click "Visit" button or see the URL like:
   ```
   https://talha-tariq-portfolio.vercel.app
   ```

**Your portfolio is now LIVE!** 🎉

---

## Verify Deployment

### Check if Everything Works:

1. **Visit your portfolio URL** from the browser
2. **Test all sections:**
   - [ ] Header navigation works
   - [ ] Hero section loads
   - [ ] Projects section displays
   - [ ] Skills section shows all skills
   - [ ] Footer loads

3. **Test contact form:**
   - Fill in all fields with test data
   - Click "Send Message"
   - You should see "Message sent successfully"
   - Check your email for the submission

### If Contact Form Doesn't Work:

1. Check browser console:
   - Press F12 to open developer tools
   - Click "Console" tab
   - Look for error messages
2. Common issues:
   - Formspree ID not set correctly
   - Typo in environment variable name
   - Email not confirmed on Formspree

---

## Custom Domain (Optional)

### Add Your Custom Domain:

1. In Vercel dashboard, click your project
2. Go to "Settings" → "Domains"
3. Click "Add" button
4. Enter your domain name (e.g., `talhaportfolio.com`)
5. Follow DNS configuration instructions
6. Wait 24-48 hours for propagation

---

## Automatic Deployments

**Great News!** Vercel automatically deploys when you push to GitHub:

```bash
# Make changes locally
git add .
git commit -m "Update portfolio"
git push origin main

# Vercel automatically deploys!
```

You can monitor deployments in the Vercel dashboard.

---

## Environment Variables Management

### Adding More Variables Later:

1. Go to your project in Vercel
2. Click "Settings"
3. Click "Environment Variables"
4. Click "Add"
5. Enter name and value
6. Click "Add"
7. **Redeploy** to apply changes

### Important Note:

Variables starting with `NEXT_PUBLIC_` are available in browser code. Others are server-only (more secure).

---

## Monitoring & Logs

### View Deployment Logs:

1. Go to your project
2. Click "Deployments"
3. Click on any deployment
4. Click "View Logs" to see build output
5. Helpful for debugging issues

### Monitor Performance:

1. Click "Analytics"
2. View:
   - Page load times
   - Request counts
   - Error rates
   - Edge function usage

---

## Troubleshooting

### Problem: Build Fails

**Solution:**
1. Check build logs in Vercel dashboard
2. Common issues:
   - Missing environment variables
   - Syntax errors in code
   - Missing dependencies
3. Fix locally, push again, Vercel will auto-redeploy

### Problem: Contact Form Not Working

**Solution:**
1. Verify `NEXT_PUBLIC_FORMSPREE_ID` in Vercel settings
2. Ensure it's spelled correctly (case-sensitive)
3. Click "Redeploy" after changing
4. Test again

### Problem: Website Shows Old Content

**Solution:**
```bash
# Clear browser cache
# Windows: Ctrl + Shift + Delete
# Mac: Cmd + Shift + Delete
# Then visit your site
```

Or redeploy from Vercel dashboard:
1. Go to Deployments
2. Click "..." on latest deployment
3. Click "Redeploy"

### Problem: 404 Error on Pages

**Solution:**
1. Make sure all pages exist in `app/` directory
2. Check that navigation links are correct
3. Ensure file names match exactly (case-sensitive on Linux)

---

## Performance Tips

### Optimize Your Portfolio:

1. **Add Images (Optional):**
   - Compress images before uploading
   - Use Next.js Image component
   - Store in `/public` folder

2. **Monitor Performance:**
   - Use Lighthouse (F12 → Lighthouse tab)
   - Aim for 90+ scores

3. **Caching:**
   - Vercel automatically caches assets
   - CSS and JS files are optimized

---

## Security

### Keep Your Portfolio Secure:

1. ✅ Vercel provides SSL (HTTPS) by default
2. ✅ Environment variables are encrypted
3. ✅ Never commit `.env.local` to GitHub
4. ✅ `.gitignore` already has this configured

### Protect Sensitive Info:

- Never put API keys in code
- Always use environment variables
- Use `NEXT_PUBLIC_` prefix only for public data

---

## Domain & URL

### Share Your Portfolio:

Add to your CV:
```
Portfolio: https://talha-tariq-portfolio.vercel.app
LinkedIn: https://linkedin.com/in/talha-tariq-234ba2303/
GitHub: https://github.com/YOUR-USERNAME/talha-tariq-portfolio
```

Update LinkedIn profile with portfolio URL for better visibility!

---

## Next Steps After Deployment

1. ✅ Test all functionality
2. ✅ Add portfolio URL to CV
3. ✅ Share on LinkedIn
4. ✅ Get custom domain (optional)
5. ✅ Monitor analytics regularly
6. ✅ Update projects as needed

---

## Quick Reference

| Task | Steps |
|------|-------|
| **Deploy** | Push to GitHub → Vercel auto-deploys |
| **Update Content** | Edit files → Commit → Push → Auto-deployed |
| **Add Domain** | Vercel dashboard → Settings → Domains |
| **Change Env Vars** | Vercel dashboard → Settings → Env Variables → Redeploy |
| **View Logs** | Vercel dashboard → Deployments → View Logs |
| **Rollback** | Vercel dashboard → Deployments → Click previous version |

---

## Resources

- [Vercel Docs](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel CLI](https://vercel.com/docs/cli)
- [Custom Domains](https://vercel.com/docs/custom-domains)

---

## Support

**Having issues?**

1. Check Vercel documentation: https://vercel.com/docs
2. Check build logs in Vercel dashboard
3. Test locally first: `npm run dev`
4. Vercel community: https://github.com/vercel/next.js/discussions

---

**Congratulations! Your portfolio is deployed and live!** 🎉

Visit: https://talha-tariq-portfolio.vercel.app (replace with your URL)

---

*Last Updated: June 2026*
