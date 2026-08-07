# aura-wall-card 设计说明

日期：2026-08-07  
状态：已确认并实现

## 目标

提供框架无关的壁纸卡片依赖：单卡片挂载 + VanillaTilt 悬停 + 信息层，支持 dark/light 主题，不包含整页导航/背景。

## API

- `mountWallCard(container, options)`
- `mountWallGrid(container, { theme, items })`
- 样式入口：`aura-wall-card/styles.css`

## 非目标

- 不做 React/Vue 专用组件（后续可加薄适配层）
- 不复制第三方站点品牌与版权图片