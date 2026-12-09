import express from "express";

const app = express();
const PORT = 8000;

// middleware
app.use(express.json());

const logger = (req,res,next) => {
    console.log(`${req.method} ${req.url}`)
    next();
}

app.use(logger);

//api routes

app.get("/", (req, res) => {
  res.send("Social App API चल रहा है 🚀");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "Server healthy है" });
});

app.post("/api/echo", (req, res) => {
  res.status(200).json({ success: true, youSent: req.body });
});

//server configuration

app.listen(PORT, () => {
  console.log(`Server is runnning on http://localhost:${PORT} `);
});