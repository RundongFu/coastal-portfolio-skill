# 四季海岸 · 个人主页技能

用 `$coastal-portfolio` 生成一份可独立编辑的 Vue 静态网站。包含四季灯塔、昼夜与天气变化、星月夜笔触、音乐律动、个人介绍、五幅项目插画、爱好和友链。

![个人项目画廊](preview.jpg)

## 使用技能

在这个仓库中打开 Codex，或把 [.agents/skills/coastal-portfolio](.agents/skills/coastal-portfolio) 整个目录复制到目标项目的 `.agents/skills/` 下。使用独立压缩包时直接解压到该目录。重新打开项目后，可以这样说：

> 用 $coastal-portfolio 在当前项目下新建 my-site，保留四季海岸和音乐效果，生成并检查 dist。

> 用 $coastal-portfolio 把 my-site 的第三个项目换成我提供的作品，更新封面、说明和链接，再构建一次。

## 直接生成网页

使用 Node.js 18 或更高版本，在仓库根目录执行：

~~~sh
node .agents/skills/coastal-portfolio/scripts/create.mjs my-site
~~~

目标目录必须尚不存在。首次生成会自动构建，并逐个核对静态文件。打开 `my-site/dist/index.html` 预览。需要实时天气时请联网；浏览器限制自动播放时，点击播放按钮即可。

修改 `my-site` 里的源码后，进入该目录执行 `node build.mjs`。部署时上传 `dist` 内的文件。站点内置 Vue 和对应许可，无需另装前端依赖。

示例使用通用海岸插画、合成轻音乐和站内链接，联系方式默认留空。天气以示例城市演示，不读取设备定位。
