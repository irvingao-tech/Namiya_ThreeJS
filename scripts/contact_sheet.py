"""把 8 张四季×时刻截图拼成对照总览图（仅用于文档展示，不替代原始截图）。"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "docs" / "screenshots"
SEASONS = [("spring", "春 · Spring"), ("summer", "夏 · Summer"), ("autumn", "秋 · Autumn"), ("winter", "冬 · Winter")]
TIMES = [("12-00", "12:00 正午"), ("22-00", "22:00 夜晚")]

tile_w, tile_h = 640, 360
gap = 18
pad = 28
header = 98
label_h = 38
W = pad * 2 + tile_w * 4 + gap * 3
H = header + pad + (tile_h + label_h) * 2 + gap + pad

canvas = Image.new("RGB", (W, H), "#10151d")
draw = ImageDraw.Draw(canvas)


def load_font(size, bold=False):
    candidates = [
        "C:/Windows/Fonts/msyhbd.ttc" if bold else "C:/Windows/Fonts/msyh.ttc",
        "C:/Windows/Fonts/simhei.ttf",
    ]
    for c in candidates:
        try:
            return ImageFont.truetype(c, size)
        except Exception:
            continue
    return ImageFont.load_default()


title_font = load_font(34, True)
sub_font = load_font(18)
label_font = load_font(20, True)
small_font = load_font(15)

draw.text((pad, 16), "《解忧杂货铺》四季 × 昼夜 · 默认透视机位运行截图（1920×1080，Three.js 实时渲染）", font=title_font, fill="#f2e6cf")
draw.text((pad, 62), "同一透视机位（右前 30° / 俯视 22° / FOV 36°，自动取景） · 圆形街区底座 · 仅隐藏界面 · 无参考图叠贴或后期合成", font=small_font, fill="#9fb0c2")

for row, (tkey, tlabel) in enumerate(TIMES):
    y = header + row * (tile_h + label_h + gap)
    for col, (skey, slabel) in enumerate(SEASONS):
        x = pad + col * (tile_w + gap)
        img = Image.open(SHOTS / f"{skey}-{tkey}.png").convert("RGB")
        img = img.resize((tile_w, tile_h), Image.LANCZOS)
        canvas.paste(img, (x, y))
        draw.rectangle([x, y, x + tile_w - 1, y + tile_h - 1], outline="#2a3442", width=2)
        draw.text((x + 2, y + tile_h + 8), f"{slabel}　{tlabel}", font=label_font, fill="#eadcc4")

canvas.save(SHOTS / "contact-sheet.png")
print("saved contact-sheet.png", canvas.size)

# 白盒总览图
wb_w, wb_h = 900, 506
wb = Image.new("RGB", (pad * 2 + wb_w * 2 + gap, 70 + wb_h + pad + 34), "#10151d")
d2 = ImageDraw.Draw(wb)
d2.text((pad, 20), "白盒结构检查 · 12° 窄视场透视的正视 / 右侧视（透视相机自身，非正交）", font=title_font, fill="#f2e6cf")
for i, (name, label) in enumerate([("front", "正视 Front — 屋脊居中、左右檐口等高、山墙对称"), ("right", "右侧视 Right — 屋脊与檐口水平平行")]):
    x = pad + i * (wb_w + gap)
    img = Image.open(SHOTS / f"whitebox-{name}.png").convert("RGB").resize((wb_w, wb_h), Image.LANCZOS)
    wb.paste(img, (x, 70))
    d2.rectangle([x, 70, x + wb_w - 1, 70 + wb_h - 1], outline="#2a3442", width=2)
    d2.text((x + 2, 70 + wb_h + 7), label, font=sub_font, fill="#eadcc4")
wb.save(SHOTS / "whitebox-sheet.png")
print("saved whitebox-sheet.png", wb.size)
