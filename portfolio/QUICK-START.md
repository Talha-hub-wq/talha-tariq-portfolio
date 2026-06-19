# 🚀 Quick Setup Guide - Talha Tariq Portfolio

## Step 1: Install Dependencies (5 minutes)

```bash
cd portfolio
npm install
```

Wait for installation to complete. You'll see "added X packages" message.

## Step 2: Setup Formspree (2 minutes)

### Get Your Formspree ID:

1. Visit: https://formspree.io
2. Click "Sign Up" (free account)
3. Enter your email and password
4. Create a new form:
   - Name: "Portfolio Contact"
   - Accept everything
5. Copy your Form ID (looks like: xyzabc123456)

### Create Environment File:

Create a file named `.env.local` in the portfolio folder with:
```
NEXT_PUBLIC_FORMSPREE_ID=xyzabc123456
```

Replace `xyzabc123456` with your actual Formspree ID.

## Step 3: Test Locally (2 minutes)

```bash
npm run dev
```

Visit: http://localhost:3000

**Check if everything works:**
- ✅ Hero section loads
- ✅ Navigation works
- ✅ Contact form appears
- ✅ No error messages in browser

Stop with: `Ctrl + C`

## Step 4: Prepare for GitHub (5 minutes)

### Install Git (if not already installed):
- Windows: Download from https://git-scm.com
- Mac: `brew install git`
- Linux: `sudo apt install git`

### Create GitHub Account:
1. Visit: https://github.com/signup
2. Create account with your email
3. Verify email

### Create Repository:
1. Go to https://github.com/new
2. Name: `talha-tariq-portfolio` (or your preferred name)
3. Description: "AI Engineer Portfolio"
4. Click "Create repository"

## Step 5: Push Code to GitHub (5 minutes)

In your portfolio folder, run:

```bash
# Configure Git
git config --global user.name "Your Name"
git config --global user.email "your-email@gmail.com"

# Initialize and push
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/talha-tariq-portfolio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Step 6: Deploy to Vercel (5 minutes)

### Option A: Simple Vercel Deployment

1. Visit: https://vercel.com/signup
2. Click "Continue with GitHub"
3. Authorize Vercel to access GitHub
4. Click "New Project"
5. Select your `talha-tariq-portfolio` repository
6. Click "Import"
7. **Add Environment Variables:**
   - Click "Environment Variables"
   - Add:
     - Name: `NEXT_PUBLIC_FORMSPREE_ID`
     - Value: Your Formspree ID from Step 2
   - Click "Add"
8. Click "Deploy"

**Wait 2-3 minutes for deployment**

### Your Portfolio is Live! 🎉

Visit: https://talha-tariq-portfolio.vercel.app (or your custom domain)

## Step 7: Verify Everything Works

1. Visit your live portfolio
2. Scroll through all sections
3. Try the contact form - send a test message
4. Check your email for submission

## Step 8: Add to Your CV

Update your CV with:

```
Portfolio: https://talha-tariq-portfolio.vercel.app
LinkedIn: https://linkedin.com/in/talha-tariq-234ba2303/
GitHub: https://github.com/YOUR-USERNAME/talha-tariq-portfolio
```

---

## 🛠️ Common Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start local development server |
| `npm run build` | Build for production |
| `npm run lint` | Check code quality |
| `git push` | Push changes to GitHub |
| `git pull` | Get latest changes |

## ❌ Troubleshooting

**Problem: npm install fails**
```bash
# Clear cache and try again
npm cache clean --force
npm install
```

**Problem: Contact form not working**
- Verify `.env.local` has correct Formspree ID
- Restart development server (Ctrl+C then npm run dev)
- Check browser console for errors (F12)

**Problem: Can't push to GitHub**
```bash
# Update remote URL
git remote set-url origin https://github.com/YOUR-USERNAME/talha-tariq-portfolio.git
git push
```

**Problem: Vercel deployment fails**
- Check "Deployments" tab in Vercel dashboard
- Look for error messages
- Ensure environment variables are set
- Try redeploying manually

## 📚 Resources

- Next.js: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com
- Formspree: https://formspree.io/docs
- Vercel: https://vercel.com/docs
- GitHub: https://docs.github.com

## ✅ Checklist

- [ ] Dependencies installed
- [ ] Formspree account created
- [ ] `.env.local` file created
- [ ] Portfolio works locally
- [ ] GitHub account created
- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Environment variables set in Vercel
- [ ] Portfolio deployed and live
- [ ] Contact form tested
- [ ] CV updated with portfolio link

---

**You're all set! Your portfolio is live and ready to share.** 🚀

Need help? Check the main README.md for more detailed information.
