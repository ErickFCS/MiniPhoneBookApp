import { access, cp, mkdir, readFile, writeFile } from "fs/promises";


const template = await readFile("./dist/Client/index.html", "utf-8");
const { render } = await import("./dist/Server/entry-server.js");
const rendered = render("/") || undefined;
const html = template
    .replace("<!--app-body-->", rendered.html)
    .replace("<!--app-head-->", rendered.head);
await access("./dist/ssg").catch(async () => {
    await mkdir("./dist/ssg");
});
await cp("./dist/Client/assets", "./dist/ssg/assets", { recursive: true });
await writeFile("./dist/ssg/index.html", html, "utf-8");
console.log("SSR Generation is done");
