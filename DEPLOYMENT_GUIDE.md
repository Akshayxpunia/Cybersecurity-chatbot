# Deployment Guide for CyberGuard AI Chatbot

This guide will help you deploy your cybersecurity chatbot to GitHub and host it for free on Render.

## 🗂️ Files to Upload to GitHub

### Essential Files (Must Upload):
```
📁 Your Repository
├── 📁 client/                    # Frontend React app
├── 📁 server/                    # Backend Express server
├── 📁 shared/                    # Shared TypeScript schemas
├── 📄 package.json               # Dependencies and scripts
├── 📄 package-lock.json          # Dependency lock file
├── 📄 tsconfig.json              # TypeScript configuration
├── 📄 vite.config.ts             # Vite build configuration
├── 📄 tailwind.config.ts         # Tailwind CSS config
├── 📄 postcss.config.js          # PostCSS configuration
├── 📄 components.json            # UI components config
├── 📄 README.md                  # Project documentation
├── 📄 .gitignore                 # Git ignore rules
├── 📄 .env.example               # Environment variables example
├── 📄 render.yaml                # Render deployment config
└── 📄 DEPLOYMENT_GUIDE.md        # This guide
```

### Files to NOT Upload:
- `.env` (contains your secret API key)
- `node_modules/` folder
- `dist/` or `build/` folders
- Any `.log` files

## 📱 Step-by-Step GitHub Setup

### Step 1: Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Click "New repository" (green button)
3. Name it: `cybersecurity-chatbot` or `cyberguard-ai`
4. Make it **Public** (required for free hosting)
5. ✅ Check "Add a README file"
6. Click "Create repository"

### Step 2: Upload Files
**Option A: Using GitHub Web Interface (Easier for beginners)**
1. Click "uploading an existing file" link
2. Drag and drop ALL the files listed above (except the ones in "NOT Upload" list)
3. Write commit message: "Initial cybersecurity chatbot setup"
4. Click "Commit changes"

**Option B: Using Git Commands (if you have Git installed)**
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
# Copy all your files here
git add .
git commit -m "Initial cybersecurity chatbot setup"
git push origin main
```

## 🚀 Deploy to Render (Free Hosting)

### Step 1: Create Render Account
1. Go to [render.com](https://render.com)
2. Click "Get Started for Free"
3. Sign up with GitHub (recommended)

### Step 2: Connect Your Repository
1. Click "New +" → "Web Service"
2. Connect your GitHub account
3. Find your cybersecurity chatbot repository
4. Click "Connect"

### Step 3: Configure Deployment Settings
```
Name: cybersecurity-chatbot
Branch: main
Root Directory: (leave empty)
Runtime: Node
Build Command: npm install
Start Command: npm start
Instance Type: Free
```

### Step 4: Add Environment Variables
1. Scroll down to "Environment Variables"
2. Click "Add Environment Variable"
3. Add:
   ```
   Key: GEMINI_API_KEY
   Value: [paste your Gemini API key here]
   ```
4. Add:
   ```
   Key: NODE_ENV
   Value: production
   ```

### Step 5: Deploy
1. Click "Create Web Service"
2. Wait 2-5 minutes for deployment
3. Your app will be live at: `https://your-app-name.onrender.com`

## 🔧 Troubleshooting Common Issues

### Issue 1: Build Fails
**Solution**: Make sure you uploaded `package.json` and `package-lock.json`

### Issue 2: App Crashes on Start
**Solution**: Check environment variables are set correctly in Render dashboard

### Issue 3: API Errors
**Solution**: Verify your Gemini API key is valid and has credits

### Issue 4: "Cannot GET /"
**Solution**: This is normal! The app serves on different routes. Try `/` for the chat interface

## 💰 Free Hosting Limits

### Render Free Tier:
- ✅ 512MB RAM
- ✅ Shared CPU
- ✅ 100GB bandwidth/month
- ✅ Custom domain support
- ⚠️ Apps sleep after 15 mins of inactivity
- ⚠️ Cold start delay (30-60 seconds to wake up)

### Gemini API Free Tier:
- ✅ 15 requests per minute
- ✅ 1,500 requests per day
- ✅ Perfect for development and small apps

## 🔗 Integration with Your React Native App

Once deployed, use your Render URL as the API base:

```javascript
// In your React Native app
const API_BASE_URL = 'https://your-app-name.onrender.com';

// Example API call
const sendMessage = async (message) => {
  const response = await fetch(`${API_BASE_URL}/api/conversations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'New Chat' })
  });
  return response.json();
};
```

## 📞 Need Help?

If you run into issues:
1. Check the Render deployment logs
2. Verify all files are uploaded correctly
3. Ensure environment variables are set
4. Check that your Gemini API key is working

Your cybersecurity chatbot is now ready to help users stay safe from scams and fraud! 🛡️