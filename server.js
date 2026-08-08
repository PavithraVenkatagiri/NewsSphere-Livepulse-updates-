require("dotenv").config();

const express    = require("express");
const http       = require("http");
const { Server } = require("socket.io");
const mongoose   = require("mongoose");
const cors       = require("cors");
const path       = require("path");
const axios      = require("axios");

const authRoutes = require("./routes/auth");
const newsRoutes = require("./routes/news");

const app    = express();
const server = http.createServer(app);

// ═══ SOCKET.IO CONFIGURATION ═══
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
  transports: ["websocket", "polling"],
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  reconnectionAttempts: 5
});

// ═══ MIDDLEWARE ═══
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
  optionsSuccessStatus: 200
}));
app.use(express.json());
app.use(express.static(path.join(__dirname, "frontend")));

// ═══ DATABASE CONNECTION ═══
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err.message));

// ═══ ROUTES ═══
app.use("/", authRoutes);
app.use("/", newsRoutes);

// ═══ ERROR HANDLING ═══
app.use((req, res) => res.status(404).json({ message: "Route not found." }));
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(err.status || 500).json({ 
    message: err.message || "Internal server error." 
  });
});

// ═══ SOCKET.IO EVENTS ═══
io.on("connection", (socket) => {
  console.log("🟢 Connected:", socket.id);
  
  socket.on("subscribe", (topic) => {
    // Leave all previous rooms except the socket's own room
    Array.from(socket.rooms).forEach(room => {
      if (room !== socket.id) socket.leave(room);
    });
    socket.join(topic);
    console.log(`📺 ${socket.id} subscribed to ${topic}`);
  });
  
  socket.on("disconnect", () => {
    console.log("🔴 Disconnected:", socket.id);
  });

  socket.on("error", (error) => {
    console.error("Socket error:", error);
  });
});

// ═══ LIVE NEWS CATEGORIES ═══
const LIVE_TOPICS = [
  "technology", "sports", "politics", "business", "health", 
  "world", "entertainment", "music", "space", "environment", 
  "law", "gaming", "education"
];

// ═══ LIVE UPDATES FUNCTION ═══
async function pushLiveUpdates() {
  // Get random subset of topics to avoid rate limits
  const topics = LIVE_TOPICS.sort(() => Math.random() - 0.5).slice(0, 5);
  
  for (const topic of topics) {
    try {
      const url = `https://newsapi.org/v2/everything?q=${topic}&sortBy=publishedAt&pageSize=10&language=en&apiKey=${process.env.NEWS_API_KEY}`;
      const response = await axios.get(url, { timeout: 8000 });
      
      if (response.data && response.data.articles) {
        const article = response.data.articles.find(a => a.urlToImage && a.title && a.description);
        if (article) {
          io.to(topic).emit("newUpdate", { topic, article });
          console.log(`📰 New update for ${topic}`);
        }
      }
    } catch (err) {
      console.error(`⚠️ Live update error [${topic}]:`, err.message);
    }
  }
}

// ═══ START LIVE UPDATES ═══
setInterval(pushLiveUpdates, 4 * 60 * 1000); // Every 4 minutes
// Initial update after 30 seconds
setTimeout(pushLiveUpdates, 30 * 1000);

// ═══ SERVER STARTUP ═══
const PORT = process.env.PORT || 5000;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 LivePulse running on port ${PORT}`);
  console.log(`📱 Visit: http://localhost:${PORT}`);
});