import { spawn } from "node:child_process";
import net from "node:net";

const children = [];

function startProcess(name, command, args) {
  const child = spawn(command, args, {
    stdio: "inherit",
    shell: false,
    env: process.env,
  });

  child.on("exit", (code, signal) => {
    if (signal) {
      return;
    }

    if (code !== 0) {
      console.error(`${name} exited with code ${code}`);
      shutdown(code ?? 1);
    }
  });

  children.push(child);
}

function isPortInUse(port) {
  return new Promise((resolve) => {
    const server = net.createServer();

    server.once("error", (error) => {
      resolve(error.code === "EADDRINUSE");
    });

    server.once("listening", () => {
      server.close(() => resolve(false));
    });

    server.listen(port);
  });
}

function shutdown(exitCode = 0) {
  for (const child of children) {
    if (!child.killed) {
      child.kill("SIGTERM");
    }
  }

  process.exit(exitCode);
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

const apiPort = Number(process.env.ADMIN_API_PORT || 8787);

if (await isPortInUse(apiPort)) {
  console.error(
    `admin-api port ${apiPort} is already in use. Stop the existing process and run "npm run dev" again so frontend and backend start together.`,
  );
  process.exit(1);
}

startProcess("admin-api", process.execPath, ["--env-file=.env", "server/admin-api.js"]);
startProcess("vite", process.execPath, ["node_modules/vite/bin/vite.js"]);
