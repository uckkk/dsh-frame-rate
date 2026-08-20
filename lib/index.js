import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "帧率选择";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "frame_rate",
    description: "帧率选择：按参数精确计算，返回详细结果。",
    parameters: {"scene":{"type":"string","description":"场景：电影感/日常vlog/运动游戏/慢动作/直播，默认日常vlog"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const scene = a.scene || "日常vlog";
  const t = { "电影感": 24, "日常vlog/采访": 30, "运动/游戏": 60, "慢动作": 120, "直播": 30 }[scene] || 30;
  return { output: { scene, recommended_fps: t, note: "帧率选择：24fps电影感、30fps通用、60fps运动游戏丝滑、120fps+慢动作。高帧率文件更大。" } };
})(args),
  }));
}

export { apply, inject, name };
