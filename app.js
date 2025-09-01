const express = require("express");

const app = express();
const PORT = process.env.PORT || 3002;

// /logs?keyword=failed
app.get("/logs", async (req, res) => {
  res.json({status: "awaiting development"}).end();
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
