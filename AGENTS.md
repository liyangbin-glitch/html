# AGENTS.md — HTML 邮件模板仓库

## 项目概览

这是一个 **HTML 邮件模板（EDM / 电子邮件营销）** 仓库，为 PDF Technologies 旗下三条产品线提供营销邮件、事务性邮件和博客嵌入组件：
- **pro/** — PDF Reader Pro（消费端产品）
- **com/** — ComPDFKit（开发者 SDK 产品）
- **lynx/** — LynxPDF（企业端产品）
- **newPro/** / **newCom/** — 新版邮件模板（正在迁移中）
- **test/** — 测试/原型文件（Vue 组件为前端页面原型，与邮件模板无关）
- **pro/blog/** — 嵌入博客页面的 CTA 组件（非邮件，使用 CSS class）
- **pro/admin后台email/** — 后台事务性邮件（注册、密码、授权等），支持多语言（en/ja/zh-cn/zh-tw/th）

## 构建 / 预览 / 测试

本项目 **无构建系统、无 npm、无编译步骤**。

- **预览**：使用 VS Code Live Server 插件（端口 5502）直接打开 `.html` 文件
- **测试**：在浏览器中打开 HTML 文件肉眼检查，或发送到邮件客户端实测
- **无 lint/format 工具**：项目未配置 ESLint / Prettier（`.vscode/settings.json` 中 `prettier.enable: false`）
- **无自动化测试**：没有单元测试或端到端测试

```bash
# 预览邮件模板
# 方式 1：VS Code 中右键 HTML 文件 → "Open with Live Server"
# 方式 2：直接在浏览器中打开 HTML 文件
```

## 目录结构约定

```
email/
├── pro/                          # PDF Reader Pro 邮件
│   ├── {活动名称}/index.html     # 营销邮件（每个活动一个文件夹）
│   ├── admin后台email/           # 事务性邮件模板
│   │   ├── {语言}/              # 多语言版本 (en/ja/zh-cn/zh-tw/th)
│   │   └── aphp/               # PHP 后端使用的模板
│   ├── 签署邮件/                 # eSign 功能相关邮件
│   ├── blog/                    # 博客嵌入 CTA 组件
│   └── 自定义组件/               # Web Components 实验
├── com/                          # ComPDFKit 邮件
│   └── {主题名称}/index.html
├── lynx/                         # LynxPDF 邮件
│   └── {主题名称}/index.html
├── newPro/                       # PDF Reader Pro 新版邮件
├── newCom/                       # ComPDFKit 新版邮件
└── test/                         # 测试/原型文件
```

## HTML 邮件编写规范

### 基本结构（必须遵循）

所有邮件模板必须使用 **table 布局**，禁止使用 `<div>` 布局（blog/ 目录除外）：

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,minimum-scale=1,user-scalable=no" />
  <title>邮件标题</title>
</head>
<body style="margin:0;padding:0;">
  <!-- 外层包裹表格：设置背景色 -->
  <table border="0" cellpadding="0" cellspacing="0" width="100%"
    style="font-family:Helvetica,Arial,sans-serif;margin:0;padding:0;background:#F1F5FF;">
    <tr>
      <td>
        <!-- 内容表格：固定 600px 宽度，居中，白色背景 -->
        <table align="center" border="0" cellpadding="0" cellspacing="0" width="600"
          style="border-collapse:collapse;background-color:#fff;padding:0 40px;">
          <!-- 邮件内容区域 -->
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
```

### 样式规范

1. **全部使用 inline style**：邮件客户端不支持 `<style>` 标签（仅 blog/ 组件可用 `<style>`/`<class>`）
2. **背景色**：外层背景统一 `#F1F5FF`，内容区白色 `#fff`
3. **内容宽度**：固定 `width="600"`（600px）
4. **内边距**：内容区左右统一 `padding: 0 40px`
5. **字体族**：
   - PDF Reader Pro / LynxPDF：`font-family: Helvetica, Arial, sans-serif` 或 `font-family: Arial`
   - ComPDFKit：`font-family: 'Poppins'` 或 `font-family: 'Inter'`
   - 事务性邮件部分使用 `font-family: Rubik`
6. **颜色体系**：
   - 正文深色：`#121E3F`、`#07143E`、`#333333`
   - 辅助灰色：`#666666`、`#747D98`
   - 品牌蓝色：`#0033CC`（LynxPDF）、`#0773ED`（PDF Reader Pro）
   - ComPDFKit 绿色：`#31BC98`
   - 背景浅色：`#FAFAFA`、`#F9F9FB`
7. **字号规范**：
   - 标题：`22-30px`，`font-weight: 700`
   - 正文：`16-20px`，`line-height: 150%` 或 `24px`
   - 小字/注释：`12-14px`
8. **图片**：必须设置 `width`、`alt`、`style="display:block;border:0;"`
9. **按钮**：使用 `<a>` + inline style 或 `<a>` 包裹 `<img>` 实现，不使用 `<button>`
10. **间距**：使用 `<tr><td height="N"></td></tr>` 或 `padding` 控制垂直间距

### 动态变量占位符

项目中存在三种占位符风格，根据所属系统选择：
- **`@variableName@`** — eSign 签署邮件（如 `@signerName@`、`@code@`）
- **`${variableName}`** — 后台事务性邮件（如 `${name}`、`${teamName}`、`${endUpAt}`）
- **`#@variableName`** — ComPDFKit 邮件（如 `#@website`、`#@username`）

### 退订链接

营销邮件必须包含退订链接：`$[LI:UNSUBSCRIBE]$`（Zoho Campaigns 语法）

### 图片托管

图片统一使用远程 CDN 地址，主要来源：
- `stratus.campaign-image.com` — Zoho Campaigns CDN
- `campaign-image.com` — Zoho 旧版 CDN
- `pdfreaderpro-us.oss-us-east-1.aliyuncs.com` — 阿里云 OSS
- `compdf.oss-us-east-1.aliyuncs.com` — ComPDF 阿里云 OSS
- `wms.compdf.com` — ComPDF 自有 CDN
- `store.pdfreaderpro.com` — PDF Reader Pro 静态资源

### UTM 追踪参数

营销邮件中的链接必须带 UTM 参数：
```
?utm_source=edm&utm_medium={功能/位置}&utm_campaign={活动名}
# 或
?utm_source=newsletter&utm_medium={按钮描述}&utm_campaign={活动名}
```

### 多语言支持

事务性邮件需提供多语言版本，当前支持：
- `en` — 英文（默认）
- `ja` — 日文
- `zh-cn` — 简体中文
- `zh-tw` — 繁体中文
- `th` — 泰文

翻译时保持 HTML 结构完全一致，仅替换文本内容和 `<html lang="xx">`。

### 邮件尾部标准结构

营销邮件统一包含：
1. 署名："Best Regards ❤️ + 团队名"
2. 页脚区域（浅灰背景）：官网链接、支持邮箱、ComPDF 署名
3. 退订链接
4. 版权声明："2014–2026 PDF Technologies, Inc., a KDAN Company. All Rights Reserved."
5. 社交媒体图标（PDF Reader Pro、ComPDF、Facebook、X、Email）

### 注释规范

使用中文注释标记邮件区域：
```html
<!-- 头部 -->
<!-- 描述 -->
<!-- 按钮 -->
<!-- 内容区 -->
```

## 禁止事项

- **禁止在邮件模板中使用 `<div>` 布局**（blog/ 除外）
- **禁止使用 CSS class 样式**（blog/ 除外，部分新版模板允许辅助 class 配合 inline style）
- **禁止使用 JavaScript**（邮件客户端不执行 JS）
- **禁止使用 CSS Flexbox / Grid**（邮件客户端不支持）
- **禁止使用外部 CSS 文件**
- **禁止使用 `position: absolute/relative`**（邮件客户端不支持）
- **禁止使用 `<link>` 引入字体**（使用系统字体栈）
- **禁止本地图片路径**（必须使用远程 CDN URL）
