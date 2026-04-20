import fs from "fs";

const placeholder = "https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg";

const jobs = [
  {
    file: "about-us/components/Layout522.jsx",
    imgs: ["/images/product-bpc157.jpg", "/images/product-tb500.jpg", "/images/product-ipamorelin.jpg"],
  },
  {
    file: "product/components/Layout423.jsx",
    imgs: ["/images/product-bpc157.jpg", "/images/product-tb500.jpg", "/images/product-ipamorelin.jpg"],
  },
];

for (const { file, imgs } of jobs) {
  let content = fs.readFileSync(file, "utf8");
  let i = 0;
  content = content.replaceAll(placeholder, () => imgs[i++ % imgs.length]);
  fs.writeFileSync(file, content);
  console.log("fixed:", file);
}
