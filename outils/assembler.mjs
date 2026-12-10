import fs from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const read = (f) => fs.readFileSync(f, "utf8");
const media = {};
for (const name of fs.readdirSync("assets").sort()) {
  if (!/\.(png|jpe?g|webp|woff2)$/.test(name)) continue;
  const ext = name.split(".").pop(),
    type =
      ext === "woff2"
        ? "font/woff2"
        : "image/" + (ext === "jpg" ? "jpeg" : ext);
  media[name] =
    "data:" +
    type +
    ";base64," +
    fs.readFileSync("assets/" + name).toString("base64");
}
const js = ["cas", "examens", "physio", "jeu"]
  .map((n) => read("src/" + n + ".js"))
  .join("\n");
const html = read("src/page.html")
  .replace("/*LICENCE*/", () => read("LICENSE").trimEnd())
  .replace("/*STYLE*/", () => read("src/style.css"))
  .replace("/*CODE*/", () => "const IMG=" + JSON.stringify(media) + ";\n" + js);
fs.writeFileSync("index.html", html);
