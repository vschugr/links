import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import { portfolio } from "./scripts/portfolio";

const fileEnv = loadEnv(process.env.NODE_ENV ?? "development", process.cwd(), "");
const repository = process.env.GITHUB_REPOSITORY ?? "";
const [owner, repositoryName] = repository.split("/");
const site =
  process.env.SITE_URL ||
  fileEnv.SITE_URL ||
  (owner ? `https://${owner}.github.io` : undefined);
const defaultBase =
  owner && repositoryName && repositoryName.toLowerCase() !== `${owner.toLowerCase()}.github.io`
    ? `/${repositoryName}`
    : "/";
const configuredBase = process.env.BASE_PATH || fileEnv.BASE_PATH || defaultBase;
const base = configuredBase === "/" ? "/" : `/${configuredBase.replace(/^\/+|\/+$/g, "")}`;

export default defineConfig({
  ...(site ? { site } : {}),
  base,
  output: "static",
  trailingSlash: "always",
  integrations: [portfolio],
});
