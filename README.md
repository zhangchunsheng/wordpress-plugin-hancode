# 彭城汉码（Hancode）

彭城汉码是一款 WordPress 代码管理插件，基于 **Hancode 0.0.1 / Pengcheng** 开发，保留原插件的代码片段管理功能。

## 功能

- 全站页眉、正文开始位置和页脚脚本。
- PHP、HTML、JavaScript、CSS、文本和通用代码片段。
- 语法高亮、PHP 错误防护、安全模式及错误日志。
- 自动插入位置、执行优先级和条件逻辑。
- 短代码、分类标签和代码片段状态管理。
- 代码片段库、代码生成器及 CSS 实时预览。
- 导入导出和管理员工具栏信息。

## 环境要求

- WordPress 5.0 或更高版本。
- PHP 7.0 或更高版本。

## 开发构建

前端开发源码位于 `src/`，使用 esbuild 编译，所有构建产物均保持未压缩格式：

```bash
npm ci
npm run dev    # 监听源码并自动构建
npm run build  # 执行一次完整构建
```

不要直接修改 `build/`。详细结构及构建规则见 [开发构建文档](docs/development.md)。

## 安装

将本仓库内容放入 `wp-content/plugins/hancode/`，然后在 WordPress 后台启用 **彭城汉码**。

也可以将本仓库目录重命名为 `hancode` 后压缩为 ZIP，通过“插件 → 安装插件 → 上传插件”安装。

## 命名规范

插件内部已完整使用 Hancode 命名：

- 主类和核心类：`Hancode`、`Hancode_*`。
- 常量：`HANCODE_*`。
- 函数、hooks、选项和元数据：`hancode_*`。
- 文章类型：`hancode`、`hancode-blocks`。
- 分类 taxonomy：`hancode_type`、`hancode_location`、`hancode_tags`。
- 通用短代码：`[hancode]`。
- PHP 文件、后台 CSS/JavaScript 标识和资源文件同步使用 `hancode`。

这些标识不再沿用原插件名称。针对原插件编写的扩展或数据库脚本，需要同步调整调用的类名、hooks 和数据键。

## 从原插件迁移

1. 备份数据库，并在原插件中导出代码片段 JSON。
2. 停用原插件，避免迁移期间重复输出代码。
3. 启用彭城汉码，通过“工具 → 导入”导入代码片段。
4. 检查页眉页脚脚本、条件逻辑和插件设置。
5. 将内容中的原通用短代码改为 `[hancode]`。

详细说明见 [迁移与兼容性](docs/migration.md)。

## 目录结构

```text
hancode.php                 插件入口
uninstall.php               卸载及可选数据清理
src/                        可维护的 JavaScript 与 CSS 开发源码
scripts/                    未压缩资源构建脚本
includes/                   核心、后台、执行、条件逻辑和生成器
build/                      从源码生成的未压缩 JavaScript 与 CSS
assets/                     后台样式资源
admin/images/               后台图片资源
languages/                  翻译模板
```

## 原服务说明

在线代码库、文档和第三方服务地址仍指向原服务，以避免外部连接功能失效。

## 发布

推送任意 Git Tag 会触发 `.github/workflows/release.yml`，自动打包插件并创建同名 Release：

```bash
git tag v0.0.1
git push origin v0.0.1
```

Release 附件为 `hancode-<tag>.zip`，压缩包以 `hancode` 为根目录，可直接通过 WordPress 后台上传安装。

## 许可

本插件采用 [GPL v2 或更高版本](LICENSE)。
