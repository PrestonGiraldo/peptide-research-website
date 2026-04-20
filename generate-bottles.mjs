import fs from "fs";
import https from "https";
import http from "http";

const API_KEY = "6e80d3e0d8b31353519ef206a7d22b60";
const OUT = "C:/Users/Preston Giraldo/Downloads/your-company-name/public/images";

const prompts = [
  {
    name: "product-bpc157",
    prompt: "luxury pharmaceutical research peptide vial, dark charcoal background, gold metallic label reading BPC-157, hexagonal branding elements, premium laboratory product photography, moody studio lighting, bokeh, ultra sharp, dark elegant scientific aesthetic"
  },
  {
    name: "product-tb500",
    prompt: "luxury pharmaceutical research peptide vial, dark charcoal background, gold metallic label reading TB-500, hexagonal branding elements, premium laboratory product photography, moody studio lighting, bokeh, ultra sharp, dark elegant scientific aesthetic"
  },
  {
    name: "product-ipamorelin",
    prompt: "luxury pharmaceutical research peptide vial, dark charcoal background, gold metallic label reading Ipamorelin, hexagonal branding elements, premium laboratory product photography, moody studio lighting, bokeh, ultra sharp, dark elegant scientific aesthetic"
  },
];

function post(url, data, headers) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const body = JSON.stringify(data);
    const req = https.request({ hostname: u.hostname, path: u.pathname + u.search, method: "POST",
      headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body), ...headers }
    }, res => { let d = ""; res.on("data", c => d += c); res.on("end", () => resolve(JSON.parse(d))); });
    req.on("error", reject); req.write(body); req.end();
  });
}

function get(url, headers) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const mod = u.protocol === "https:" ? https : http;
    mod.get({ hostname: u.hostname, path: u.pathname + u.search, headers }, res => {
      let d = ""; res.on("data", c => d += c); res.on("end", () => resolve(JSON.parse(d)));
    }).on("error", reject);
  });
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const mod = u.protocol === "https:" ? https : http;
    const file = fs.createWriteStream(dest);
    mod.get(url, res => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close(); return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      res.pipe(file); file.on("finish", () => { file.close(); resolve(); });
    }).on("error", reject);
  });
}

const headers = { "Authorization": `Bearer ${API_KEY}` };

for (const p of prompts) {
  console.log("Submitting:", p.name);
  const res = await post("https://api.kie.ai/api/v1/jobs/createTask", {
    model: "nano-banana-2",
    taskType: "txt2img",
    input: { prompt: p.prompt, resolution: "2K", num_outputs: 1 }
  }, headers);

  const taskId = res?.data?.taskId || res?.taskId;
  if (!taskId) { console.log("No taskId:", JSON.stringify(res)); continue; }
  console.log("  taskId:", taskId);

  let imgUrl = null;
  for (let i = 0; i < 60; i++) {
    await new Promise(r => setTimeout(r, 8000));
    const info = await get(`https://api.kie.ai/api/v1/jobs/recordInfo?taskId=${taskId}`, headers);
    const status = info?.data?.status || info?.status;
    console.log("  poll", i + 1, status);
    const outputs = info?.data?.output || info?.output;
    if (outputs && outputs.length > 0) { imgUrl = outputs[0]; break; }
    if (status === "failed") break;
  }

  if (imgUrl) {
    const dest = `${OUT}/${p.name}.jpg`;
    await download(imgUrl, dest);
    console.log("  saved:", dest);
  } else {
    console.log("  no image returned for", p.name);
  }
}
console.log("Done.");
