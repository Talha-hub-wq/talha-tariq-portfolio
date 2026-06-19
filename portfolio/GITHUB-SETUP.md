# 🔗 GitHub Setup & Deployment Guide

This guide walks you through setting up GitHub and pushing your portfolio code to GitHub, which is required before deploying to Vercel.

---

## Step 1: Create GitHub Account

### If you don't have a GitHub account:

1. Visit: https://github.com/signup
2. Enter your email
3. Create a strong password
4. Choose username (use something professional):
   - Examples: `talha-tariq-dev`, `talhadev`, `your-name-code`
5. Verify email address
6. Complete setup

**You now have a GitHub account!** ✅

---

## Step 2: Install & Configure Git

### Windows:

1. Visit: https://git-scm.com
2. Download Git for Windows
3. Run installer (accept all defaults)
4. Open PowerShell or Command Prompt
5. Configure Git:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@gmail.com"
```

### Mac:

```bash
# Install Homebrew if not installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Git
brew install git

# Configure
git config --global user.name "Your Name"
git config --global user.email "your-email@gmail.com"
```

### Linux:

```bash
# Debian/Ubuntu
sudo apt update
sudo apt install git

# Fedora
sudo dnf install git

# Configure
git config --global user.name "Your Name"
git config --global user.email "your-email@gmail.com"
```

---

## Step 3: Initialize Git in Your Portfolio

In your portfolio folder:

```bash
cd "path/to/portfolio"
git init
```

You'll see: `Initialized empty Git repository`

---

## Step 4: Create GitHub Repository

### On GitHub Website:

1. Go to: https://github.com/new
2. Fill in:
   - **Repository name**: `talha-tariq-portfolio`
   - **Description**: `AI Engineer Portfolio`
   - **Visibility**: Public (for Vercel free tier)
   - **Initialize**: Leave unchecked
3. Click "Create repository"

You'll see instructions for pushing code. Keep this page open!

---

## Step 5: Push Your Code to GitHub

### Copy the commands from GitHub page:

You should see something like:

```bash
git remote add origin https://github.com/YOUR-USERNAME/talha-tariq-portfolio.git
git branch -M main
git push -u origin main
```

### In your portfolio folder, run:

```bash
# Add all files
git add .

# Create initial commit
git commit -m "Initial portfolio commit"

# Add remote repository
git remote add origin https://github.com/YOUR-USERNAME/talha-tariq-portfolio.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username!

**You should see upload progress.** Wait for it to finish.

### Verify Success:

1. Go to your repository on GitHub: https://github.com/YOUR-USERNAME/talha-tariq-portfolio
2. You should see all your files listed
3. All commits will be shown in the history

**Your code is now on GitHub!** ✅

---

## Step 6: Update Code & Push Changes

### After you make changes locally:

```bash
# Check what changed
git status

# Add changes
git add .

# Commit with message
git commit -m "Description of changes"

# Push to GitHub
git push
```

---

## Common Git Commands

### Useful commands:

```bash
# Check status
git status

# View history
git log

# Undo changes
git checkout -- filename

# Create new branch
git checkout -b new-feature

# Switch branch
git checkout main

# Merge branch
git merge new-feature

# View differences
git diff
```

---

## GitHub Best Practices

### Commit Messages:

Write clear, descriptive messages:

```bash
# ✅ Good
git commit -m "Add responsive navigation menu"

# ✅ Good
git commit -m "Update project descriptions and add new project"

# ❌ Avoid
git commit -m "updates"
git commit -m "fix"
git commit -m "asdfjkl"
```

### Commit Frequently:

Make small commits often:
- ✅ Add feature → Commit
- ✅ Fix bug → Commit
- ✅ Update styling → Commit

### .gitignore:

Your `.gitignore` already excludes:
- `node_modules/` (installed packages)
- `.next/` (build files)
- `.env.local` (secret keys)

---

## Troubleshooting

### Problem: "fatal: not a git repository"

**Solution:**
```bash
git init
```

### Problem: "Permission denied (publickey)"

**Solution:**

1. Generate SSH key:
```bash
ssh-keygen -t rsa -b 4096 -C "your-email@gmail.com"
```

2. Add to GitHub:
   - Go to Settings → SSH and GPG keys
   - Click "New SSH key"
   - Paste your public key
   - Click "Add SSH key"

3. Try pushing again

### Problem: "Your branch is ahead of 'origin/main'"

**Solution:**
```bash
git push
```

### Problem: "merge conflict"

