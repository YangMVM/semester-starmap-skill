<h1 align="center">Semester Map</h1>

<p align="center"><a href="README.md">English</a> · <b>简体中文</b></p>

<p align="center">
  一个给 AI 编程智能体用的 skill：把一学期的大学课程，变成一张可以互动的、相互关联的复习笔记地图。<br>
  支持 Claude Code、Codex 以及其他智能体工具。
</p>

<p align="center">
  <img src="docs/screenshots/map-3d.jpg" alt="整个学期的 3D 地图，深色模式" width="100%">
</p>

把课程页面的链接，或者一个装着课件的文件夹交给你的智能体。它会读完每一讲和每一份 tutorial，为每个知识点写一条简短的笔记，画出配图，按“谁依赖谁”把知识点连起来，最后生成一个可以直接用来复习的网页。

> 页面界面和生成的笔记默认是英文，笔记语言可以在首次使用时让智能体改成别的。

## 功能

### 一张地图，装下所有要学的内容

课上的每个知识点是一条笔记，称为一个主题（topic）。主题属于章节，章节属于课程，连线表示必须先学什么。缩小可以看到整个学期，放大可以看清某一章。光晕越宽的主题，后面依赖它的内容越多，适合优先复习。

<p align="center">
  <img src="docs/screenshots/map-2d.jpg" alt="2D 地图，选中一个主题并打开侧栏" width="100%">
</p>

- **四种视图**：3D 和 2D 地图、Atlas 总览、带进度条的列表。
- **Navigator**：主题侧栏里的小导航图，从左往右读：先学什么、当前主题、学完能解锁什么。
- **筛选**：点一下可以隐藏某门课或某类连线；把标签往右拖，可以只看这一项。
- **搜索**：按标题或编号查找。

### Atlas：所有课程一眼看完

一张放射状的总览图。每门课占一段弧，内圈是章节，外圈是主题，主题之间的连线从中间穿过。

<p align="center">
  <img src="docs/screenshots/atlas.jpg" alt="Atlas 视图：四门课围成一圈" width="100%">
</p>

### 为复习而写的笔记

每条笔记先说要点，再讲原理，然后是公式（每个符号都有定义）、带数字的例题和常见错误。公式会正常排版。配图是专门为这条笔记画的，而且可以互动：拖动滑块或手柄，图会跟着变。

<p align="center">
  <img src="docs/screenshots/note.jpg" alt="带互动图的笔记，深色模式" width="100%">
</p>

### Tutorial 题目，答案默认折叠

Tutorial 也在地图里。每道题都完整重述，解答先折叠起来，等你自己做过再展开。Tutorial 的主题会连回它用到的课堂主题。

<p align="center">
  <img src="docs/screenshots/tutorial.jpg" alt="一道 tutorial 题目，解答折叠着" width="100%">
</p>

### 在笔记上随手批注

在笔记里选中任意一段文字，会弹出一个小工具条，可以：

- **高亮**这段文字，
- **改变文字颜色**，
- 给它**加一个框**，
- 写一条**批注**，以卡片的形式显示在段落下方，
- 为下一次标记选择颜色：七种预设色，或用取色器任选。

点击已有的批注可以换颜色或删除。批注是跟着它覆盖的那段文字走的，所以笔记重新生成之后，批注还在原处。

<p align="center">
  <img src="docs/screenshots/annotate.jpg" alt="选中文字后弹出的批注工具条，以及一处高亮和一个方框" width="80%">
</p>

### 记录自己的掌握情况

- **标记**：每个主题都可以标“重点”“已掌握”“未掌握”，并按标记筛选地图或列表。
- **考试倒计时**：给每门课设一个考试日期，随时看到还剩多少天、还有多少主题没掌握。

<p align="center">
  <img src="docs/screenshots/list.jpg" alt="列表视图，展开了一章，深色模式" width="100%">
</p>

### 在不同设备上看到自己的标记和批注

标记、批注和考试日期是你自己的数据，不属于笔记本身，所以和页面分开保存。怎么跨设备，取决于你用的工具：

