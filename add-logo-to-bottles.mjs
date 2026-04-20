import sharp from "sharp";
import path from "path";

const base = "C:/Users/Preston Giraldo/Downloads/your-company-name/public/images";
const logoPath = `${base}/logo.png`;
const products = ["product-bpc157.jpg", "product-tb500.jpg", "product-ipamorelin.jpg"];

const logoResized = await sharp(logoPath)
  .resize(220, 220, { fit: "inside" })
  .png()
  .toBuffer();

for (const file of products) {
  const input = `${base}/${file}`;
  const { width, height } = await sharp(input).metadata();
  const left = Math.round(width * 0.5 - 110);
  const top = Math.round(height * 0.08);
  await sharp(input)
    .composite([{ input: logoResized, top, left, blend: "over" }])
    .toFile(`${base}/branded-${file}`);
  console.log("branded:", file);
}
