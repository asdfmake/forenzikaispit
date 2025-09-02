import { getLogsWithKeyword, addLogsDir } from "./fileSystemFunctions.js";
import express from "express"
import path from "path";

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.static(path.join(process.cwd(), 'public')));

// /logs?keyword=failed
app.get("/logs", async (req, res) => {
  res.json(getLogsWithKeyword(req.query.keyword || "")).end();
});

app.post("/addLogsDir", express.json(), (req, res) => {
  res.json(addLogsDir(req.body.dirpath)).end();
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
