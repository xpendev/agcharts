# 折れ線グラフでできること（一覧表）

AG Charts（v12）の折れ線デモを、**一本から始めて**整理した一覧です。  
各デモは `src/charts/*.N.tsx`（意味上の #N。ファイル名の `#` は Vite が URL と誤認するため不可）。

詳細説明: [`GUIDE_FOR_BEGINNERS.md`](./GUIDE_FOR_BEGINNERS.md) / 技術メモ: [`EVALUATION.md`](./EVALUATION.md)

---

## A. 折れ線固有

| # | できること | ひとこと | ライセンス | ファイル |
|---|---|---|---|---|
| 1 | 折れ線（一本） | 最小構成 | Community | `SingleLine.1.tsx` |
| 2 | マーカー | 点の形・サイズ・色 | Community | `WithMarkers.2.tsx` |
| 3 | 線種 | 色・太さ・破線 | Community | `WithStroke.3.tsx` |
| 4 | 補間 | linear / smooth / step | Community | `WithInterpolation.4.tsx` |
| 5 | ラベル | 点上に数値表示 | Community | `WithLabels.5.tsx` |
| 6 | 欠損値 | ギャップ vs 接続 | Community | `WithMissingData.6.tsx` |
| 7 | 誤差範囲 | errorBar | Enterprise | `WithErrorBars.7.tsx` |
| 8 | 折れ線（複数） | 6系列（補間×2）・高/中/低帯 | Community | `MultiLine.8.tsx` |

---

## B. チャート共通（折れ線に載せる）

| # | できること | ひとこと | ライセンス | ファイル |
|---|---|---|---|---|
| 9 | 閾値ライン | crossLines | Community | `WithThreshold.9.tsx` |
| 10 | 副軸 | 左右軸 | Community | `WithDualAxis.10.tsx` |
| 11 | 時系列軸 | Date + unit-time | Community | `WithTimeAxis.11.tsx` |
| 12 | 数値X軸 | 連続 number 軸 | Community | `WithNumberX.12.tsx` |
| 13 | ツールチップ | tooltip.renderer | Community | `WithTooltip.13.tsx` |
| 14 | テーマ | theme.palette | Community | `WithTheme.14.tsx` |
| 15 | Zoom / Navigator / Crosshair | 操作系 | Enterprise | `WithZoomNavCrosshair.15.tsx` |
| 16 | コンテキストメニュー | 右クリック | Enterprise | `WithContextMenu.16.tsx` |
| 17 | アノテーション | 書き込み | Enterprise | `WithAnnotations.17.tsx` |
| 18 | 同期 | 異指標3チャート連動 | Enterprise | `WithSync.18.tsx` |

---

## 本サンプル画面の追加機能

| できること | ひとこと |
|---|---|
| PNGダウンロード | 表示中グラフを画像保存（親 `App.tsx`） |
| クリップボードコピー | 表示中グラフを画像としてコピー（親 `App.tsx`） |

---

## ライセンス判断（最短）

| やりたいこと | 目安 |
|---|---|
| 一本〜複数・見た目・軸・目標線・ツールチップ・テーマ | Community で足りることが多い |
| 誤差・拡大・注釈・右クリック・連動 | Enterprise を検討 |

参考: [Line Series](https://www.ag-grid.com/charts/react/line-series/) / [Key Features](https://www.ag-grid.com/charts/react/key-features/)