- **使用 Claude**：把页面发布为 Claude artifact。标记、批注和考试日期会保存到你的账号里，在各个设备之间自动同步。每位读者的数据只有自己能看到。右上角 **My notes** 按钮上的指示灯是绿色，就表示同步正常。
- **使用其他工具，或者直接打开文件**：所有功能照常可用，标记保存在你当时用的那个浏览器里。想在另一台设备上看到它们：
  1. 把 `semester-starmap.html` 放在各个设备都能访问的地方，比如网盘，从那里打开。
  2. 在第一台设备上点右上角的 **My notes**，选择 **Export marks, notes and exam dates**，会保存出一个小文件。
  3. 在另一台设备上点 **My notes**，选择 **Import from a file…** 导入。导入是合并，不会覆盖那台设备上已有的内容，同一个文件导入两次也没有问题。

  注意：把页面存进网盘，带过去的只是笔记，不包括你的标记。标记保存在浏览器里，所以需要导出文件这一步。

### 浅色与深色

两种外观，一个按钮切换。没选过的时候跟随设备设置。切换时互动图不会丢失当前状态。

## 工作原理

笔记是文件夹里的普通 Markdown 文件，一个主题一个文件。构建脚本会检查它们（编号、连线、配图），然后生成一个独立的 HTML 页面。这个 skill 告诉智能体怎么跑完整个流程：

1. **先提问。** 首次使用时，智能体会先问你课件怎么获取、要不要互动图、用哪个档位。
2. **获取材料**：从课程页面（Moodle、Canvas 等）下载，或者读取本地的 PDF 和 PowerPoint，下载前会先和你确认范围。
3. **规划课程**：每一讲一章，另加 tutorial。
4. **写作**：每一讲由一个写作者负责，各有各的任务说明；工具支持的话会并行。
5. **检查**每条笔记和每张图，再把各章**连起来**。
6. **构建、预览、发布。**

## 快速开始：发给智能体的提示词

最简单的安装和使用方式，是让智能体自己来。把下面这段粘贴到你的智能体工具里，并填好最后两行：

```text
请安装并使用 “Semester Map” 这个 skill，仓库地址：
https://github.com/mingyangqing-web/semester-starmap-skill

1. 克隆这个仓库。如果你有 skills 目录，把其中的 `semester-starmap` 文件夹复制进去；
   没有的话，把仓库放在任何你能读取的位置即可。
2. 完整阅读 `semester-starmap/SKILL.md`，并在每一步需要时阅读它指向的参考文件。
   严格按照它执行。
3. 检查我的电脑是否有 Node 18 或更高版本，以及带 `pymupdf` 和 `pillow` 的 Python 3。
   缺什么先告诉我，安装任何东西之前先问我。
4. 在做任何其他工作之前，先问我 SKILL.md 里的首次使用问题：课件怎么获取、
   要不要互动图、用哪个档位（Lite、Standard 或 Full），并给出每个档位的 token 预估。
5. 然后创建项目，生成我的第一门课。一门课完整做完再开始下一门，
   页面构建出来后给我看。

项目文件夹：<笔记要放在哪里>
我的课程：<课程页面链接，或者存放课件和 tutorial 的文件夹>
```

## 手动安装

把 `semester-starmap` 文件夹复制到你的工具读取 skill 的位置：

- **Claude Code**，只给一个项目用：`<项目>/.claude/skills/semester-starmap/`
- **Claude Code**，所有项目都能用：`~/.claude/skills/semester-starmap/`
- **Codex 和其他智能体**：把仓库克隆到任意位置，让智能体去读 `semester-starmap/SKILL.md`。仓库根目录的 `AGENTS.md` 也是为会读取这个文件的工具准备的。

然后对它说类似“帮我的课程建一个 semester map”或“把这门课加进我的地图”，并附上课程页面链接或课件文件夹。

这个 skill 只是说明文字和脚本。如果你的工具没有子智能体、不能控制浏览器、或者不能发布 artifact，skill 里写了替代做法：一章一章顺序写、从文件夹读取课件、直接使用生成的 HTML 文件。

