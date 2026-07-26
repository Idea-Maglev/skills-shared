# Figma to ASCII

将 Figma 设计稿、截图或纯文本需求意图转换为 ASCII 布局图，帮助 AI coding workflow 获得可复用的结构化布局输入。

## 解决什么问题

当视觉设计和实现之间缺少一个稳定的中间表示时，AI 往往只能看到静态截图或零散需求描述。这个 skill 把页面布局、模块层级和关键交互状态转换为 ASCII 图，给实现阶段一个更稳定的输入层。

## 快速开始

将 `SKILL.md`、`metadata.yaml` 与 `references/` 放入你的项目 `.agents/skills/figma-to-ascii/` 目录即可使用。

常见触发方式：

- “帮我把这个 Figma 页面整理成 ASCII 布局图”
- “我只有截图，先把它翻成 ASCII 结构”
- “我没有设计稿，按需求描述生成一个 ASCII 页面草图”

## 文件结构

```text
figma-to-ascii/
├── SKILL.md
├── metadata.yaml
├── README.md
└── references/
    ├── workflow.md
    ├── step-01-route-input.md
    ├── step-02-generate-ascii.md
    ├── step-03-cross-check.md
    └── step-04-output-spec.md
```

## License

MIT
