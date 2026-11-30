import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const output = new URL("./public/", import.meta.url);
await mkdir(output, { recursive: true });
for (const name of ["index.html", "site.css", "site.js", "robots.txt", "sitemap.xml"]) {
  await copyFile(new URL(name, import.meta.url), new URL(name, output));
}
for (const name of ["chave-automotiva.jpg", "sidnei-marca.png"]) {
  const encoded = await readFile(new URL(`./${name}.b64`, import.meta.url), "utf8");
  await writeFile(new URL(name, output), Buffer.from(encoded, "base64"));
}
