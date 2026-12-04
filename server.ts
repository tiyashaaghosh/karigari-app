import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes
  app.get("/api/config", (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || process.env.GOOGLE_API_KEY || null;
      
      console.log("--- API Config Request ---");
      console.log("Timestamp:", new Date().toISOString());
      console.log("Environment check:");
      console.log(`- GEMINI_API_KEY: ${process.env.GEMINI_API_KEY ? `Present (len: ${process.env.GEMINI_API_KEY.length})` : 'Missing'}`);
      console.log(`- API_KEY: ${process.env.API_KEY ? `Present (len: ${process.env.API_KEY.length})` : 'Missing'}`);
      console.log(`- GOOGLE_API_KEY: ${process.env.GOOGLE_API_KEY ? `Present (len: ${process.env.GOOGLE_API_KEY.length})` : 'Missing'}`);
      
      res.json({
        apiKey: apiKey,
        status: apiKey ? 'found' : 'missing'
      });
    } catch (error) {
      console.error("Error in /api/config:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // In Express v5, use '*all' for the wildcard route
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log("Available Environment Variables (keys only):", Object.keys(process.env).join(", "));
  });
}

startServer();
