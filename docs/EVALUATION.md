# AG Charts 評価ドキュメント（折れ線グラフ）

対象パッケージ:

| パッケージ | 役割 |
|---|---|
| `ag-charts-community` | コア描画（MIT）。折れ線の基本表現 |
| `ag-charts-enterprise` | 商用。高度な操作・誤差表示など |
| `ag-charts-react` | React ラッパー（`AgCharts`） |

評価バージョン: **v12.3.1**  
シリーズ: **`type: 'line'` 中心**（複合デモのみ bar を含む）

公式: [Line Series](https://www.ag-grid.com/charts/javascript/line-series/) / [Community vs Enterprise](https://www.ag-grid.com/charts/react/community-vs-enterprise/)

**初めての方向け（上長説明用）:** [`GUIDE_FOR_BEGINNERS.md`](./GUIDE_FOR_BEGINNERS.md)  
**できること一覧表:** [`LINE_CAPABILITIES.md`](./LINE_CAPABILITIES.md)

---

## 1. 本サンプルについて

折れ線の表現デモです。以前除外していた時系列軸・数値X軸・同期・アノテーション等も、確認用に含めています。

各デモはチェックで項目表示を切り替えられ、**グラフ / 数表**タブで表示切替できます。

---

## 2. デモ一覧

| タブ | 内容 | Tier |
|---|---|---|
| 複数系列 + 操作 | 5系列・1〜12月・年度選択（5年）・Zoom/Navigator/Crosshair | Enterprise |
| マーカー・線種 | 形状・破線・副軸 | Community |
| 補間 | linear / smooth / step | Community |
| 副軸 | 売上 × 訪問者 | Community |
| 欠損値 | ギャップ vs connectMissingData | Community |
| 閾値ライン | crossLines | Community |
| 誤差範囲 | errorBar | Enterprise |
| 時系列軸 | Date + `unit-time`・気温/湿度・副軸・Zoom/Navigator | Community（+ Enterprise 操作） |
| 数値X軸 | 連続 number 軸上の折れ線 | Community |
| ツールチップ・テーマ | tooltip.renderer + theme palette | Community |
| コンテキストメニュー | 右クリックカスタム項目 + Zoom | Enterprise |
| アノテーション | annotations + 初期 horizontal-line + Zoom | Enterprise |
| 同期 | 2チャート sync（x軸・zoom） | Enterprise |
| 複合（棒+線） | bar + line（折れ線確認用に棒を含む） | Community |

※時系列軸・数値X軸・ツールチップ・コンテキストメニュー・アノテーション・同期・複合は、以前除外または未デモだった項目を確認用に追加したものです。

データ: `src/data.ts`  
チャート: `src/App.tsx`

---

## 3. 起動

```bash
npm install
npm run dev
```

---

## 4. 参考リンク

- [Line Series](https://www.ag-grid.com/charts/javascript/line-series/)
- [Zoom](https://www.ag-grid.com/charts/javascript/zoom/)
- [Navigator](https://www.ag-grid.com/charts/javascript/navigator/)
- [Error Bars](https://www.ag-grid.com/charts/javascript/error-bars/)
- [Time Axis](https://www.ag-grid.com/charts/javascript/axes-types/#unit-time)
- [Annotations](https://www.ag-grid.com/charts/javascript/annotations/)
- [Context Menu](https://www.ag-grid.com/charts/javascript/context-menu/)
- [Synchronization](https://www.ag-grid.com/charts/javascript/sync/)
- [Community vs Enterprise](https://www.ag-grid.com/charts/react/community-vs-enterprise/)
