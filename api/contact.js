// Vercel serverless function: 포트폴리오 문의 → Resend로 메일 전송
// 필요한 환경 변수 (Vercel Project → Settings → Environment Variables):
//   RESEND_API_KEY  — https://resend.com 에서 발급
//   CONTACT_TO      — 받을 메일 주소 (Resend 가입 메일과 같아야 도메인 인증 없이 발송 가능)

const MAX = { name: 100, email: 200, message: 5000 };

function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return Object.fromEntries(new URLSearchParams(req.body));
    }
  }
  return {};
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!apiKey || !to) {
    return res.status(500).json({ success: false, message: "메일 설정(RESEND_API_KEY, CONTACT_TO)이 아직 없어요." });
  }

  const body = readBody(req);
  // 스팸 봇용 숨은 칸이 채워졌으면 조용히 성공 처리
  if (body._honey) return res.status(200).json({ success: true });

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "필수 항목이 비어 있어요." });
  }
  if (name.length > MAX.name || email.length > MAX.email || message.length > MAX.message) {
    return res.status(400).json({ success: false, message: "입력이 너무 길어요." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: "이메일 형식을 확인해 주세요." });
  }

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `[포트폴리오] ${name.replace(/[\r\n]+/g, " ")}님의 문의`,
      text: `이름: ${name}\n이메일: ${email}\n\n${message}`,
    }),
  });

  if (!r.ok) {
    const detail = await r.text().catch(() => "");
    console.error("[contact] resend error", r.status, detail);
    return res.status(502).json({ success: false, message: "메일 전송에 실패했어요." });
  }
  return res.status(200).json({ success: true });
};
