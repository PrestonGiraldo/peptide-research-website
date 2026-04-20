import https from "https";
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const API_KEY = "6e80d3e0d8b31353519ef206a7d22b60";
const BASE_URL = "https://api.kie.ai/api/v1/jobs";
const OUT_DIR = path.join(__dirname, "public", "images");

const IMAGES = [
  {
    id: "hero",
    filename: "hero-bg.jpg",
    aspect_ratio: "16:9",
    prompt:
      "Professional pharmaceutical research laboratory, dramatic cinematic lighting, rows of pristine glass vials and peptide compounds on lab bench, dark charcoal and deep navy background, shallow depth of field with bokeh, premium scientific aesthetic, moody atmosphere, ultra high resolution product photography, no people, no text",
  },
  {
    id: "cta",
    filename: "cta-bg.jpg",
    aspect_ratio: "16:9",
    prompt:
      "Scientist reviewing official laboratory documents and certificates of analysis, mass spectrometry analytical equipment glowing in background, dark moody cinematic atmosphere, blue accent lighting, precision scientific instruments, pharmaceutical compliance setting, dramatic side lighting, no text visible, ultra sharp",
  },
  {
    id: "about",
    filename: "about-bg.jpg",
    aspect_ratio: "3:2",
    prompt:
      "Modern pharmaceutical research facility interior, pristine minimalist design, stainless steel analytical equipment, clean room aesthetic, dark charcoal walls with accent lighting, wide architectural photography, empty lab benches with scientific instruments, premium corporate laboratory, no people, no text",
  },
  {
    id: "product-bpc157",
    filename: "product-bpc157.jpg",
    aspect_ratio: "4:5",
    prompt:
      "Single pharmaceutical research vial, amber glass with clear liquid peptide compound, clinical white rubber stopper, isolated on deep charcoal gradient background, professional studio product photography, dramatic single-source side lighting, razor sharp focus, premium minimalist composition, no text, no labels",
  },
  {
    id: "product-tb500",
    filename: "product-tb500.jpg",
    aspect_ratio: "4:5",
    prompt:
      "Research-grade lyophilized peptide vial, clear glass, white freeze-dried powder inside, dark navy blue gradient background, soft dramatic studio lighting, pharmaceutical product photography, precision depth of field, clinical premium aesthetic, no text, no labels",
  },
  {
    id: "product-ipamorelin",
    filename: "product-ipamorelin.jpg",
    aspect_ratio: "4:5",
    prompt:
      "Two laboratory glass vials with peptide compounds, frosted glass texture, isolated on dark slate background, moody atmospheric studio lighting, scientific product photography, shallow depth of field, one vial sharp one slightly blurred, premium pharmaceutical aesthetic, no text",
  },
  {
    id: "product-cjc1295",
    filename: "product-cjc1295.jpg",
    aspect_ratio: "4:5",
    prompt:
      "Close-up pharmaceutical research vial with translucent liquid, glass catching dramatic light, dark background with subtle teal gradient, ultra sharp macro product photography, cinematic lighting with rim highlight, premium laboratory supply imagery, no text, no labels",
  },
  {
    id: "product-generic",
    filename: "product-generic.jpg",
    aspect_ratio: "4:5",
    prompt:
      "Arrangement of three pharmaceutical glass vials on dark matte surface, research peptide compounds, different sizes, dramatic studio lighting creating specular highlights on glass, charcoal background, premium scientific product photography, professional commercial image, no text",
  },
  {
    id: "purity",
    filename: "purity-bg.jpg",
    aspect_ratio: "16:9",
    prompt:
      "HPLC high-performance liquid chromatography machine in operation, pharmaceutical laboratory, glowing analytical display screens with chromatogram peaks, dark moody laboratory environment, blue and white technical lighting, premium scientific equipment photography, cinematic composition, no text visible",
  },
];

async function post(path, body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const req = https.request(
      {
        hostname: "api.kie.ai",
        path,
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(data),
        },
      },
      (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () => {
          try { resolve(JSON.parse(body)); }
          catch { resolve({ raw: body }); }
        });
      }
    );
    req.on("error", reject);
    req.write(data);
    req.end();
  });
}

async function get(path) {
  return new Promise((resolve, reject) => {
    https.get(
      { hostname: "api.kie.ai", path, headers: { Authorization: `Bearer ${API_KEY}` } },
      (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () => {
          try { resolve(JSON.parse(body)); }
          catch { resolve({ raw: body }); }
        });
      }
    ).on("error", reject);
  });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const client = url.startsWith("https") ? https : http;
    client.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        downloadFile(res.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      res.pipe(file);
      file.on("finish", () => { file.close(); resolve(); });
    }).on("error", (e) => { fs.unlink(dest, () => {}); reject(e); });
  });
}

async function poll(taskId, label) {
  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 6000));
    const res = await get(`/api/v1/jobs/recordInfo?taskId=${taskId}`);
    const state = res?.data?.state ?? res?.data?.status;
    process.stdout.write(`\r  [${label}] polling ${i + 1}/60 — state: ${state}   `);
    if (state === "success" || state === "completed" || state === "SUCCEEDED") {
      const result = res?.data?.result ?? res?.data;
      // Try common image URL fields
      const url =
        result?.images?.[0]?.url ??
        result?.image_url ??
        result?.url ??
        result?.output?.[0] ??
        JSON.stringify(result);
      console.log(`\n  ✓ Done: ${url?.substring?.(0, 80) ?? url}`);
      return url;
    }
    if (state === "failed" || state === "FAILED" || state === "error") {
      console.log(`\n  ✗ Failed: ${JSON.stringify(res?.data)}`);
      return null;
    }
  }
  console.log(`\n  ✗ Timed out`);
  return null;
}

async function main() {
  console.log(`\n🎨 Generating ${IMAGES.length} images at 2K via Kie.ai Nano Banana 2\n`);

  // Submit all tasks concurrently
  const tasks = [];
  for (const img of IMAGES) {
    console.log(`→ Submitting: ${img.id} (${img.aspect_ratio})`);
    const res = await post("/api/v1/jobs/createTask", {
      model: "nano-banana-2",
      input: {
        prompt: img.prompt,
        aspect_ratio: img.aspect_ratio,
        resolution: "2K",
        output_format: "jpg",
      },
    });
    const taskId = res?.data?.taskId ?? res?.data?.task_id;
    console.log(`  taskId: ${taskId} | full response: ${JSON.stringify(res)}`);
    tasks.push({ ...img, taskId });
  }

  console.log("\n⏳ Polling for results...\n");

  const results = {};
  for (const task of tasks) {
    if (!task.taskId) {
      console.log(`✗ ${task.id}: no taskId — skipping`);
      continue;
    }
    const url = await poll(task.taskId, task.id);
    if (url && url.startsWith("http")) {
      const dest = path.join(OUT_DIR, task.filename);
      console.log(`  ↓ Downloading → public/images/${task.filename}`);
      try {
        await downloadFile(url, dest);
        results[task.id] = `/images/${task.filename}`;
        console.log(`  ✓ Saved`);
      } catch (e) {
        console.log(`  ✗ Download failed: ${e.message}`);
        results[task.id] = url;
      }
    } else {
      results[task.id] = url;
    }
  }

  console.log("\n✅ Image generation complete:\n");
  console.log(JSON.stringify(results, null, 2));
  fs.writeFileSync(path.join(__dirname, "image-results.json"), JSON.stringify(results, null, 2));
  console.log("\nSaved to image-results.json\n");
}

main().catch(console.error);
