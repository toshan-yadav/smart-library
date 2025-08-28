import fsExtra from "fs-extra";
import { rmSync } from "fs";
import { join } from "path";

// npm install fs-extra --save-dev

const { copySync } = fsExtra;

const targetPath = join("..", "smartlib", "src", "main", "resources", "static");

// Remove old files
rmSync(targetPath, { recursive: true, force: true });

// Copy new dist folder
copySync("dist", targetPath);

console.log("Frontend build copied to Spring Boot static folder successfully!");
