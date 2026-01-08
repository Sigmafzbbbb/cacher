# my-cf-cacher | Cloudflare Cache Proxy Example

一个轻量级的 [Cloudflare Worker](https://workers.cloudflare.com/) 脚本，可将任何公共资源（图片、CSS、JS、字体等）在全球 Cloudflare 边缘节点上进行长期缓存。

## ✨ 核心特性

- 🌍 **全球加速**：利用 Cloudflare 全球边缘网络，就近响应用户请求
- ⚡ **极致性能**：利用 [Cloudflare Cache API](https://developers.cloudflare.com/workers/runtime-apis/cache/)，缓存命中时响应极快
- 🔧 **一键部署**：提供 ["Deploy to Cloudflare"](https://deploy.workers.cloudflare.com/?url=https://github.com/xiaofeiTM233/my-cf-cacher) 一键部署，开箱即用
- 📦 **通用代理**：支持任意 URL 资源，无文件类型限制
- 🛠️ **灵活配置**：支持自定义缓存路径和过期时间

## 🚀 部署

### 一键部署

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/xiaofeiTM233/my-cf-cacher)

## 🛠️ 使用方法

`https://<你的Worker域名>/cache/<要缓存的资源的完整URL>`

**示例:**

要缓存 `https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png` 这张图片，可以访问：
`https://cacher.your-project.workers.dev/cache/https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png`

首次访问会从源站抓取并缓存，后续访问将直接从 Cloudflare 边缘节点响应。

## ⚙️ 配置

所有配置项都在 `wrangler.toml` 文件中设置：

- `CACHE_PATH_PREFIX`: 触发缓存功能的路径前缀 (默认为 `/cache/`)
- `CACHE_TTL`: 资源的缓存时间（秒），默认为 10 年 (86400 * 365 * 10 = 315360000 秒)

### 修改配置

直接编辑 `wrangler.toml` 文件中的 `[vars]` 部分：

```toml
[vars]
CACHE_PATH_PREFIX = "/cache/"
CACHE_TTL = "315360000"
```

也可以在 Cloudflare Dashboard 的 Worker 设置页面中覆盖这些环境变量。

## 🛠️ 技术栈

- **运行时**: [Cloudflare Workers](https://workers.cloudflare.com/)
- **缓存**: [Cloudflare Cache API](https://developers.cloudflare.com/workers/runtime-apis/cache/)
- **部署工具**: [Wrangler](https://developers.cloudflare.com/workers/wrangler/)
- **语言**: JavaScript

## 📚 说明

本 README 文档由 AI 辅助生成。如有技术细节需要补充，请提交 Issue 或[与我联系](https://github.com/xiaofeiTM233)！
