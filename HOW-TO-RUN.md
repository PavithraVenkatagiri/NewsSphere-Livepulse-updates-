# 🚀 HOW TO RUN LIVEPULSE - COMPLETE STEP-BY-STEP GUIDE

Follow these exact steps to run LivePulse on your computer.

---

## ⏱️ TOTAL TIME: 20-30 MINUTES

- Setup: 10 minutes
- Configuration: 5 minutes  
- Running: 5 minutes
- Testing: 5 minutes

---

## 🎯 BEFORE YOU START

Make sure you have:
- ✅ Node.js 18+ installed (`node --version` in terminal)
- ✅ npm installed (`npm --version` in terminal)
- ✅ Internet connection
- ✅ Text editor (VS Code recommended)

---

## STEP-BY-STEP GUIDE

### STEP 1: DOWNLOAD THE PROJECT (Already Done!)

The project is already at:
```
/mnt/user-data/outputs/livepulse-enhanced/
```

All files are ready to use!

---

### STEP 2: OPEN TERMINAL/COMMAND PROMPT

**On Windows:**
- Press `Win + R`
- Type `cmd` and press Enter
- OR Press `Win` and search for "Command Prompt"

**On Mac:**
- Press `Cmd + Space`
- Type `terminal` and press Enter

**On Linux:**
- Press `Ctrl + Alt + T`
- OR open your terminal application

---

### STEP 3: NAVIGATE TO PROJECT FOLDER

In your terminal, type:

```bash
cd /mnt/user-data/outputs/livepulse-enhanced
```

Or if you copied to your computer, navigate to where you saved it:

```bash
cd path/to/livepulse-enhanced
```

**You should see the project files when you type:**
```bash
ls
```

You'll see:
```
server.js  package.json  frontend/  routes/  models/  middleware/  .env.example
```

---

### STEP 4: INSTALL DEPENDENCIES

Run this command:

```bash
npm install
```

**What's happening:**
- Downloads all required packages
- Creates `node_modules` folder
- Takes 2-3 minutes
- Watch for success message

**You'll see:**
```
added XXX packages in X seconds
```

✅ If successful, continue to Step 5

❌ If error, check:
- Node.js 18+ installed
- Internet connection working
- Correct folder path

---

### STEP 5: CREATE .env FILE

Copy the example environment file:

**On Windows/Mac/Linux:**
```bash
cp .env.example .env
```

Or manually:
- Copy `.env.example` file
- Paste and rename to `.env`

---

### STEP 6: CONFIGURE .env FILE

Open `.env` in your text editor and add:

**Open the file:**
- Windows: Right-click → Open with → Notepad
- Mac: Right-click → Open with → TextEdit
- Linux: `nano .env` or `vim .env`

