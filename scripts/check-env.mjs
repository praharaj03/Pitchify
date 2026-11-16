import { existsSync } from "node:fs";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const required = ["NEXT_PUBLIC_SANITY_PROJECT_ID", "NEXT_PUBLIC_SANITY_DATASET", "NEXT_PUBLIC_SANITY_API_VERSION", "SANITY_WRITE_TOKEN", "AUTH_SECRET", "AUTH_GITHUB_ID", "AUTH_GITHUB_SECRET", "AUTH_URL"];
let missing = false;
for (const key of required) {
  const configured = Boolean(process.env[key]?.trim());
  console.log(`${configured ? "OK" : "MISSING"} ${key}`);
  if (!configured) missing = true;
}
if (process.env.AUTH_SECRET && process.env.AUTH_SECRET.length < 32) {
  console.error("AUTH_SECRET must contain at least 32 characters.");
  missing = true;
}
for (const key of ["AUTH_URL", "SITE_URL"]) {
  if (!process.env[key]) continue;
  try {
    const url = new URL(process.env[key]);
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) throw new Error("Invalid origin");
  } catch {
    console.error(`${key} must be an HTTP(S) URL without credentials.`);
    missing = true;
  }
}
if (missing) process.exitCode = 1;
else console.log("All required environment variables are present. Values were not displayed.");
