# fix-agent-pkg

GK-Agent 的**官方补丁插件**仓库。

- 插件名称：`GK-Agent-官方补丁包`
- 插件 ID：`gk.official-patch`
- 现行适配：Agent **5.87**
- 许可证：**AGPL-3.0**

## 5.87 / 1.0.0

安装包：[`plugins/5.87/GK-Agent-official-patch-5.87-1.0.0.tar.gz`](plugins/5.87/GK-Agent-official-patch-5.87-1.0.0.tar.gz)

本版说明：

1. 已排除会话只显示排除项，超过十个折叠，可搜索追加。
2. 真人模式多会话上下文减负（半真人不走共享会话扫表）。
3. 更新下载改为 Chromium 多线程 Range，通知栏进度，先保存再安装，下次可直接安装已保存包。

**重要：** 上述改动触及宿主原生界面与下载服务，**无法仅靠现有 5.87 插件 API 热补**。请配合配套测试 APK（或后续正式版）安装验证。本插件提供说明页，并作为 5.87 后续可热补小补丁的在线通道。

历史版本补丁见 [`history/`](history/)。

## 许可

本仓库以 GNU Affero General Public License v3.0（AGPL-3.0）发布，详见 [LICENSE](LICENSE)。
