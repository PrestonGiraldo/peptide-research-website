import fs from "fs";
import path from "path";

const base = "C:/Users/Preston Giraldo/Downloads/your-company-name";

// Color mapping: orange → gold
const colorMap = [
  ["#d97757", "#C8A84B"],
  ["#c4663f", "#A8863A"],
  ["rgba(217, 119, 87,", "rgba(200, 168, 75,"],
  ["rgba(217,119,87,",   "rgba(200,168,75,"],
  ["rgba(217, 119, 87,0", "rgba(200, 168, 75, 0"],
  // blue secondary → warm bronze
  ["#6a9bcc", "#B8963A"],
  // CSS variable names
  ["--color-brand-orange", "--color-brand-gold"],
  ["color-brand-orange",   "color-brand-gold"],
  ["var(--color-brand-orange)", "var(--color-brand-gold)"],
];

// Brand name
const brandMap = [
  ["YourCo.", "Prime Labs"],
  ["Your Company", "Prime Labs"],
  ["your company", "Prime Labs"],
  ["© 2026 Your Company", "© 2026 Prime Labs"],
  ["© 2026 Your company", "© 2026 Prime Labs"],
];

const dirs = [
  "src",
  "home/components",
  "about-us/components",
  "contact/components",
  "product/components",
  "shop/components",
  "purity-and-compliance/components",
];

let count = 0;
for (const dir of dirs) {
  const full = path.join(base, dir);
  if (!fs.existsSync(full)) continue;
  for (const file of fs.readdirSync(full)) {
    if (!file.match(/\.(jsx|css|js)$/)) continue;
    const fp = path.join(full, file);
    let c = fs.readFileSync(fp, "utf8");
    const orig = c;
    for (const [from, to] of [...colorMap, ...brandMap]) {
      c = c.replaceAll(from, to);
    }
    if (c !== orig) {
      fs.writeFileSync(fp, c);
      console.log("updated:", dir + "/" + file);
      count++;
    }
  }
}
console.log(`\nDone — ${count} files updated.`);
