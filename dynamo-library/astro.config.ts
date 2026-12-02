import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, process.cwd(), "");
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

  return {
    site,
    base,
    output: "static",
    trailingSlash: "always",
  };
});
