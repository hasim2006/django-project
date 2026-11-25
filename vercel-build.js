const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const frontendDir = path.join(__dirname, "Django_Projects-master");
const binName = process.platform === "win32" ? "react-scripts.cmd" : "react-scripts";
const reactScriptsBin = path.join(frontendDir, "node_modules", ".bin", binName);

const env = { ...process.env, CI: "false" };

if (!fs.existsSync(reactScriptsBin)) {
  execSync("npm ci", { cwd: frontendDir, stdio: "inherit", env });
}

execSync("npm run build", { cwd: frontendDir, stdio: "inherit", env });

