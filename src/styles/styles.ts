import type { Renderable } from "../utils";
import fs from "fs";
import { createHash } from "node:crypto";

const stylesheet = fs.readFileSync("./src/styles/styles.css", "utf-8");
export const stylesheetHref = `/styles.css?v=${createHash("sha256").update(stylesheet).digest("hex").slice(0, 12)}`;

export const StyleSheet: () => Renderable = () => {
  return {
    path: "styles.css",
    render: () => stylesheet,
  };
};
