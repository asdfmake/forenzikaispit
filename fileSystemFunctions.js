const fs = require("fs");
const path = require("path");

const LOGS_DIR = path.join(__dirname, "logs");


export function getLogsWithKeyword(keyword) {
  let results = [];
  const files = readLogFiles(LOGS_DIR);

  for (const file of files) {
    const filepath = path.join(LOGS_DIR, file);
    const data = readFileContent(filepath);
    const lines = data.split("\n");

    // filter lines that contain the keyword
    const matches = filterLinesByKeyword(lines, keyword);

    if (matches.length > 0) {
      results.push({
        file,
        matches
      });
    }
  }

  return results;
}

// const keyword = req.query.keyword || "";
//   let results = [];

//   try {
//     const files = fs.readdirSync(LOGS_DIR);

//     for (const file of files) {
//       const filepath = path.join(LOGS_DIR, file);
//       const data = fs.readFileSync(filepath, "utf-8");
//       const lines = data.split("\n");

//       // filter lines that contain the keyword
//       const matches = lines.filter(line => line.includes(keyword));

//       if (matches.length > 0) {
//         results.push({
//           file,
//           matches
//         });
//       }
//     }

//     res.json(results);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to read logs" });
//   }