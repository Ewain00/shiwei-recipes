# 拾味

根据已有食材推荐菜谱的静态 Web 应用。页面无需构建、数据库或后端服务，可直接托管在 GitHub Pages。

## 自定义食谱

- 点击右上角“添加食谱”录入菜名、食材、调料、步骤、时间、热量和图标。
- 自定义食谱会参与食材匹配，并显示在“我的食谱”和“全部菜谱”中。
- 数据使用浏览器 `localStorage` 保存，可编辑和删除，不会上传到服务器。
- 清除浏览器站点数据会同时删除已保存的自定义食谱。

## 本地预览

在 `outputs` 目录运行：

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

然后访问 `http://127.0.0.1:8765/`。

不要直接双击 `index.html`：菜谱数据通过独立的 `recipes-data.js` 和 `howtocook-recipes.js` 加载，本地 HTTP 服务更接近线上环境。

## 部署到 GitHub Pages

1. 在 GitHub 创建一个仓库，建议使用公开仓库。
2. 将本目录全部文件推送到仓库的 `main` 分支。
3. 打开仓库的 `Settings → Pages`。
4. 在 `Build and deployment` 中将来源设为 `GitHub Actions`。
5. 推送后等待 `Deploy Shiwei to GitHub Pages` 工作流完成。

部署地址通常为：

```text
https://<GitHub 用户名>.github.io/<仓库名>/
```

## 免费资源边界

- GitHub Pages 适合当前这类纯静态页面，可直接托管 HTML、CSS、JavaScript 和数据文件。
- 公开仓库使用 GitHub Actions 标准运行器通常不消耗付费额度；私有仓库会受账户套餐附带的 Actions 分钟数限制。
- GitHub Pages 不运行后台 API、数据库、定时爬虫或 AI 服务。
- 如果以后需要用户登录、云端收藏同步、菜谱搜索 API 或 AI 推荐，可增加 Cloudflare Workers、Supabase 或 Vercel Functions 等免费额度服务。

## 数据说明

当前菜谱由两部分组成：

- `recipes-data.js`：拾味编辑整理的原创演示数据。
- `howtocook-recipes.js`：自动导入自 [Anduin2017/HowToCook](https://github.com/Anduin2017/HowToCook)，源项目采用 Unlicense 公共领域授权。

第三方菜谱的文字内容可以在 Unlicense 条件下使用；接入其他来源前仍须单独确认内容许可和图片版权。
