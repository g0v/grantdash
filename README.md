# grants.g0v.tw — 完整靜態封存

g0v 公民科技創新獎助金網站的**純靜態**封存,單一站台涵蓋:

- `/` — 2020 版官方首頁(原 grants.g0v.tw 現役首頁,靜態)
- `/dashboards/*`、`/projects/*` — 歷屆提案(hackdash SPA + 預先產生的靜態 `/api/v2` JSON,**含從 2019-01-16 備份復原的 2019 年度**),每案內嵌當年 discuss 討論
- `/power/`、`/power/en` — 2017–18 成果報告
- `/2017/` — 早期 hackdash 版首頁封存(首頁 footer「2017 年版封存」連結)

無伺服器、無資料庫。不含私人資料:使用者僅公開欄位(無 email),提案內文個人信箱已遮蔽。
代管 GitHub Pages(gh-pages 分支)＋ CNAME `grants.g0v.tw`。
