const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
};

const server = http.createServer((req, res) => {
  const filePath = req.url === "/" ? "/index.html" : req.url;
  const fullPath = path.join(__dirname, filePath);
  const ext = path.extname(fullPath);

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not Found");
      return;
    }

    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "text/plain" });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// ==========================================
// Lecture 9: Connect to Gemini Backend
// ==========================================
// TODO (Lecture 9): Replace or extend this server with Express and the Gemini SDK
// TODO (Lecture 9): Read the API key from process.env.GEMINI_API_KEY (stored as a Replit Secret)
// TODO (Lecture 9): Create a POST /api/chat route that sends the user's message to Gemini and returns the reply
