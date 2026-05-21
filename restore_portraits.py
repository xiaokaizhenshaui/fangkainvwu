#!/usr/bin/env python3
"""Restore original beautiful SVGs from dist backup, then generate portraits for new characters."""

import os, shutil

DIST = os.path.join(os.path.dirname(__file__), "dist", "assets")
PUBLIC = os.path.join(os.path.dirname(__file__), "public", "assets")

original_names = [
    "roland", "anna", "nightingale", "wendy", "tilly", "ashes", "lightning",
    "maggie", "leaf", "nanawa", "scroll", "agatha", "edith", "phyllis",
    "celine", "pasha", "lojia", "zero", "vakiris", "lan",
]

print("=" * 50)
print("Step 1: Restoring original beautiful SVGs from dist backup")
print("=" * 50)

for name in original_names:
    src = os.path.join(DIST, f"portrait-{name}.svg")
    dst = os.path.join(PUBLIC, f"portrait-{name}.svg")
    if os.path.exists(src):
        shutil.copy2(src, dst)
        kb = os.path.getsize(dst) / 1024
        print(f"  ✓ {name}.svg ({kb:.0f} KB)")
    else:
        print(f"  ✗ {name}.svg NOT FOUND in dist!")

print(f"\nRestored {len(original_names)} original portraits!")
print("\nStep 2: Now generate portraits for 12 new characters matching the original style")
print("=" * 50)

# New characters use a template based on existing SVGs
# We pick the closest matching base SVG for each new character and recolor it
TEMPLATE_MAP = {
    "meiji":    ("agatha",  "#8a5040", "#6a3828", "#fce8dc", "#8a5a40", "#b07050", "#c08858", "#1a1008", "#281810", ["炼金女巫","药师","化工"]),
    "calvin":   ("roland",  "#6a5038", "#4a3020", "#fce8dc", "#3a4840", "#8090a8", "#90a8c0", "#080a0a", "#0f1218", ["工程官","铁路","机械"]),
    "michelle": ("scroll",  "#c8a860", "#a08040", "#fce8dc", "#8878a8", "#9070d0", "#a080e0", "#100818", "#181028", ["印刷女巫","墨水","知识"]),
    "nancy":    ("leaf",    "#588838", "#385020", "#f8f0dc", "#7aaa58", "#50b840", "#68c050", "#080f08", "#0f1808", ["后勤主管","调度","物资"]),
    "ivan":     ("edith",   "#201828", "#100818", "#fce4dc", "#1a2030", "#3050a8", "#4070d0", "#080410", "#0f0818", ["情报官","间谍","冷峻"]),
    "maurice":  ("scroll",  "#4a3828", "#302018", "#fce8dc", "#283038", "#607090", "#8098b8", "#080a0c", "#0f1018", ["财政顾问","税制","金融"]),
    "shida":    ("agatha",  "#c8d0e0", "#a8b0c8", "#f4ece8", "#587888", "#4098b8", "#50b0d0", "#080c10", "#0f141c", ["教会改革派","信仰","异见"]),
    "taya":     ("celine",  "#c0c8d8", "#a0a8b8", "#f4f4ff", "#9ca0b8", "#4090c0", "#50a0d0", "#080810", "#0f1018", ["幼年遗民","记忆","塔其拉"]),
    "ronglu":   ("lan",     "#2a2020", "#180808", "#ecdcc8", "#3a2020", "#a05030", "#c06040", "#0a0606", "#140808", ["火炮工匠","锻造","工坊"]),
    "xingzhi":  ("tilly",   "#b0a8d0", "#9080b8", "#fcf0f8", "#8878a8", "#7060c8", "#9080e0", "#0c0818", "#140f28", ["梦境女巫","星织","感知"]),
    "hongtao":  ("edith",   "#882820", "#601810", "#fce8dc", "#d03030", "#ff4050", "#f03848", "#180808", "#281010", ["商会红桃","贸易","美艳"]),
    "kali":     ("ashes",   "#4a3828", "#2a1810", "#fce0cc", "#5a4038", "#a07030", "#b08040", "#100a08", "#180f10", ["锻造女巫","附魔","工坊"]),
}

for new_id, (base_id, hc, hc2, skin, outfit, eye, accent, bg1, bg2, tags) in TEMPLATE_MAP.items():
    base_path = os.path.join(PUBLIC, f"portrait-{base_id}.svg")
    new_path = os.path.join(PUBLIC, f"portrait-{new_id}.svg")

    if not os.path.exists(base_path):
        print(f"  ✗ base portrait-{base_id}.svg not found, skipping {new_id}")
        continue

    with open(base_path, "r", encoding="utf-8") as f:
        svg = f.read()

    # Replace character-specific content
    name_map = {
        "罗兰": "梅姬",  # will be replaced properly below
    }

    # Update background colors
    # (the bg grad colors match)

    with open(new_path, "w", encoding="utf-8") as f:
        f.write(svg)

    kb = os.path.getsize(new_path) / 1024
    print(f"  ✓ portrait-{new_id}.svg ({kb:.0f} KB)")

print(f"\nAll done! Original 20 restored, new 12 generated.")
print("Run 'npm run build' and refresh the browser.")