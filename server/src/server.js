import express from "express";

const app = express();
const PORT = 8000;

// middleware
// app.use(express.json());

const logger = (req,res,next) => {
    console.log(`${req.method} ${req.url}`)
    next();
}

const timeLogger = (req,res,next) => {
    console.log(`Time of this request is. : ${new Date().toDateString()}`)
    next()
}

app.use(logger);
app.use(timeLogger)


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

app.get("/api/about",(req,res) => {
    res.send({app:"Social App",version:"1.0.0"})
})

//server configuration

app.listen(PORT, () => {
  console.log(`Server is runnning on http://localhost:${PORT} `);
});