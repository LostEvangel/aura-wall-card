import '../src/styles.css';
import { mountWallGrid } from '../src/index.js';

const items = [
  {
    id: 1,
    image: 'https://picsum.photos/seed/aura-wall-01/800/560',
    tags: ['海岸', '日落', '暖色'],
    likes: 4280,
    views: 91200,
    resolution: '3840×2160',
    size: '6.2 MB',
  },
  {
    id: 2,
    image: 'https://picsum.photos/seed/aura-wall-02/800/560',
    tags: ['山峦', '雾', '冷色'],
    likes: 3156,
    views: 54012,
    resolution: '2560×1440',
    size: '3.8 MB',
  },
  {
    id: 3,
    image: 'https://picsum.photos/seed/aura-wall-03/800/560',
    tags: ['城市', '夜景', '霓虹'],
    likes: 8921,
    views: 210445,
    resolution: '3840×2160',
    size: '8.1 MB',
  },
  {
    id: 4,
    image: 'https://picsum.photos/seed/aura-wall-04/800/560',
    tags: ['森林', '晨光', '绿意'],
    likes: 2674,
    views: 40110,
    resolution: '1920×1080',
    size: '2.4 MB',
  },
  {
    id: 5,
    image: 'https://picsum.photos/seed/aura-wall-05/800/560',
    tags: ['极光', '星空', '冷光'],
    likes: 12084,
    views: 388720,
    resolution: '3840×2160',
    size: '9.5 MB',
  },
  {
    id: 6,
    image: 'https://picsum.photos/seed/aura-wall-06/800/560',
    tags: ['抽象', '纹理', '几何'],
    likes: 1540,
    views: 22390,
    resolution: '2560×1440',
    size: '4.1 MB',
  },
  {
    id: 7,
    image: 'https://picsum.photos/seed/aura-wall-07/800/560',
    tags: ['沙漠', '沙丘', '金黄'],
    likes: 5098,
    views: 98760,
    resolution: '3840×2160',
    size: '7.0 MB',
  },
  {
    id: 8,
    image: 'https://picsum.photos/seed/aura-wall-08/800/560',
    tags: ['湖泊', '倒影', '静谧'],
    likes: 6733,
    views: 145880,
    resolution: '2560×1440',
    size: '5.3 MB',
  },
];

const params = new URLSearchParams(location.search);
const theme = params.get('theme') === 'light' ? 'light' : 'dark';

document.body.dataset.demoTheme = theme;
document.body.innerHTML = `
  <header class="demo-header">
    <strong>aura-wall-card</strong>
    <nav>
      <a href="?theme=dark">dark</a>
      <a href="?theme=light">light</a>
    </nav>
  </header>
  <div id="grid"></div>
`;

const style = document.createElement('style');
style.textContent = `
  html, body { margin: 0; min-height: 100%; }
  body[data-demo-theme="dark"] {
    background: linear-gradient(165deg, #0b0d12, #151a24 45%, #0e121a);
    color: #f2f4f8;
  }
  body[data-demo-theme="light"] {
    background: linear-gradient(165deg, #f6f7fb, #eef1f7);
    color: #1a1d24;
  }
  .demo-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2.6vw;
    font-family: "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  }
  .demo-header a {
    color: inherit;
    margin-left: 0.75rem;
    opacity: 0.8;
  }
  #grid { padding-bottom: 2rem; }
`;
document.head.appendChild(style);

mountWallGrid(document.querySelector('#grid'), { theme, items });
