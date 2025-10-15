import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const TARGET = "https://api.openai.com/v1";
const GEMINI_KEY = process.env.API_KEY; // 你的官方 OpenAI Key
const ACCESS_KEY = process.env.ACCESS_KEY; // 自定义访问密码

// 兼容 /v1 和非 /v1 请求
app.use(async (req, res) => {
  const userKey = req.headers.authorization?.replace("Bearer ", "") || "";
  if (userKey !== ACCESS_KEY) {
    return res.status(401).send("Unauthorized: invalid access key.");
  }

  let targetUrl = req.url.startsWith("/v1")
    ? `${TARGET}${req.url}`
    : `${TARGET}/v1${req.url}`;

  const headers = {
    ...req.headers,
    host: "api.openai.com",
  };
  delete headers["content-length"];
  delete headers["accept-encoding"];

  try {
    const response = await fetch(targetUrl, {
      method: req.method,
      headers,
      body:
        req.method !== "GET" && req.method !== "HEAD"
          ? JSON.stringify(req.body)
          : undefined,
    });

    const data = await response.text();
    res.status(response.status).send(data);
  } catch (err) {
    console.error(err);
    res.status(500).send("Proxy error: " + err.message);
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () =>
  console.log(`✅ Gemini CLI Secure proxy running on port ${PORT}`)
);
