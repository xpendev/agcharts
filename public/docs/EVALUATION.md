# AG Charts 評価ドキュメント（折れ線グラフ）

対象パッケージ:

| パッケージ | 役割 |
|---|---|
| `ag-charts-community` | コア描画（MIT）。折れ線の基本表現 |
| `ag-charts-enterprise` | 商用。高度な操作・誤差表示など |
| `ag-charts-react` | React ラッパー（`AgCharts`） |

評価バージョン: **v12.3.1**  
シリーズ: **`type: 'line'` 中心**

公式: [Line Series](https://www.ag-grid.com/charts/javascript/line-series/) / [Key Features](https://www.ag-grid.com/charts/react/key-features/) / [Community vs Enterprise](https://www.ag-grid.com/charts/react/community-vs-enterprise/)

**初めての方向け:** [`GUIDE_FOR_BEGINNERS.md`](./GUIDE_FOR_BEGINNERS.md)  
**できること一覧表:** [`LINE_CAPABILITIES.md`](./LINE_CAPABILITIES.md)

---

## 1. 本サンプルについて

折れ線（一本）から始め、次の順で確認します。

1. **固有**（#1〜#8）折れ線シリーズ専用
2. **共通**（#9〜#18）軸・操作など、折れ線以外でも使える機能

親は `src/App.tsx`（タブ・PNG / クリップボード）。  
各デモは `src/charts/*.N.tsx`（意味上の #N。ファイル名に `#` は使えないため `.N` 形式）。

---

## 2. デモ一覧

| # | タブ | 区分 | Tier | ファイル |
|---|---|---|---|---|
| 1 | 折れ線（一本） | 固有 | Community | `SingleLine.1.tsx` |
| 2 | マーカー | 固有 | Community | `WithMarkers.2.tsx` |
| 3 | 線種 | 固有 | Community | `WithStroke.3.tsx` |
| 4 | 補間 | 固有 | Community | `WithInterpolation.4.tsx` |
| 5 | ラベル | 固有 | Community | `WithLabels.5.tsx` |
| 6 | 欠損値 | 固有 | Community | `WithMissingData.6.tsx` |
| 7 | 誤差範囲 | 固有 | Enterprise | `WithErrorBars.7.tsx` |
| 8 | 折れ線（複数・6系列） | 固有 | Community | `MultiLine.8.tsx` |
| 9 | 閾値ライン | 共通 | Community | `WithThreshold.9.tsx` |
| 10 | 副軸 | 共通 | Community | `WithDualAxis.10.tsx` |
| 11 | 時系列軸 | 共通 | Community | `WithTimeAxis.11.tsx` |
| 12 | 数値X軸 | 共通 | Community | `WithNumberX.12.tsx` |
| 13 | ツールチップ | 共通 | Community | `WithTooltip.13.tsx` |
| 14 | テーマ | 共通 | Community | `WithTheme.14.tsx` |
| 15 | Zoom | 共通 | Enterprise | `WithZoomNavCrosshair.15.tsx` |
| 16 | コンテキストメニュー | 共通 | Enterprise | `WithContextMenu.16.tsx` |
| 17 | アノテーション | 共通 | Enterprise | `WithAnnotations.17.tsx` |
| 18 | 同期 | 共通 | Enterprise | `WithSync.18.tsx` |

データ: `src/data.ts`  
レジストリ: `src/charts/registry.ts`

---

## 3. 起動

```bash
npm install
npm run dev
```

---

## 4. 参考リンク

- [Line Series](https://www.ag-grid.com/charts/javascript/line-series/)
- [Key Features](https://www.ag-grid.com/charts/react/key-features/)
- [Zoom](https://www.ag-grid.com/charts/javascript/zoom/)
- [Navigator](https://www.ag-grid.com/charts/javascript/navigator/)
- [Error Bars](https://www.ag-grid.com/charts/javascript/error-bars/)
- [Annotations](https://www.ag-grid.com/charts/javascript/annotations/)
- [Synchronization](https://www.ag-grid.com/charts/javascript/sync/)
- [Community vs Enterprise](https://www.ag-grid.com/charts/react/community-vs-enterprise/)
