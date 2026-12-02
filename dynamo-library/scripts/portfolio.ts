import { copyFileSync, cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";

const root = fileURLToPath(new URL("../../", import.meta.url));
const pages = ["index.html", "profile/index.html", "hytte/index.html", "impressum/index.html"];

export const portfolio: AstroIntegration = {
  name: "portfolio",
  hooks: {
    "astro:config:setup": ({ config, command }) => {
      if (command !== "dev" && command !== "build") return;
      const publicDir = fileURLToPath(config.publicDir);
      mkdirSync(publicDir, { recursive: true });
      rmSync(resolve(publicDir, "assets"), { recursive: true, force: true });
      cpSync(resolve(root, "assets"), resolve(publicDir, "assets"), { recursive: true });
      copyFileSync(resolve(root, "style.css"), resolve(publicDir, "style.css"));
    },
    "astro:server:setup": ({ server, logger }) => {
      const publicDir = server.config.publicDir;
      server.watcher.add([...pages, "style.css", "assets"].map((file) => resolve(root, file)));
      server.watcher.on("all", (event, path) => {
        const file = relative(root, path).split(sep).join("/");
        if (file === "style.css" || file.startsWith("assets/")) {
          const target = resolve(publicDir, file);
          try {
            if (event === "unlink") rmSync(target, { force: true });
            else if (event === "add" || event === "change") {
              mkdirSync(dirname(target), { recursive: true });
              copyFileSync(path, target);
            } else return;
          } catch (error) {
            logger.error(`Could not update ${file}: ${error}`);
            return;
          }
        } else if (!pages.includes(file)) return;
        server.ws.send({ type: "full-reload" });
      });
    },
  },
};
