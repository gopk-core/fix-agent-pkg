async function main(input, gk) {
  const notes = "适配 Agent 5.87（versionCode 170）。\n\n本批宿主修复：\n· 已排除会话只显示排除项，超过十个折叠，可搜索追加\n· 真人模式多会话上下文减负（半真人不走共享会话扫表）\n· 更新改为 Chromium 多线程 Range 下载，通知栏进度，先保存再安装，下次可直接安装已保存包\n\n这些改动触及原生界面与下载服务，现有 5.87 插件 API 无法热补；请安装配套测试 APK，或等待后续正式版。本插件作为 5.87 官方小补丁在线通道，后续可热补项会继续打在这里。";

  const publish = async () => gk.app.publish({
    priority: 50,
    navigation: [{ id: "official-patch", label: "官方补丁", route: "page.patch", location: "console" }],
    pages: {
      "page.patch": {
        type: "scroll",
        style: { padding: 16, gap: 12 },
        children: [
          { type: "text", text: "GK-Agent-官方补丁包", style: { fontSize: 22, bold: true } },
          { type: "text", text: "版本 1.0.0 · 适配 5.87", style: { fontSize: 13 } },
          { type: "card", children: [
            { type: "text", text: "本批说明", style: { bold: true, fontSize: 16 } },
            { type: "text", text: notes, style: { fontSize: 14 } }
          ]},
          { type: "card", children: [
            { type: "text", text: "安装与验证", style: { bold: true, fontSize: 16 } },
            { type: "text", text: "1. 安装配套测试 APK（覆盖安装，数据保留）。\n2. 打开角色生活：已排除列表应只含排除项，超过十个可折叠。\n3. 检查更新：下载时通知栏有进度；完成后先保存再安装；拒绝后再次检查可直接安装。\n4. 启用本插件可在控制台「官方补丁」查看说明，并接收后续可热补项。", style: { fontSize: 14 } }
          ]},
          { type: "card", children: [
            { type: "text", text: "历史", style: { bold: true, fontSize: 16 } },
            { type: "text", text: "当前仅有适配 5.87 的 1.0.0。针对更新 Agent 版本的补丁包将放在仓库 history/。", style: { fontSize: 14 } }
          ]}
        ]
      }
    }
  });

  await publish();
  await gk.fs.write("patch-meta.json", JSON.stringify({
    id: "gk.official-patch",
    version: "1.0.0",
    agent: "5.87",
    hotpatchable: false,
    companionApkRequired: true,
    at: Date.now()
  }));
  return { ok: true, agent: "5.87", hotpatchable: false };
}
