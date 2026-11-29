# Python 数据分析 / 数据采集 · 个人简历网站

这是一个无需后端的个人简历 + 作品集页面，适合展示 Python 数据分析、爬虫采集与自动化项目。
页面包含：简历抬头、数据概览、教育背景、技能清单、项目经历、作品集、关于我、联系方式。

## 一、改成你自己的（只需要改一个文件）

打开 `content.js`，从上往下改这 5 处：

1. **基本信息**：`name`（姓名）、`school`（学校专业）、`location`（城市）、`email`、`phone`、`wechat`。
2. **链接**：`github`、`csdn`、`gitee`（没有就留空 `""`，页面上对应按钮会自动隐藏）。
3. **简历 PDF**：把简历导出成 PDF 放进这个文件夹，然后把 `resumeUrl` 写成 `"resume.pdf"`，右上角就会出现「下载简历」。
4. **简历内容**：`education`（教育背景）、`honors`（证书荣誉）、`skillGroups`（技能条，`level` 是 0–100 的百分比）、`experiences`（项目经历）。
5. **作品卡片**：`projects` 里每一项的 `title`、`description`、`tags`、`link`、`bgImage`。
   - `link` 指向你项目页面或截图的相对路径，例如 `"Portfolio/价格趋势.html"`。
   - `bgImage` 是卡片顶部的大图。

改完保存，双击 `index.html` 刷新即可看到变化。

## 二、新增/删除作品卡片

复制 `projects` 里的一项（`{ ... },` 整段），粘贴到列表末尾，改掉 `number`、`title`、`link` 即可。
`category` 只能是 `analysis`（数据分析）、`crawler`（爬虫采集）、`automation`（自动化）三种，否则筛选按钮里看不到。

## 三、本地查看

直接双击 `index.html`。如果项目页面里的图表不显示，用 VS Code 的 Live Server 插件打开会更稳。

## 四、免费发布

在 GitHub 新建公开仓库，仓库名设为 `你的GitHub用户名.github.io`，上传本文件夹全部文件；
进入仓库 **Settings → Pages**，Source 选 **Deploy from a branch**，分支 `main`、目录 `/ (root)`，保存。
几分钟后访问 `https://你的GitHub用户名.github.io`。

## 五、打印成 PDF 简历

页面已适配打印：按 `Ctrl + P`，会隐藏粒子背景、筛选按钮和作品缩略图，只保留文字内容，
可直接「另存为 PDF」当简历投递。