**Add these 4 lines:**

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/livepulse?retryWrites=true&w=majority
NEWS_API_KEY=your_newsapi_key_here
JWT_SECRET=your_random_secret_32_chars_minimum
PORT=5000
NODE_ENV=production
```

**Where to get these values:**

#### MONGO_URI (MongoDB)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create FREE account
3. Create cluster
4. Click "Connect" → "Drivers"
5. Copy connection string
6. Replace `<password>` with your password
7. Replace `<username>` with your username

Example:
```
mongodb+srv://myuser:mypassword@cluster0.abcde.mongodb.net/livepulse?retryWrites=true&w=majority
```

#### NEWS_API_KEY (NewsAPI)
1. Go to https://newsapi.org
2. Create FREE account
3. Copy your API key
4. Paste it here

Example:
```
abc123xyz456...
```

#### JWT_SECRET (Random String)
**Generate one:**

In terminal run:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output (64 characters).

Example:
```
a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g
```

#### Save the file
- Windows: Ctrl+S
- Mac: Cmd+S
- Linux: Ctrl+X then Y then Enter

---

### STEP 7: RUN THE SERVER

In terminal, type:

```bash
npm run dev
```

**Wait for messages:**

You should see:
```
✅ MongoDB connected
🚀 LivePulse running on port 5000
📱 Visit: http://localhost:5000
```

**✅ If you see these messages, SUCCESS!** Go to Step 8

**❌ If you get errors:**

**Error: "MongoDB connection failed"**
- Check MONGO_URI in .env is correct
- Verify cluster is running (MongoDB Atlas)
- Add your IP to MongoDB whitelist

**Error: "NewsAPI key invalid"**
- Check NEWS_API_KEY is correct
- Verify you copied entire key
- Sign up at newsapi.org if you haven't

**Error: "Port 5000 already in use"**
- Another app is using port 5000
- Use different port: `PORT=3000 npm run dev`
- OR stop the other app

**Error: "Cannot find module"**
- Run `npm install` again
- Delete `node_modules` folder
- Run `npm install` fresh

---

### STEP 8: OPEN IN BROWSER

**Open your browser** and go to:

```
http://localhost:5000
```

**You should see:**
- LivePulse login page
- Beautiful design
- No errors

✅ **SUCCESS!** Your app is running!

---

### STEP 9: CREATE AN ACCOUNT

1. Click "Create Account"
2. Enter username (e.g., "testuser")
3. Enter password with:
   - ✅ 12+ characters
   - ✅ Uppercase letter (A-Z)
   - ✅ Lowercase letter (a-z)
   - ✅ Number (0-9)
   - ✅ Special character (@$!%*?&)

**Example password:** `MyNews@2024Pass`

4. Click "Register"
5. You get: "Account created! Redirecting to login..."

---

### STEP 10: LOGIN

1. Enter your username
2. Enter your password
3. Click "Login"
4. See the news feed! 🎉

---

### STEP 11: EXPLORE FEATURES

**Try these:**

✅ **Browse Categories**
- Click categories in sidebar (Technology, Sports, etc.)
- See different news for each

✅ **Search**
- Press `/` keyboard shortcut
- Type search term
- Watch articles filter in real-time

✅ **Save Articles**
- Click "🔖 Save" on any article
- Go to "Bookmarks" to see saved articles

✅ **Toggle Theme**
- Click 🌙 icon in top bar
- Switch between dark/light mode

✅ **Check Profile**
- Click 👤 icon
- See your reading statistics

✅ **Watch Live Updates**
- Keep the page open
- Every 4 minutes new articles arrive
- See "🔔 Breaking:" toast notifications

✅ **Enable Notifications**
- Click 🔔 icon
- Allow browser notifications
- Get alerts for breaking news

---

## 🛑 TO STOP THE SERVER

In the terminal where it's running:

**Press:** `Ctrl + C`

The server will stop. You can restart it anytime with `npm run dev`

---

## 📱 ACCESS FROM OTHER DEVICES

**Same Computer (Different Browser):**
```
http://localhost:5000
```

**Another Computer on Same WiFi:**
1. Find your computer's IP:
   - Windows: `ipconfig` → look for IPv4
   - Mac/Linux: `ifconfig` → look for inet
   
2. Use: `http://YOUR_IP:5000`
   - Example: `http://192.168.1.100:5000`

---

## 🆘 TROUBLESHOOTING

### Server Won't Start

**Problem: "Cannot find module"**
```bash
# Solution:
npm install
```

**Problem: "Port 5000 in use"**
```bash
# Solution - Use different port:
PORT=3000 npm run dev
```

**Problem: "MONGO_URI not found"**
- Check .env file exists
- Verify MONGO_URI is in .env
- Check no extra spaces

---

### App Won't Load at localhost:5000

**Problem: Connection refused**
- Verify server is still running in terminal
- Check terminal shows "🚀 LivePulse running"
- Refresh browser (F5 or Ctrl+R)

**Problem: Page shows error**
- Check browser console (F12)
- Look for error messages
- Verify MongoDB URI is correct
- Verify NewsAPI key is correct

---

### Login Doesn't Work

**Problem: "User not found"**
- Register first
- Check username spelling
- Try registering new account

**Problem: "Incorrect password"**
- Check password spelling
- Remember it's case-sensitive
- Re-register if forgot

**Problem: "Invalid credentials"**
- Verify you're registered
- Check username exists
- Try different browser

---

### News Won't Load

