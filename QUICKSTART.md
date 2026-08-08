# ⚡ LivePulse Quick Start Guide

Get LivePulse running in **5 minutes**!

---

## 1️⃣ Prerequisites (2 minutes)

### Get MongoDB URI
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up (free)
3. Create a cluster
4. Click "Connect" → "Drivers"
5. Copy connection string
6. Replace `<password>` with your password

**Example:**
```
mongodb+srv://user:password@cluster.mongodb.net/livepulse?retryWrites=true&w=majority
```

### Get NewsAPI Key
1. Go to [NewsAPI.org](https://newsapi.org)
2. Sign up (free)
3. Copy your API key

**Note:** Free plan = 100 requests/day

### Generate JWT Secret
```bash
# Copy this command output
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 2️⃣ Setup (3 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Create .env File
```bash
cp .env.example .env
```

### Step 3: Edit .env
Open `.env` and add your values:

```env
MONGO_URI=mongodb+srv://your_user:your_password@cluster.mongodb.net/livepulse?retryWrites=true&w=majority
NEWS_API_KEY=your_newsapi_key_here
JWT_SECRET=your_jwt_secret_here_at_least_32_chars
PORT=5000
NODE_ENV=production
```

### Step 4: Start Server
```bash
npm run dev
```

🎉 **Server is running!**

Visit: `http://localhost:5000`

---

## 3️⃣ First Login (1 minute)

### Register
1. Click "Create Account"
2. Choose username (3+ characters)
3. Strong password (12+ chars, uppercase, lowercase, number, special char)
4. Click "Register"

**Example Password:** `MyNews@2024Pass`

### Login
1. Enter username & password
2. Click "Login"
3. ✅ You're in!

---

## 🎯 Try Features

### Browse News
1. Click categories in sidebar
2. Articles appear instantly
3. Click article to read

### Save Articles
1. Find article you like
2. Click "🔖 Save" button
3. View bookmarks: Click sidebar → "Bookmarks"

### Get Notifications
1. Click 🔔 icon
2. Allow notifications
3. Get alerts for breaking news

### Toggle Theme
1. Click 🌙 icon
2. Switch between dark/light

### Search
1. Press `/` keyboard shortcut
2. Type keywords
3. Results filter in real-time

---

## 🆘 Troubleshooting

### "MongoDB connection failed"
```
✅ Check MONGO_URI in .env
✅ Verify cluster is running
✅ Add your IP to MongoDB whitelist
```

### "NewsAPI key invalid"
```
✅ Get new key from newsapi.org
✅ Check it's copied correctly
✅ Free plan limited to 100/day
```

### "Server not starting"
```bash
# Check if port 5000 is in use
lsof -i :5000

# Use different port
PORT=3000 npm run dev
```

### "Socket connection error"
```
✅ Hard refresh browser (Ctrl+Shift+R)
✅ Check browser console for errors
✅ Verify server is running
```

---

## 📱 Deployment (Optional)

### Render.com (Recommended)
1. Push to GitHub
2. Create Render.com account
3. Connect repository
4. Set environment variables
5. Deploy

### Heroku
```bash
heroku login
heroku create your-app
git push heroku main
```

---

## 🎓 What's Included

### Backend
- ✅ Express.js server
- ✅ MongoDB database
- ✅ Socket.io real-time updates
- ✅ JWT authentication
- ✅ NewsAPI integration

### Frontend
- ✅ Responsive design
- ✅ Dark/light theme
- ✅ Real-time notifications
- ✅ Bookmarks
- ✅ Search

### Features
- ✅ 14+ news categories
- ✅ 10+ job sectors
- ✅ Breaking news alerts
- ✅ 100+ articles per category
- ✅ Read statistics

---

## 📊 Key Shortcuts

| Shortcut | Action |
|----------|--------|
| `/` | Focus search |
| `Esc` | Clear search |
| `🌙` | Toggle theme |
| `👤` | Go to profile |
| `🔖` | Save article |
| `🔔` | Enable notifications |

---

## 🔗 Links

- **MongoDB Atlas**: https://mongodb.com/cloud/atlas
- **NewsAPI**: https://newsapi.org
- **Express Docs**: https://expressjs.com
- **Socket.io Docs**: https://socket.io

---

## 💡 Tips

1. **Save articles** for reading later
2. **Enable notifications** for breaking news
3. **Toggle theme** to reduce eye strain
4. **Search** with `/` keyboard shortcut
5. **Browse categories** to find topics you like

---

## ✅ Success!

You now have a working news app!

### Next Steps
1. Customize categories in `routes/news.js`
2. Change UI colors in `frontend/style.css`
3. Add more features (comments, sharing, etc.)
4. Deploy to production

---

## 📞 Need Help?

Check these files:
- `README-ENHANCED.md` - Full documentation
- `IMPROVEMENTS.md` - What's new
- `.env.example` - Configuration reference

---

**Happy reading! 📰✨**
