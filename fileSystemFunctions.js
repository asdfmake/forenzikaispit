import fs from "fs";
import path from "path";

const LOGS_DIR = [path.join(path.join(process.cwd(), 'logs'))];


export function getLogsWithKeyword(keyword) {
  let results = [];

  try {
    LOGS_DIR.forEach(dir => {
      const files = fs.readdirSync(dir);

      for (const file of files) {
        const filepath = path.join(dir, file);
        const data = fs.readFileSync(filepath, "utf-8");
        const lines = data.split("\n");

        // filter lines that contain the keyword
        const matches = lines.filter(line => line.includes(keyword));

        if (matches.length > 0) {
          results.push({
            file,
            matches
          });
        }
      }
    })

    return results;
  } catch (err) {
    console.error(err);
    return ({ error: "Failed to read logs" });
  }
}

export function addLogsDir(dirPath) {
  if (fs.existsSync(dirPath) && fs.lstatSync(dirPath).isDirectory()) {
    LOGS_DIR.push(dirPath);
    return { message: "Directory added successfully", dirPath };
  }
  return { message: "Submitted directory doesn't exist or can't be accessed\n", dirPath };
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