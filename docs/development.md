# Hancode 开发构建

## 环境要求

运行 WordPress 插件只需要 PHP 和 WordPress。修改前端源码时需要：

- Node.js 20 或更高版本。
- npm 10 或更高版本。
- PHP 7.0 或更高版本，用于插件语法检查。

## 安装开发依赖

```bash
npm ci
```

`node_modules` 不会进入插件 Release ZIP。

## 日常开发

监听 `src` 并自动重新构建：

```bash
npm run dev
```

执行一次完整构建：

```bash
npm run build
```

检查源码格式：

```bash
npm run format:check
```

自动格式化 JS、CSS 和构建脚本：

```bash
npm run format
```

## 源码结构

```text
src/
├── js/
│   ├── admin/
│   │   ├── index.js                 后台主入口与代码片段管理器
│   │   ├── runtime.js               恢复模块使用的轻量 CommonJS 运行时
│   │   └── modules/                 按功能拆分的后台业务模块
│   │       └── vendor/              原发布包包含的第三方 UI 库
│   ├── admin-bar.js                 管理员工具栏
│   ├── admin-global-lite.js         后台通用选项卡
│   ├── css-live-preview.js          CSS 实时预览
│   └── notices.js                   后台通知
└── css/
    ├── admin.css                    后台主样式
    ├── admin-bar.css                工具栏样式
    └── admin-global-lite.css        后台通用样式
```

原始插件发布包只包含压缩的 Webpack 产物，没有附带模块化开发源码。当前 `src/js/admin/modules/` 按原 Webpack 模块边界恢复并使用功能名称组织；`runtime.js` 保留数字模块 ID，以确保原模块之间的依赖关系不变。这些文件是现在持续维护的开发源码，而不是对原上游源码仓库的逐字复制。

第三方库位于 `modules/vendor/`。升级第三方库时应整体替换对应模块，避免与业务修改混在一起。

## 构建产物

构建脚本为 `scripts/build.mjs`，使用 esbuild：

- 从 `src/js` 和 `src/css` 编译到 `build/`。
- `minify` 始终为 `false`，不会生成压缩 JS/CSS。
- 不生成 source map 或额外压缩包。
- 自动计算资源内容哈希并更新 `build/*.asset.php`。
- 保留 WordPress 所需的依赖声明，例如后台主包的 `jquery`。

**不要直接修改 `build/`。** 构建会覆盖该目录中的对应文件；所有功能修改应提交到 `src/`。

## Release

Tag 工作流会依次执行：

```bash
npm ci
npm run format:check
npm run build
```

然后才打包 `build`、PHP、图片、语言和文档文件。Release ZIP 不包含 `node_modules`，插件安装后也不需要执行 npm。

## 修改检查清单

1. 在 `src` 中修改业务源码。
2. 执行 `npm run format:check`。
3. 执行 `npm run build`。
4. 检查生成 JS 的语法和 PHP 入口语法。
5. 在 WordPress 后台验证对应页面。
6. 同时提交 `src` 变更和重新生成的未压缩 `build` 产物。
