# 第三方组件与资源授权说明

本项目运行时只依赖随源码/构建产物分发的本地资源，不加载 CDN、外部字体或在线图片。

## 运行时依赖

| 组件 | 锁定版本 | 用途 | 许可证 | 许可全文 |
| --- | --- | --- | --- | --- |
| [three.js](https://threejs.org/) | 0.188.0 | WebGL 渲染、OrbitControls、RoomEnvironment、几何合批工具 | MIT | [three-LICENSE.txt](licenses/three-LICENSE.txt) |
| Noto Sans JP（通过 `@fontsource/noto-sans-jp` 6.0.0 获取并提取日文子集） | 字体子集来自 6.0.0 | 招牌「ナミヤ雑貨店」、公告板、冰柜等日文 CanvasTexture 字体 | SIL Open Font License 1.1 | [OFL-NotoSansJP.txt](../public/fonts/OFL-NotoSansJP.txt)、[fontsource-noto-sans-jp-LICENSE.txt](licenses/fontsource-noto-sans-jp-LICENSE.txt) |

随项目直接分发的字体文件：

- `public/fonts/NotoSansJP-Black.woff2`（字重 900，用于招牌主文字与装饰字）
- `public/fonts/NotoSansJP-Bold.woff2`（字重 700，用于公告板/小字）
- `public/fonts/OFL-NotoSansJP.txt`（SIL OFL 1.1 全文）

Noto Sans JP 的版权归原作者所有；SIL OFL 1.1 允许随软件嵌入、再分发与商用，要求保留版权与许可声明，且不得单独出售字体文件本身。本项目的 CanvasTexture 绘制逻辑在字体加载并校验后才生成招牌。

## 开发与验收依赖（不进入运行时构建）

| 组件 | 锁定版本 | 用途 | 许可证 | 许可全文 |
| --- | --- | --- | --- | --- |
| [Vite](https://vite.dev/) | 7.3.8 | 开发服务器与生产构建 | MIT | [vite-LICENSE.md](licenses/vite-LICENSE.md) |
| [TypeScript](https://www.typescriptlang.org/) | 5.9.3 | 类型检查 | Apache-2.0 | [typescript-LICENSE.txt](licenses/typescript-LICENSE.txt) |
| [playwright-core](https://playwright.dev/) | 1.66.1 | 浏览器自动化验收与截图（使用本机 Chrome/Edge，不下载额外浏览器） | Apache-2.0 | [playwright-core-LICENSE.txt](licenses/playwright-core-LICENSE.txt) |
| [@types/three](https://www.npmjs.com/package/@types/three) | 0.188.0 | three.js 类型声明 | MIT | [types-three-LICENSE.txt](licenses/types-three-LICENSE.txt) |

完整依赖树与锁定版本见根目录 [package-lock.json](../package-lock.json)。

## 本项目原创/程序化内容

- **程序化几何与材质**：建筑、屋顶、招牌、雨篷、室内货架/柜台/糖果罐/牛奶瓶/玩具、招财猫、邮筒、冰柜、长凳、木栅栏、电线杆、路灯、电视天线、树与灌木、雨雪花瓣粒子等全部由 TypeScript/Three.js 代码生成，没有使用第三方模型或贴图文件。
- **程序化 Canvas 纹理**：木板、抹灰、马赛克砖、金属屋面、沥青、混凝土、土壤、竹帘、窗帘、磨砂玻璃、公告板、招牌、橱窗海报、冰柜正面/顶盖、邮筒标牌、电表等，均由 `src/world/textures.ts`、`src/world/signTextures.ts` 在浏览器中实时绘制。
- **交付截图**：`docs/screenshots/*.png` 全部由 `scripts/capture.cjs` 驱动真实运行的页面截取；没有用参考图合成、拼贴或替换运行画面。
- **参考图**：工作区根目录的 9 张参考图由需求方提供，仅用于人工比对造型、配色与氛围；应用运行时不加载、不显示这些图片，构建产物中也不包含它们。

## 验收工具

- `scripts/capture.cjs` 与 `scripts/verify.cjs` 使用 `playwright-core` 驱动本机已安装的 Google Chrome / Microsoft Edge，无额外浏览器下载步骤。
- `scripts/contact_sheet.py` 仅用于本地文档拼接，依赖 Python 与 Pillow；它不是项目运行依赖，也不会随构建产物分发。
