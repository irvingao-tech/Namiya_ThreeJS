/**
 * 本地加载随项目分发的 Noto Sans JP（OFL 1.1）。
 * 招牌、冰柜、公告板等所有日文 CanvasTexture 都只在字体加载并校验后绘制，
 * 避免出现「先画后字体才到」导致的缺字/回退字体。
 */
export const JP_FONT_FAMILY = 'NamiyaJP';
export const JP_FONT_STACK = `"${JP_FONT_FAMILY}", "Noto Sans JP", "Yu Gothic", "Hiragino Kaku Gothic ProN", sans-serif`;
export const JP_FONT_WEIGHT = 900;

export interface FontStatus {
  loaded: boolean;
  black: boolean;
  bold: boolean;
  signSample: string;
  error?: string;
}

const SIGN_SAMPLE = 'ナミヤ雑貨店 浪 日用品 贈答品 文房具 荒物';

async function loadFace(family: string, fileName: string, weight: string): Promise<boolean> {
  try {
    const url = new URL(`${import.meta.env.BASE_URL}fonts/${fileName}`, document.baseURI).href;
    const face = new FontFace(family, `url(${url})`, { weight, style: 'normal', display: 'block' });
    document.fonts.add(face);
    await face.load();
    return true;
  } catch (err) {
    console.error(`字体加载失败：${fileName}`, err);
    return false;
  }
}

export async function loadJapaneseFonts(): Promise<FontStatus> {
  const [black, bold] = await Promise.all([
    loadFace(JP_FONT_FAMILY, 'NotoSansJP-Black.woff2', '900'),
    loadFace('NamiyaJPBold', 'NotoSansJP-Bold.woff2', '700'),
  ]);
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      /* 忽略：以字体检查结果为准 */
    }
  }
  const checkBlack = black && typeof document !== 'undefined' && document.fonts.check(`900 64px "${JP_FONT_FAMILY}"`, SIGN_SAMPLE);
  const checkBold = bold && typeof document !== 'undefined' && document.fonts.check(`700 48px "NamiyaJPBold"`, 'アイスクリーム');
  if (!checkBlack) console.error('日文字体校验失败：招牌字体可能回退到系统字体');
  return {
    loaded: checkBlack,
    black: checkBlack,
    bold: checkBold,
    signSample: SIGN_SAMPLE,
    error: checkBlack ? undefined : 'Noto Sans JP Black 未通过 document.fonts.check 校验',
  };
}

export const JP_900 = `900 %SIZE%px ${JP_FONT_STACK}`;
export const JP_700 = `700 %SIZE%px "NamiyaJPBold", "Noto Sans JP", "Yu Gothic", sans-serif`;

export function jpFont(weight: 700 | 900, size: number): string {
  return weight === 900 ? `900 ${size}px ${JP_FONT_STACK}` : `700 ${size}px "NamiyaJPBold", ${JP_FONT_STACK}`;
}
