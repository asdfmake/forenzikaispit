import fs from "fs";
import path from "path";

let LOGS_DIR = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "folders_enabled.json"), "utf-8")
);
editLogsDir("add", path.join(process.cwd(), "logs")); // ensure default logs folder is included

export function editLogsDir(type, dirPath) {
  if (type === "add" && !LOGS_DIR.includes(dirPath)) {
    LOGS_DIR.push(dirPath);
  }
  else if (type === "remove" && LOGS_DIR.includes(dirPath)) {
    LOGS_DIR = LOGS_DIR.filter(dir => dir !== dirPath);
  }
  else {
    return { error: "Invalid operation or directory already in desired state" };
  }

  try {
    fs.writeFileSync(
      path.join(process.cwd(), "folders_enabled.json"),
      JSON.stringify(LOGS_DIR, null, 2),
      "utf-8"
    );
    return { message: "folders_enabled.json updated", LOGS_DIR };
  } catch (err) {
    console.error("Failed to write folders_enabled.json:", err);
    return { error: "Failed to update folders_enabled.json" };
  }
  
}

export function getDirs() {
  return LOGS_DIR;
}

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