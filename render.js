import nunjucks from "nunjucks";
import fs from "fs";

nunjucks.configure("src/templates", { autoescape: true });

fs.writeFileSync("index.html", nunjucks.render("index.njk"));
fs.writeFileSync("about.html", nunjucks.render("about.njk"));
fs.writeFileSync("contact.html", nunjucks.render("contact.njk"));

console.log("All pages rendered!");