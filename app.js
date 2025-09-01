import { getLogsWithKeyword } from "./fileSystemFunctions.js";
import express from "express"

const app = express();
const PORT = process.env.PORT || 3002;

// /logs?keyword=failed
app.get("/logs", async (req, res) => {
    res.json(getLogsWithKeyword(req.query.keyword || "")).end();
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
