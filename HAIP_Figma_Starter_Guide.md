# HAIP Figma Canvas Organization & Token Guide

## 📁 Recommended Canvas Pages Structure
1. `01 | Design Tokens & Style Guide` (Colors, Typography, Button States)
2. `02 | Lo-Fi Wireframes (Lab 2)` (Greyscale layout containers, PACT flows)
3. `03 | Interactive Prototype & Variants (Lab 3)` (Auto Layout, Component States)
4. `04 | v0 Scaffolding Exports` (Clean frames ready for AI code translation)

---

## 📐 Figma Auto Layout to Tailwind Mapping
| Figma Property | Keyboard Shortcut | Tailwind CSS Equivalent |
| :--- | :--- | :--- |
| **Auto Layout (Vertical)** | `Shift + A` (Direction: Vertical) | `flex flex-col` |
| **Auto Layout (Horizontal)** | `Shift + A` (Direction: Horizontal) | `flex flex-row` |
| **Gap between items** | Gap input field | `gap-4` (16px), `gap-6` (24px) |
| **Padding** | Padding input field | `p-4` (16px), `p-6` (24px) |
| **Fill Container** | Resizing: Fill | `w-full` or `flex-1` |
| **Hug Contents** | Resizing: Hug | `w-auto` / `h-auto` |
