# thermal-label-toolkit

Zero-dependency Node.js CLI utilities and fictional sample payloads for debugging **4×6 thermal shipping labels**, **Zebra ZPL II** streams, and **Amazon FBA FNSKU (Code 128B)** barcodes locally — zero external API calls, zero customer data uploaded.

Want a visual browser UI instead of CLI? Use the free, 100% browser-local tools at **[PackCrop](https://packcrop.com/)**:

- **Zero-Upload ZPL Viewer & ZPL → 4×6 PDF:** [packcrop.com/zpl-viewer](https://packcrop.com/zpl-viewer/)
- **Bulk Barcode & FNSKU CSV Generator (Thermal + Avery 5160):** [packcrop.com/barcode-generator](https://packcrop.com/barcode-generator/)
- **4×6 Thermal Shipping Label Cropper (47 Presets — Amazon FBA, eBay, Etsy, Flipkart, Meesho, Temu, Shopee):** [packcrop.com/crop](https://packcrop.com/crop/)
- **3D Box Dieline Generator (1:1 SVG, PDF & AutoCAD DXF):** [packcrop.com/box-dieline](https://packcrop.com/box-dieline/)
- **中文跨境卖家专版（Temu / SHEIN / 亚马逊 FBA / 虾皮 断网离线工具）：** [packcrop.com/zh](https://packcrop.com/zh/)

> **Need custom Zebra ZPL II templates, offline ZPL-to-PDF scripts, or warehouse SKU label automation?** Book hands-on engineering via Fiverr escrow (starting at `$15`): **[Fiverr — Zebra ZPL & 4×6 Shipping Automation](https://www.fiverr.com/s/50Aw3Y7)**.

## Engineering Write-Ups

- [Why `setCropBox` Breaks 4×6 Thermal Shipping Labels (and How We Built a Zero-Upload SKU Batch Sorter in TypeScript)](https://dev.to/sikuaiwuboy/why-setcropbox-breaks-4x6-thermal-shipping-labels-and-how-we-built-a-zero-upload-sku-batch-sorter-4ne6)
- [Decoding ZPL II `^GFA` Bitmaps and Exporting AutoCAD R12 DXF Packaging Dielines — 100% in the Browser](https://packcrop.hashnode.dev/decoding-zpl-ii-gfa-bitmaps-and-exporting-autocad-r12-dxf-packaging-dielines-100-in-the-browser)

---

## Included Files

- `samples/ups-4x6-sample.zpl` — Fictional 203 DPI UPS Ground 4×6 ZPL II label
- `samples/fba-box-4x6-sample.zpl` — Fictional 203 DPI Amazon FBA outer carton ZPL label
- `samples/fnsku-2x1-sample.zpl` — Fictional 2.25×1.25″ FNSKU thermal sticker ZPL label
- `samples/batch-skus.csv` — Sample SKU/FNSKU CSV input (`Code,Title,Note,Qty`)
- `scripts/parse-zpl-summary.mjs` — Zero-dependency ZPL inspector printing label count, dot dimensions, inches @ 203/300 DPI, barcodes, and command summary as JSON
- `scripts/generate-code128-svg.mjs` — Zero-dependency ISO/IEC 15417 Code 128B SVG generator CLI

---

## Quick Usage (Node.js ≥ 18)

### 1. Inspect a `.zpl` file without uploading it
```bash
node scripts/parse-zpl-summary.mjs samples/ups-4x6-sample.zpl --dpi 203
```

### 2. Generate a crisp vector Code 128B SVG barcode
```bash
node scripts/generate-code128-svg.mjs X001PC94DEMO out-fnsku.svg
```

---

## Common Thermal Label Dot Dimensions

| Physical Size | 203 DPI (8 dpmm) | 300 DPI (12 dpmm) |
| :--- | :---: | :---: |
| `4 × 6 in` (UPS / FedEx / USPS / FBA Box) | `812 × 1218` dots | `1200 × 1800` dots |
| `4 × 8 in` (Doc-Tab Shipping Label) | `812 × 1624` dots | `1200 × 2400` dots |
| `4 × 2 in` (Warehouse Bin / Rack Tag) | `812 × 406` dots | `1200 × 600` dots |
| `2.25 × 1.25 in` (Amazon FNSKU Sticker) | `457 × 254` dots | `675 × 375` dots |

For full operational guides (ZPL II, FNSKU vs UPC, 2026 Dim-Weight divisors, and CAD dielines), visit [packcrop.com/guides](https://packcrop.com/guides/).

## License

MIT — © 2026 PackCrop Contributors. All sample addresses and tracking numbers are fictional test fixtures.
