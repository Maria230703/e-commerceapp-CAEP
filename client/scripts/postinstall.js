#!/usr/bin/env node

/**
 * Postinstall for local dev and CI pipelines.
 */
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const clientRoot = path.resolve(__dirname, "..");
const projectRoot = path.resolve(clientRoot, "..");
const codegenDir = path.join(projectRoot, "codegen");

let warningCount = 0;

function log(message) {
  console.log(`[postinstall] ${message}`);
}

function warn(message) {
  warningCount += 1;
  console.warn(`[postinstall][warn] ${message}`);
}

function getCmd(bin) {
  return process.platform === "win32" ? `${bin}.cmd` : bin;
}

function getRunConfig(bin, args) {
  if (process.platform === "win32") {
    return {
      command: "cmd.exe",
      args: ["/d", "/s", "/c", [getCmd(bin), ...args].join(" ")],
      shell: false
    };
  }

  return {
    command: getCmd(bin),
    args,
    shell: false
  };
}

function runStep(stepName, command, args, cwd) {
  log(`Running: ${stepName}`);
  const runConfig = getRunConfig(command, args);

  try {
    const result = spawnSync(runConfig.command, runConfig.args, {
      cwd,
      stdio: "inherit",
      env: process.env,
      shell: runConfig.shell
    });

    if (result.error) {
      warn(`${stepName} failed: ${result.error.message}`);
      return false;
    }

    if (typeof result.status === "number" && result.status !== 0) {
      warn(`${stepName} exited with code ${result.status}`);
      return false;
    }

    return true;
  } catch (error) {
    warn(`${stepName} threw an error: ${error.message}`);
    return false;
  }
}

function hasDependency(name) {
  const packageJsonPath = path.join(clientRoot, "package.json");

  try {
    const pkg = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
    return Boolean(
      (pkg.dependencies && pkg.dependencies[name]) ||
        (pkg.devDependencies && pkg.devDependencies[name]) ||
        (pkg.optionalDependencies && pkg.optionalDependencies[name])
    );
  } catch (error) {
    warn(`Unable to read package.json to check for "${name}": ${error.message}`);
    return false;
  }
}

function copyNexusTemplates() {
  if (!hasDependency("@caep/nexus")) {
    log('Skipping @caep/nexus templates copy: dependency not declared');
    return;
  }

  const nexusTemplatesDir = path.join(clientRoot, "node_modules", "@caep", "nexus", "templates");
  if (!fs.existsSync(nexusTemplatesDir)) {
    return;
  }

  const targetDir = path.join(clientRoot, "forms", "templates");

  try {
    fs.cpSync(nexusTemplatesDir, targetDir, { recursive: true });
    log(`Copied @caep/nexus templates to ${path.relative(clientRoot, targetDir)}`);
  } catch (error) {
    warn(`Failed to copy @caep/nexus templates: ${error.message}`);
  }
}

runStep(
  "caep-mcp-ng-ui-kit-init",
  "npx",
  ["caep-mcp-ng-ui-kit-init", "--project-root=../"],
  clientRoot
);

if (fs.existsSync(codegenDir)) {
  const codegenPackageJson = path.join(codegenDir, "package.json");

  if (fs.existsSync(codegenPackageJson)) {
    runStep(
      "codegen sync.ai-assets",
      "npm",
      ["run", "sync.ai-assets"],
      codegenDir
    );
  } else {
    warn("Skipping codegen sync.ai-assets: package.json not found in ../codegen");
  }
} else {
  warn("Skipping codegen sync.ai-assets: ../codegen folder not found");
}

runStep(
  "caep-mcp-ng-form-designer-init",
  "npx",
  ["caep-mcp-ng-form-designer-init", "--project-root=../"],
  clientRoot
);

copyNexusTemplates();

if (warningCount > 0) {
  warn(`Completed with ${warningCount} warning(s). Continuing without failing install.`);
} else {
  log("Completed successfully.");
}

process.exitCode = 0;