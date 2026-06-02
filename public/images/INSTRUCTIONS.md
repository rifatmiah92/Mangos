# SovereignMango Image Asset Guide

To display real high-quality images instead of the styled vector fallbacks, please drop your JPEG format (`.jpg`) images inside this folder (`/public/images/`). They will automatically load and replace the default illustrations!

---

## 📦 Mango Bundle Image Mapping

Here are the specific filenames that you should use for each package in your catalog:

| File Name | Associated Bundle Pack | Dimensions Recommended | Role / Status |
| :--- | :--- | :--- | :--- |
| **`10-kg-mango.jpg`** | Premium Himsagar Mango Standard Pack - 10 KG | `3 : 4` Ratio (e.g. 600x800 px) | Base Variant |
| **`12-kg-mango.jpg`** | Elite Amrapali Mango Family Pack - 12 KG | `3 : 4` Ratio (e.g. 600x800 px) | **★ Most Popular Pack / Best Seller** |
| **`20-kg-mango.jpg`** | Luxury Langra Mango Feast Pack - 20 KG | `3 : 4` Ratio (e.g. 600x800 px) | Feast Variant |
| **`24-kg-mango.jpg`** | Premium Fazli & Amrapali Mixed Mega Box - 24 KG | `3 : 4` Ratio (e.g. 600x800 px) | Mixed Mega variant |

---

## 🌟 Most Popular Pack Instructions

The **"Most Popular Pack"** corresponds to the **Elite Amrapali Mango Family Pack (12 KG)** (ID: `12-kg-mango`).
- **Filename to upload**: `12-kg-mango.jpg`
- **Location**: `/public/images/12-kg-mango.jpg`
- **Fallback Behavior**: If no file is detected, the app automatically scales down to a gorgeous golden-gradient typography box with a striking "★ Most Popular Pack" spotlight badge embedded directly in the design!

---

## 📐 Styling Guidelines
1. **Aspect Ratio**: We're using a vertical layout of `3:4` for all cards. Please crop your images to a `3:4` aspect ratio (for example, `600px width` by `800px height`) to guarantee pixel-perfect alignment.
2. **Quality**: Keep under `250kb` per image for hyper-fast loading on mobile and low network environments.
