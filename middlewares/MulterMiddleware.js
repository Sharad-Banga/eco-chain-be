import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";

console.log("multer startt");


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const upload = multer({
  dest :path.resolve(__dirname , "../public/data/uploads")
})