### 需要的环境

- Node 18 或更高版本，用于构建和预览页面。
- Python 3，并安装 `pymupdf` 和 `pillow`，用于处理 PDF 课件。
- LibreOffice，仅在课件是 PowerPoint 或 Word 文件时需要。

## Token 消耗：开始前请先看

生成一门课非常消耗 token。订阅档位较低时，用最高档做一门课可能要用掉一周的额度。智能体会在开始前让你选一个档位。

| | Lite | Standard | Full |
|---|---|---|---|
| 得到什么 | 不带图的笔记，tutorial 答案较短 | 笔记，每讲 2 到 3 张图，完整解答 | 每讲 5 到 9 张图，带子主题和跨课程连线 |
| 写作方式 | 逐章顺序写，用便宜一些的模型 | 并行，中档模型 | 并行，高档模型 |
| 每门课写出的 token | 约 40 万 | 约 80 万 | 约 130 万 |
| 每门课处理的 token | 约 4500 万 | 约 8500 万 | 约 1.4 亿 |
| 相对 Full | 约三分之一 | 约 60% | 100% |

以上按一门约十讲、带 tutorial 的课程估算。Full 一档是在这个 skill 的原始项目上实测的（四门课、678 个主题、496 张图）；Lite 和 Standard 是据此推算的估计值。换别的工具或模型，数字会不同。

生成一门课时 token 花在哪里（原始项目实测，按价格加权）：

| 环节 | 占比 |
|---|---|
| 互动图 | 31% |
| 写笔记 | 24% |
| 控制浏览器获取课件 | 15% |
| 阅读课件 | 13% |
| 发布 | 8% |
| 检查和修正 | 6% |
| 统筹和连接章节 | 3% |

所以最省 token 的两个办法是：**不要互动图**（省约三分之一），以及**自己把课件放进文件夹**，不让智能体控制浏览器去下载（省约 15%）。图可以以后再一讲一讲地补。详细说明见 [`semester-starmap/references/cost.md`](semester-starmap/references/cost.md)。

## 仓库内容

| 路径 | 内容 |
|---|---|
| `semester-starmap/SKILL.md` | 智能体遵循的说明 |
| `AGENTS.md` | 给会读取该文件的工具看的指引，指向这个 skill |
| `semester-starmap/references/` | 每一步的参考指南，以及展示质量标准的示例笔记 |
| `semester-starmap/scripts/init-project.js` | 从模板创建新项目 |
| `semester-starmap/assets/starter/` | 引擎：构建脚本、页面模板、工具，以及一个空的笔记文件夹 |

`semester-starmap/assets/starter/USER-GUIDE.md` 是写给最终使用这张地图复习的人的使用手册（英文）。

## 致谢

- **玻璃引擎。** 按钮、卡片和滑动镜片的玻璃效果，由 Bilal Abdullah Gürşen 的 [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) 绘制（MIT 许可证，文档见 [liquidglass.onemorethink.dev](https://liquidglass.onemorethink.dev/docs)）。它的源码放在 `semester-starmap/assets/starter/vendor/liquid-glass/`，连同许可证、所取用的提交版本，以及少量本地改动的说明。
- **Atlas 与 Navigator。** Atlas 视图和 Navigator 的创意，来自 B 站 UP 主 弗里克-Fryderyk 的视频[《马拉松风格的 Obsidian 卡片笔记法知识库：成为宇宙知识管理员（？）》](https://www.bilibili.com/video/BV1WM11zeEbE/)，视频讲的是一套 Obsidian 卡片笔记知识库。这里的实现是独立完成的，创意属于原作者。

## 许可证

MIT，见 [LICENSE](LICENSE)。有两部分不在这份许可之内：

- **Liquid Glass UI**，它有自己的 MIT 许可证，和源码放在一起。
- `semester-starmap/references/examples/` 里的**示例笔记**。它们取自一门大学机器学习课程，用来展示格式和质量标准。其中重述的题目属于该课程，请只当作示例阅读，不要拿去再使用。
