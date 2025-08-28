import fs from "fs";
import path from "path";

// API-роут для получения архива эфиров
export default function handler(req, res) {
  const archivePath = path.resolve(process.cwd(), "archive.json");
  if (!fs.existsSync(archivePath)) {
    fs.writeFileSync(archivePath, "[]");
  }
  const data = fs.readFileSync(archivePath, "utf-8");
  res.status(200).json(JSON.parse(data));
}