**Solution:**
1. Open conflicting file
2. Look for `<<<<< HEAD` and `>>>>>` markers
3. Choose version you want
4. Remove markers
5. Commit changes

---

## GitHub Features to Explore

### Useful GitHub features:

1. **Issues:**
   - Track bugs and features
   - Assign to yourself
   - Label (bug, enhancement, etc.)

2. **Projects:**
   - Kanban board
   - Track progress
   - Organize tasks

3. **Releases:**
   - Tag specific versions
   - Create release notes
   - Attach files

4. **Actions (CI/CD):**
   - Automate tests
   - Run on every push
   - Advanced users only

---

## Integrate GitHub with Vercel

### Already Connected:

When you deployed to Vercel, you authorized it to access GitHub. This means:

- ✅ Every push to `main` branch auto-deploys
- ✅ Pull requests get preview deployments
- ✅ Automatic rollbacks available

### Enable Auto-Deploy:

Usually enabled by default, but verify:

1. Go to Vercel project settings
2. Click "Git" section
3. Ensure "Automatic Deployments" is ON
4. Make sure `main` branch is selected

---

## GitHub as Backup

### Your code is now backed up!

Benefits:
- ✅ Free cloud backup
- ✅ Version history preserved
- ✅ Collaborate with others
- ✅ Show your work to employers

### Protect main branch (Optional):

1. Go to repository Settings
2. Click "Branches"
3. Add rule for `main`:
   - Require pull request reviews
   - Require status checks
   - Dismiss stale reviews

---

## GitHub Profile Enhancement

### Make Your Profile Stand Out:

1. Add profile picture
2. Add bio mentioning AI/ML
3. Pin your portfolio repository
4. Add GitHub profile README

### Profile README:

Create `README.md` in new repo named `your-username/your-username`:

```markdown
# Hi, I'm Talha Tariq 👋

AI Engineer specialized in Python, FastAPI, and ML systems.

- 🔭 Currently: Junior Data Scientist at Convo
- 🌐 Portfolio: https://talha-tariq-portfolio.vercel.app
- 📧 Email: talhatariqit.99@gmail.com
- 💼 LinkedIn: [Profile](https://linkedin.com/in/talha-tariq-234ba2303/)

## Skills
- Python, FastAPI, Next.js
- RAG Systems, ML, NLP
- PostgreSQL, Docker, Vercel

## Recent Projects
- RAG Embedding Evaluation System
- MediaPipe Face Detection
- MCP Desktop Assistant
```

---

## GitHub Stats & Badges

### Add badges to your README:

```markdown
![GitHub followers](https://img.shields.io/github/followers/your-username?style=social)
![GitHub Stars](https://img.shields.io/github/stars/talha-tariq-portfolio?style=social)
```

---

## Security Tips

### Keep Your Repository Secure:

1. ✅ Never commit `.env.local` (already in .gitignore)
2. ✅ Never commit API keys or passwords
3. ✅ Keep dependencies updated
4. ✅ Review code before pushing
5. ✅ Use strong passwords

### GitHub Security Features:

1. Enable two-factor authentication (2FA)
   - Go to Settings → Security
   - Click "Enable two-factor authentication"

2. Review active sessions
   - Settings → Sessions
   - Remove unknown devices

---

## Workflow Summary

```
Your Computer        GitHub              Vercel
    │                  │                   │
    ├─ Edit files      │                   │
    ├─ git add .       │                   │
    ├─ git commit      │                   │
    └─ git push ──────→ Store code ──────→ Auto-deploy
                        (backup)           (live site)
```

---

## Next Steps

1. ✅ Create GitHub account
2. ✅ Install Git locally
3. ✅ Configure Git with your name
4. ✅ Initialize Git in portfolio folder
5. ✅ Create GitHub repository
6. ✅ Push code to GitHub
7. ✅ Verify code appears on GitHub
8. ✅ Deploy to Vercel (auto-connected)

---

## Resources

- [GitHub Docs](https://docs.github.com)
- [Git Handbook](https://guides.github.com)
- [Git Tutorials](https://git-scm.com/doc)
- [GitHub Workflows](https://docs.github.com/en/actions)

---

## Questions?

- GitHub Help: https://support.github.com
- Stack Overflow: https://stackoverflow.com/questions/tagged/github
- GitHub Community: https://github.community

---

**Your portfolio is now version-controlled and backed up!** 🔒

Next: [Deploy to Vercel](./VERCEL-DEPLOYMENT.md)
