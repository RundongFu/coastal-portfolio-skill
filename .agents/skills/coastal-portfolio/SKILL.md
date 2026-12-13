---
name: coastal-portfolio
description: 使用四季海岸模板创建、定制或打包 Vue 静态个人主页。适用于需要灯塔开场、实时天气、音乐频谱、星月夜、弧形项目画廊、爱好及友链的个人站，或维护此模板生成的站点。
---

# 四季海岸个人网页

先确认是新建个人站，还是维护已有站点。找出用户实际指定的项目目录，保留已有修改。模板位于本技能的 assets/site，生成脚本仅依赖 Node.js 18 或更高版本。

## 新建与维护

- 新建时，在技能目录运行 `node scripts/create.mjs "新目标的绝对路径"`。目标必须不存在。脚本复制完整源码，运行构建并检查生成文件。模板自带 Vue，无需安装前端依赖。
- 维护已有项目时，直接编辑目标目录源码，不要重新生成或只修改 dist。仅构建时进入目标目录运行 `node build.mjs`。构建是增量复制，若曾移除素材，核对 dist 是否残留旧文件，勿误删用户文件。
- 默认使用中性文案、通用插画、站内示例链接和合成音频。联系方式为空，运行计时和纪念日不预设。只使用用户明确指定可展示的内容，不从账号、工作目录、历史对话或其他网站推断身份。发布前核对源码、媒体、预览图和构建目录。仅在用户要求时发布 dist。

## 按需求定位

- 身份与简介：index.html 的页面元数据、导航、个人介绍与联系方式；app.js 的 contacts、页面标题和 siteStartedAt。签名位于 ink-signature 模板，修改时同步更新无障碍名称。不要因重新构建重置运行时长。
- 开场与昼夜：app.js 和 style.css 控制点击开场、自动滚动、昼夜及灯塔过渡。assets/weather.js 控制实况、日期和手动预览，换城市时同时改坐标、页面文案与时间基准。保留离线回退、星月夜独立绘制及减少动态效果的偏好。
- 音乐：替换 assets/tide.wav 时更新音频路径和离线频谱，同步更新 index.html 和 app.js 的曲名、作者与爱好文案。频谱、律动、雨声分别见 assets/spectrum.js、rhythm.js、rain-sound.js。保留自动播放被拦截后的点击入口。
- 项目：在 app.js 的 projects 列表维护标题、封面、详情和链接。封面建议 936×1200，每张有独立主体。只有图片时设 preview 为 true；真实项目提供 type、tech、notes、url，移除 preview。assets/circular-gallery.js 和 projects.css 控制循环、吸附与弹窗。修改卡片数量后检查首尾换边和左右留白。
- 爱好和友链：app.js 的 hobbies、assets/hobbies.css 和 index.html 中的友链卡片。保留 #home、#profile、#projects、#hobbies、#family 锚点与导航联动。

## 交付检查

检查 dist/index.html 和相关本地资源。按改动选择桌面与手机验证：首次进入、主题和天气切换、音乐交互、画廊拖动及详情、友链。没有真实天气或音频播放条件时，明确区分已验证与未验证的部分。向用户提供产物路径和测试结果。
