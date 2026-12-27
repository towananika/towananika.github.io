"""絵を軽い WebP にする。標準入力の JSON [{"src","out","w"}] を順に変える。w は幅の上限。build.mjs から呼ぶ。"""
import json, sys
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from PIL import Image, ImageCms, ImageOps

def one(j):
    im = Image.open(j["src"]); icc = im.info.get("icc_profile"); im = ImageOps.exif_transpose(im)
    alpha = im.mode in ("RGBA", "LA", "PA") or "transparency" in im.info
    im = im.convert("RGBA" if alpha else "RGB")
    if icc and not alpha:
        try: im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(BytesIO(icc)), ImageCms.createProfile("sRGB"))
        except ImageCms.PyCMSError: pass
    if im.width > j["w"]: im = im.resize((j["w"], round(im.height * j["w"] / im.width)), Image.LANCZOS)
    im.save(j["out"], "WEBP", quality=84, method=6)

with ThreadPoolExecutor(4) as ex: list(ex.map(one, json.load(sys.stdin)))
