const express = require("express");
const app = express();

app.use(express.json());

const loggingMiddleware = (req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.originalUrl}`);
  next();
};

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({ message: "Missing Authorization header" });
  }

  const token = authHeader.split(" ")[1];
  if (token !== "mysecrettoken") {
    return res.status(403).json({ message: "Invalid or missing Bearer token" });
  }

  next();
};

app.use(loggingMiddleware);

app.get("/public", (req, res) => {
  res.json({ message: "This is a public route accessible to everyone." });
});

app.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: "Access granted to protected route!" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
