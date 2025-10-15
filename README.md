# gemini-cli-secure

这是一个支持多版本（`gpt-4.1`, `gpt-4o`, `gpt-4o-mini`, `gpt-3.5-turbo`, `gpt-4.1-0605`, `gpt-4o-0506`, `gpt-4.1-2.5pro`）的安全反向代理。

✅ 同时支持：
- 使用根路径（不带 `/v1`）
- 使用 `/v1` 路径

✅ 可自定义 Access Key，只有知道密钥的用户才能访问。

部署后只需设置以下环境变量：
- `OPENAI_API_KEY`：你的真实 OpenAI Key  
- `ACCESS_KEY`：你自定义的访问密码
