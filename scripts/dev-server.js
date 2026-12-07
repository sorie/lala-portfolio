// 로컬 미리보기 서버: 정적 파일 + /api/contact (Vercel 함수와 같은 코드)
// 사용법: node scripts/dev-server.js  →  http://localhost:5173
// 메일 전송에 필요한 RESEND_API_KEY, CONTACT_TO 는 .env.local 에서 읽습니다.

const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const PORT = Number(process.env.PORT) || 5173;

// .env.local 읽기 (이미 설정된 환경 변수는 덮어쓰지 않음)
const envFile = path.join(ROOT, ".env.local");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const contact = require(path.join(ROOT, "api", "contact.js"));

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

// Vercel의 req/res 헬퍼(status, json, body)를 흉내 냄
function vercelize(req, res, raw) {
  const type = req.headers["content-type"] || "";
  if (type.includes("application/json")) {
    try {
      req.body = JSON.parse(raw || "{}");
    } catch {
      req.body = raw;
    }
  } else {
    req.body = raw;
  }
  res.status = (code) => ((res.statusCode = code), res);
  res.json = (obj) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(obj));
    return res;
  };
}

http
  .createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = decodeURIComponent(url.pathname);

    if (pathname.replace(/\/$/, "") === "/api/contact") {
      let raw = "";
      req.on("data", (c) => {
        raw += c;
        if (raw.length > 1e6) req.destroy();
      });
      req.on("end", async () => {
        vercelize(req, res, raw);
        try {
          await contact(req, res);
        } catch (err) {
          console.error(err);
          res.status(500).json({ success: false, message: "Server error" });
        }
        console.log(`POST /api/contact → ${res.statusCode}`);
      });
      return;
    }

    let file = path.join(ROOT, pathname);
    if (!file.startsWith(ROOT)) return res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    fs.readFile(file, (err, data) => {
      if (err) return res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
      res.writeHead(200, {
        "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream",
        "Cache-Control": "no-store",
      });
      res.end(data);
    });
  })
  .listen(PORT, () => {
    const ready = process.env.RESEND_API_KEY && process.env.CONTACT_TO;
    console.log(`Portfolio dev server: http://localhost:${PORT}`);
    console.log(ready ? "Contact mail: ready" : "Contact mail: .env.local 에 RESEND_API_KEY, CONTACT_TO 가 필요합니다");
  });
