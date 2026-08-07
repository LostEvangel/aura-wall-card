# aura-wall-card

框架无关的壁纸卡片：VanillaTilt 悬停倾斜 + 信息层滑入。只提供卡片，不绑整页布局。

## 安装

```bash
# 发布到 npm 之后
npm i aura-wall-card

# 或直接从 GitHub 安装
npm i git+https://github.com/LostEvangel/aura-wall-card.git
```

## 用法

### 单卡片

```js
import { mountWallCard } from 'aura-wall-card';
import 'aura-wall-card/styles.css';

mountWallCard(document.querySelector('#slot'), {
  theme: 'light', // 或 'dark'
  image: 'https://example.com/cover.jpg',
  tags: ['海岸', '日落'],
  likes: 4280,
  views: 91200,
  resolution: '3840×2160',
  size: '6.2 MB',
  href: '/detail/1',
});
```

### 网格（可选）

```js
import { mountWallGrid } from 'aura-wall-card';
import 'aura-wall-card/styles.css';

mountWallGrid(document.querySelector('#grid'), {
  theme: 'dark',
  items: [
    { id: 1, image: '...', tags: ['风景'], likes: 100, views: 200 },
  ],
});
```

## 主题

| 值 | 说明 |
|---|---|
| `dark` | 深色卡片（默认） |
| `light` | 浅色卡片，适合白底页面 |

也可自行覆盖 CSS 变量（前缀 `--awc-`）。

## 本地演示

```bash
npm install
npm run dev
```

- 深色：http://localhost:5174/
- 浅色：http://localhost:5174/?theme=light

## API

- `mountWallCard(container, options)`
- `mountWallGrid(container, { theme, items, onCtaClick })`
- `tiltOptions` — 当前 VanillaTilt 参数（只读副本）

## License

MIT
