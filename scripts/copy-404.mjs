import { copyFileSync } from "fs";
import { resolve } from "path";

const dist = resolve(import.meta.dirname, "..", "dist");
copyFileSync(resolve(dist, "index.html"), resolve(dist, "404.html"));
