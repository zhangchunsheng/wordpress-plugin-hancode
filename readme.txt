=== 彭城汉码 (Hancode) ===
Contributors: zhangchunsheng
Tags: code, css, php, header, snippets
Requires at least: 5.0
Tested up to: 7.2
Requires PHP: 7.0
Stable tag: 0.0.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

彭城汉码是一款 WordPress 代码管理插件，支持页眉页脚脚本、代码片段、条件逻辑、自动插入、代码生成器以及导入导出。

== Description ==

彭城汉码（Hancode）基于 Hancode 0.0.1 / Pengcheng 开发，无需直接修改主题的 functions.php 文件，即可在 WordPress 后台管理和执行自定义代码。

插件内部统一使用 Hancode 命名体系，包括核心类、常量、函数、hooks、选项、元数据、文章类型、短代码和后台资源标识。

= 主要功能 =

* 全站页眉、正文开始位置和页脚脚本管理。
* PHP、HTML、JavaScript、CSS、文本及通用代码片段。
* 带语法高亮的代码编辑器和 PHP 错误防护。
* 代码片段启用、停用、优先级和分类标签管理。
* 全站、前台、后台、文章、页面、段落及归档页等自动插入位置。
* 按页面类型、用户和 URL 等条件控制代码执行。
* 使用短代码手动输出代码片段。
* 代码片段库和多种 WordPress 代码生成器。
* 导入、导出及其他代码片段插件的数据迁移工具。
* CSS 实时预览和管理员工具栏信息。
* 安全模式、错误日志及卸载数据清理选项。

= 命名规范 =

* 主类和核心类：`Hancode`、`Hancode_*`。
* 常量：`HANCODE_*`。
* 函数、hooks、选项和元数据：`hancode_*`。
* 文章类型：`hancode`、`hancode-blocks`。
* Taxonomy：`hancode_type`、`hancode_location`、`hancode_tags`。
* 通用短代码：`[hancode]`。
* PHP 文件和后台 CSS、JavaScript 资源使用 `hancode` 前缀。

== Installation ==

= 手动安装 =

1. 将插件目录以 `hancode` 为名放入 `/wp-content/plugins/`。
2. 在 WordPress 后台进入“插件”页面。
3. 启用“彭城汉码”。
4. 通过后台左侧“彭城汉码”菜单管理代码片段和全站脚本。

= ZIP 安装 =

1. 下载 Release 中的 `hancode-<tag>.zip`。
2. 在 WordPress 后台进入“插件 → 安装插件 → 上传插件”。
3. 上传 ZIP 文件并完成安装。
4. 启用“彭城汉码”。

== Frequently Asked Questions ==

= 支持哪些代码类型？ =

支持 PHP、HTML、JavaScript、CSS、文本和通用代码片段，并可配置执行位置、优先级和条件逻辑。

= 通用短代码是什么？ =

使用 `[hancode]`，并通过代码片段提供的短代码参数输出指定内容。

= 如何迁移已有代码片段？ =

先在原代码管理插件中导出代码片段 JSON，再通过彭城汉码的“工具 → 导入”功能导入。迁移后请检查代码类型、启用状态、插入位置、条件逻辑、全站脚本和短代码。

= 删除插件会删除代码片段吗？ =

默认保留。只有启用“卸载时删除全部数据”选项后，删除插件才会清理 Hancode 相关数据。该操作不可恢复，请提前备份。

= 如何发布插件安装包？ =

推送 Git Tag 会触发 GitHub Actions，自动创建同名 Release，并上传 `hancode-<tag>.zip` 安装包。

== Changelog ==

= 0.0.1 =

* 发布彭城汉码初始版本。
* 支持多类型代码片段和全站页眉页脚脚本。
* 支持自动插入、条件逻辑、执行优先级和短代码。
* 支持代码生成器、代码片段库及导入导出。
* 统一使用 Hancode 类名、常量、函数和数据前缀。
* 增加安全模式、错误处理、权限管理和卸载清理功能。
* 更新 Hancode 品牌图片和后台资源。
* 增加 Tag 触发的 ZIP 打包及 GitHub Release 工作流。

== Upgrade Notice ==

= 0.0.1 =

初始版本。安装后请检查已启用代码片段的输出及执行条件。

== License ==

彭城汉码采用 GNU General Public License v2 或更高版本发布。