**Problem: No articles showing**
- Refresh page (Ctrl+R)
- Check internet connection
- Verify NewsAPI key in .env
- Check you're logged in
- Try different category

**Problem: "NewsAPI key invalid" error**
- Verify key in .env
- Check it's copied correctly
- Regenerate key at newsapi.org
- Check free tier limits (100/day)

---

### Real-time Updates Not Working

**Problem: No new articles appearing**
- Keep browser tab open and focused
- Wait 4 minutes for next update
- Check console for errors (F12)
- Hard refresh browser (Ctrl+Shift+R)

---

## 💡 TIPS

### Tip 1: Keep Server Running
- Leave terminal open while using app
- Don't close the terminal window
- If closed, run `npm run dev` again

### Tip 2: Hard Refresh Browser
- Sometimes CSS/JS doesn't update
- Press `Ctrl + Shift + R` (Windows/Linux)
- Press `Cmd + Shift + R` (Mac)
- Or clear browser cache

### Tip 3: Check Console for Errors
- Press `F12` in browser
- Go to "Console" tab
- Look for red error messages
- These help troubleshoot

### Tip 4: Monitor Server Terminal
- Watch terminal for messages
- Look for error messages
- Green = good, Red = error
- Message tells you what's wrong

### Tip 5: Use Text Editor
- VS Code (recommended)
- Sublime Text
- Notepad++
- NOT Word or Google Docs

---

## 📋 QUICK REFERENCE

### Start from Scratch (Every Time)

```bash
# 1. Navigate to folder
cd /mnt/user-data/outputs/livepulse-enhanced

# 2. Ensure .env configured
# (Check MONGO_URI, NEWS_API_KEY, JWT_SECRET are set)

# 3. Run server
npm run dev

# 4. Open browser
# http://localhost:5000

# 5. Login and use
```

### Common Commands

```bash
# Start development server
npm run dev

# Start production server
npm start

# Install dependencies
npm install

# Stop server
Ctrl + C

# Check Node version
node --version

# Check npm version
npm --version
```

---

## 🎯 SUCCESS CHECKLIST

- [ ] Project downloaded
- [ ] Navigated to project folder
- [ ] Ran `npm install`
- [ ] Created `.env` file
- [ ] Added MONGO_URI
- [ ] Added NEWS_API_KEY
- [ ] Added JWT_SECRET
- [ ] Ran `npm run dev`
- [ ] Saw "MongoDB connected" message
- [ ] Saw "LivePulse running on port 5000"
- [ ] Browser loads at localhost:5000
- [ ] Registered account
- [ ] Logged in successfully
- [ ] See news feed
- [ ] Can search articles
- [ ] Can save bookmarks
- [ ] Can toggle theme

All checked? **YOU'RE DONE!** 🎉

---

## 🎓 NEXT STEPS

**Now that it's running:**

1. **Explore all features** (15 min)
   - Try all categories
   - Test search
   - Save bookmarks
   - Toggle theme
   - Enable notifications

2. **Read documentation** (optional)
   - START-HERE.md
   - FEATURES-GUIDE.md
   - Understand all features

3. **Customize** (optional)
   - Change colors in style.css
   - Add more categories in routes/news.js
   - Modify text in HTML files

4. **Deploy to production** (optional)
   - See DEPLOYMENT-GUIDE.md
   - Deploy to Render.com
   - Deploy to Heroku
   - Share with others

---

## 📞 NEED MORE HELP?

**Check these files:**
- Setup issues: `START-HERE.md`
- Feature help: `FEATURES-GUIDE.md`
- Deployment: `DEPLOYMENT-GUIDE.md`
- Complete index: `INDEX.md`

All files in: `/mnt/user-data/outputs/livepulse-enhanced/`

---

## ✅ YOU'RE READY!

You now know exactly how to run LivePulse!

**Quick summary:**
1. `cd livepulse-enhanced`
2. Edit `.env` with your credentials
3. `npm install`
4. `npm run dev`
5. Visit `http://localhost:5000`
6. Create account and login
7. Enjoy! 📰

---

**Happy reading! 📰✨**
