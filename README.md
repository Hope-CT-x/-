# 人格探险局

一款中文单页网页小游戏：登上一座不断变化的小岛，在四段旅程和 24 个日常情境中观察自己的行动偏好。纯 HTML、CSS 与 JavaScript 实现，无需安装依赖、注册或联网。

## 开始游戏

直接在浏览器打开 `index.html` 即可。也可以在项目目录运行一个本地静态服务器，例如：

```powershell
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 在手机上打开

电脑和手机需连接同一个 Wi-Fi。在电脑上运行：

```powershell
python -m http.server 8000 --bind 0.0.0.0
```

然后在手机浏览器输入电脑的局域网地址，例如 `http://192.168.31.43:8000`。电脑的地址可在 Windows 的“设置 → 网络和 Internet”或 PowerShell 中用 `ipconfig` 查看。

## 公开分享

本站会通过 GitHub Pages 发布。推送到 `hope-ct-x-personality-exploration-game` 分支后，在仓库的 **Actions** 页面可以查看部署状态。公开链接通常为：

```text
https://hope-ct-x.github.io/-/
```

## 游戏内容

- 四段旅程：能量站、线索室、裁决台、远征计划；每段 6 个具体情境。
- 每次开始会随机排列各段内的题目；游玩期间只显示总进度，不显示维度得分。
- 结果呈现候选类型、各维度的选择依据，并解释 E/I、S/N、T/F、J/P 代码；差距较小时会标为“倾向不明显”。
- 可收集四枚徽章、解锁角色结局，并随时重玩。
- 结果仅用于娱乐性自我探索，不是专业评估或心理诊断。
