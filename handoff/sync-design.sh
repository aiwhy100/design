#!/bin/bash
# 同步最新设计交接包：① 整包 → docs/  ② 可直接使用的成品 → 仓库对应位置
# 用法：在仓库根目录运行 bash scripts/sync-design.sh
set -e
NAME="design_handoff_aiwhy100_app"
DEST="docs/$NAME"
ZIP=$(ls -t ~/Downloads/${NAME}*.zip ~/Downloads/*交接包*.zip 2>/dev/null | head -1 || true)
if [ -z "$ZIP" ]; then echo "没找到交接包 zip（~/Downloads/${NAME}*.zip）"; exit 1; fi
echo "使用：$ZIP"
TMP=$(mktemp -d)
unzip -q -o "$ZIP" -d "$TMP"
SRC=$(find "$TMP" -maxdepth 3 -name README.md -exec dirname {} \; | head -1)
# 找不到 README.md 时 SRC 为空，rsync 会变成同步根目录 "/"，必须拦住
if [ -z "$SRC" ] || [ ! -f "$SRC/README.md" ]; then echo "zip 里没找到 README.md，未同步"; rm -rf "$TMP"; exit 1; fi
mkdir -p "$DEST"
rsync -a --delete "$SRC/" "$DEST/"
rm -rf "$TMP"
echo "已同步到 $DEST"

# 成品直接放到使用位置（不需要再实现）
if [ -d "$DEST/exports/appstore" ]; then
  mkdir -p ios/docs/appstore/screenshots
  rsync -a --delete "$DEST/exports/appstore/" ios/docs/appstore/screenshots/
  echo "App Store 截图 → ios/docs/appstore/screenshots/（上传：node scripts/asc-appstore-listing.mjs --screenshots）"
fi
if [ -d "$DEST/exports" ]; then
  mkdir -p marketing
  for d in social covers print; do [ -d "$DEST/exports/$d" ] && rsync -a --delete "$DEST/exports/$d/" "marketing/$d/"; done
  echo "宣传图 → marketing/"
fi
if [ -d "$DEST/brand" ]; then
  mkdir -p brand && rsync -a --delete "$DEST/brand/" brand/
  echo "Logo → brand/"
fi

git add -N "$DEST" ios/docs/appstore/screenshots marketing brand >/dev/null 2>&1 || true
git --no-pager diff --stat -- "$DEST" ios/docs/appstore/screenshots marketing brand
echo "---- 本次更新说明 ----"
sed -n '1,40p' "$DEST/CHANGELOG.md" 2>/dev/null || true
