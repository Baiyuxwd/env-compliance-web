# 清源 · 环境合规工作台（网页版）· 源码仓库

**在线访问：<https://baiyuxwd.github.io/env-compliance-web/>**

本仓库是「清源 · 环境合规工作台」的完整源码：静态网页 + 环境合规插件计算引擎 + 自动构建与部署。所有计算都在浏览器本地完成，不依赖后端，不上传填报数据；页面不依赖 Node 或外网资源。

## 目录结构

```
env-web/              网页本体（GitHub Pages 部署目录）
  index.html
  assets/             页面脚本、样式、界面词典、报告翻译层
  build.mjs           把插件计算模块打包成浏览器脚本（env.bundle.js / i18n-dicts.js / report-i18n.global.js）
  README.md           页面详细说明（功能、数据边界、已验证项）
env-compliance-cn/    环境合规插件：计算引擎、法规数据、15 个工具
env-pipeline-cn/      环境流水线插件：2 条流水线
.github/workflows/    自动构建与 GitHub Pages 部署
```

## 通过 GitHub 修改

任何有仓库写权限的 AI / 协作者都可以直接改源码，推送到 `main`（或发 Pull Request 由维护者合并）后自动上线：

1. **改界面、交互、样式**：改 `env-web/index.html`、`env-web/assets/app.js`、`styles.css`、`i18n*.js` 等。
2. **改计算方法、法规数据、导出内容**：改 `env-compliance-cn/lib/engine.js`、`data.js`、`laws.js`、`laws-cn-en.js`、`tools.js`，或 `env-pipeline-cn/pipeline.js`。
3. 推送 / 合并到 `main` 后，GitHub Actions 会自动运行 `node env-web/build.mjs`，重新生成 `env-web/assets/env.bundle.js`、`i18n-dicts.js`、`report-i18n.global.js`，并把 `env-web/` 目录部署到 GitHub Pages（约 1 分钟生效）。
4. 也可以直接在 GitHub 网页上编辑文件（文件页的铅笔图标，或按 `.` 打开 github.dev 编辑器），提交即可。

> `env.bundle.js`、`i18n-dicts.js`、`report-i18n.global.js` 是构建生成物，不用手改：改源文件后由 `build.mjs` / GitHub Actions 重新生成。

### 本地运行 / 预览

```bash
node env-web/build.mjs      # 可选：重新生成打包文件（零 npm 依赖）
```

然后双击 `env-web/index.html`，或 `python -m http.server 8765 --bind 127.0.0.1` 后访问 `http://127.0.0.1:8765/index.html`。

## 数据与边界

- 内置数据基准日：2026-12-27；多法域法规包基准日：2026-12。详见 `env-web/README.md`。
- 结果用于初步判断和合规梳理，不替代法定环评审批、排污许可、监测、碳核查、验收或法律意见。
- 填报数据只在浏览器内存中处理，最近记录存在 `sessionStorage`，不发送到任何服务器。
