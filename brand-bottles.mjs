import sharp from "sharp";

const base = "C:/Users/Preston Giraldo/Downloads/your-company-name/public/images";
const logoPath = `${base}/logo.png`;
const products = ["product-bpc157", "product-tb500", "product-ipamorelin"];

// Resize logo to 300px wide, preserve transparency
const logoBuffer = await sharp(logoPath)
  .resize(300, 300, { fit: "inside" })
  .png()
  .toBuffer();

for (const name of products) {
  const src = `${base}/${name}-orig.jpg`;
  const { width, height } = await sharp(src).metadata();

  // Centre the logo in the bottom third of the image
  const left = Math.round((width - 300) / 2);
  const top = Math.round(height * 0.55);

  await sharp(src)
    .composite([{
      input: logoBuffer,
      top,
      left,
      blend: "over",
    }])
    .jpeg({ quality: 92 })
    .toFile(`${base}/${name}.jpg`);

  console.log("branded:", name);
}
console.log("Done.");
