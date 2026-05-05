import os from "node:os";
import path from "node:path";
import process from "node:process";
import { readFileSync, existsSync } from "node:fs";

const APP_DATA_DIR = "canghe-skills";
const URL_TO_MARKDOWN_DATA_DIR = "url-to-markdown";
const PROFILE_DIR_NAME = "chrome-profile";

// Default save directory - can be overridden via URL_DATA_DIR env or EXTEND.md
const DEFAULT_DATA_DIR = "./data";

export function resolveUserDataRoot(): string {
  if (process.platform === "win32") {
    return process.env.APPDATA ?? path.join(os.homedir(), "AppData", "Roaming");
  }
  if (process.platform === "darwin") {
    return path.join(os.homedir(), "Library", "Application Support");
  }
  return process.env.XDG_DATA_HOME ?? path.join(os.homedir(), ".local", "share");
}

export function resolveUrlToMarkdownDataDir(): string {
  // 1. Environment variable override
  const override = process.env.URL_DATA_DIR?.trim();
  if (override) return path.resolve(override);

  // 2. Check for EXTEND.md in skill directory
  const skillDir = path.dirname(process.argv[1] || __filename);
  const extendPath = path.join(skillDir, "..", "EXTEND.md");
  if (existsSync(extendPath)) {
    try {
      const content = readFileSync(extendPath, "utf-8");
      const match = content.match(/default_data_dir:\s*(.+)/i);
      if (match?.[1]?.trim()) {
        return path.resolve(match[1].trim());
      }
    } catch {}
  }

  // 3. Fallback to default
  return DEFAULT_DATA_DIR;
}

export function resolveUrlToMarkdownChromeProfileDir(): string {
  const override = process.env.URL_CHROME_PROFILE_DIR?.trim();
  if (override) return path.resolve(override);
  return path.join(resolveUserDataRoot(), APP_DATA_DIR, URL_TO_MARKDOWN_DATA_DIR, PROFILE_DIR_NAME);
}
