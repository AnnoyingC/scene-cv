<h1 align="center">SceneCV · 走进你的简历</h1>

<p align="center"><a href="README.md">English</a> · <b>简体中文</b> · <a href="README.fr.md">Français</a> · <a href="README.ja.md">日本語</a><br><sub>译自英文版 README（2026-11-29）。两者有出入时，以英文版为准。</sub></p>

<p align="center">
  <a href="https://trendoday.com/github/repo/annoyingc/scene-cv"><img alt="Trendoday Rising — #22, Top 25 Rising Repo of the Day" src="https://trendoday.com/badge/github/repo/annoyingc/scene-cv.svg?v=platform-colors-2" width="343" height="54"></a>
  <br>
  <a href="https://trendoday.com/github/repo/annoyingc/scene-cv"><img alt="Trendoday Rising: Peak #22" src="https://img.shields.io/badge/Trendoday%20Rising-Peak%20%2322-2ea44f"></a>
</p>

<p align="center">
  一个可以走进去的 3D 简历模板。<br>
  老电脑向访客介绍你，桌上的论文是你发表的文章（要是有报纸写过你，还有一份剪报），电视播放你的作品，书架上是你读过的书，便签本上写着你的联系方式。四处看看，点点东西，认识一个人。
</p>

<p align="center">
  <a href="https://annoyingc.github.io/scene-cv/">在线演示</a> ·
  <a href="#在本地运行">在本地运行</a> ·
  <a href="#换成你自己的">换成你自己的</a> ·
  <a href="#能做什么">能做什么</a> ·
  <a href="#第三方素材">致谢</a>
</p>

https://github.com/user-attachments/assets/072a3eb5-5a7f-4fcb-9067-c764a2a01d85

<p align="center"><sub>短片，3 分 20 秒。GitHub 上的视频默认静音，打开声音才能听到配乐。<br>原画质版本：<a href="https://github.com/AnnoyingC/scene-cv/releases/download/film-2026-11/SceneCV-1080p.mp4">SceneCV-1080p.mp4</a>（1080p，539 MB），英文字幕在<a href="https://github.com/AnnoyingC/scene-cv/releases/tag/film-2026-11">发布页</a>。</sub></p>

- **物件就是菜单。** 点电脑、论文、一盘录像带、书架、软木板或便签本，镜头就会飞过去，打开对应的栏目。书架上的书是真的书：点一本，它会从架子上滑出来，飞到你面前翻开。顶部导航栏和地址栏会跟着变，所以每个视角都有一个能分享的链接。
- **窗外是活的。** 东京的夜里一直在下雨，低低的云被城市的灯光照亮；写字楼和住家的灯时亮时灭，车灯沿着街道和高速路缓缓移动，高楼顶上的航空障碍灯一闪一闪，屋檐上偶尔有几滴水落进排水槽。
- **光照是烘焙好的。** Blender 脚本搭建房间，并把光照烘焙进贴图，浏览器只需要把它显示出来；第一次访问大约下载 13 MB。开关台灯、换录像带，房间里的光照样会跟着变。
- **一个页面，两种看法。** 3D 房间和纯文字版读的是同一个 `index.html`；跑不动 3D 房间的设备会自动拿到文字版。
- **没有依赖的静态网站。** 没有构建步骤，也没有 npm 依赖。改好 `index.html`，放到 GitHub Pages、Vercel 或 Netlify 上就行。

灵感来自 Felix Rieseberg 在 [felixrieseberg.com](https://felixrieseberg.com/) 上的 3D 房间。仓库里的名字、简历、作品、书单、照片和联系方式都是示例，换成你自己的即可。

## 四处看看

<table>
  <tr>
    <td width="50%">

https://github.com/user-attachments/assets/0c012f05-fda7-4ef7-8263-f7515045f4ca

</td>
    <td width="50%">

https://github.com/user-attachments/assets/33406382-5451-4920-a9b5-262ca0cb8a5f

</td>
  </tr>
  <tr>
    <td><b>开场</b><br>短片的前半分钟：镜头从东京上空的雨云里落下来，东京塔升入画面，标题停在城市上方，一道扫描线把整个画面变成电脑屏保的像素画。</td>
    <td><b>窗外风景的幕后</b><br>窗外这座城市是怎么搭起来的：来自 PLATEAU 和 OpenStreetMap 的 17,000 栋建筑先做成白模，窗户从三张夜景照片里裁出来，远处的光晕用卫星夜光数据，还有皇居的树、一朵真正有厚度的云，以及镜头回到窗前的路线。</td>
  </tr>
  <tr>
    <td width="50%">

https://github.com/user-attachments/assets/9bd4adf4-3b86-425b-9b5f-b8c794015703

</td>
    <td width="50%">

https://github.com/user-attachments/assets/02776670-15a5-4dad-9a9a-710481661cf1

</td>
  </tr>
  <tr>
    <td><b>电脑 · 关于</b><br>没人用的时候，电脑跑着屏保：窗外的风景画成像素画，配上标题。点它，镜头靠近屏幕时，屏保溶解成一个仿 80 年代日本冒险游戏的界面：一个像素画面，一列指令（我是谁、我在做什么、我是怎么走到这里的、我怎么想、问我），还有一个消息框，文字一页一页自己打出来。</td>
    <td><b>论文</b><br>点键盘旁边那叠纸：折着的报纸展开，两篇打印的论文在它后面呈扇形散开。订书钉订着的会议论文掀起一角，每页绕着订书钉翻过去；期刊论文则先取下回形针，最上面一页放到最后，再把回形针夹回去。</td>
  </tr>
  <tr>
    <td>

https://github.com/user-attachments/assets/00c514d9-40ac-4fc0-affc-f9814c34ce23

</td>
    <td>

https://github.com/user-attachments/assets/49e96251-a085-443c-8fb1-bfd7db526b52

</td>
  </tr>
  <tr>
    <td><b>录像机 · 作品</b><br>每盘录像带是一个分章节的短节目，电视下方有字幕，愿意的话还可以配旁白。点架子上的一盘带子，它会飞进录像机；一阵雪花之后开始播放，电视的颜色照亮整个房间。一个节目放完，下一盘带子接着进机。第一盘示例带 Unfog 是一个虚构的项目，讲成一部成片节目的样子。</td>
    <td><b>书架 · 书单</b><br>向左转到书架。点一本书，它会滑出来、飞到你面前翻开：左页印着这本书的代表句，右页是你的划线。</td>
  </tr>
  <tr>
    <td><img src="docs/images/room-photos-v3.jpg" alt="软木板上钉着九张做旧的东京照片"></td>
    <td><img src="docs/images/room-night-v3.jpg" alt="关掉房间的灯，只剩台灯、屏幕和窗外的城市"></td>
  </tr>
  <tr>
    <td><b>软木板 · 照片</b><br>挂钟下面，做旧的照片松松地钉成两排，四角卷起。凑近之后可以拖着它们挪位置。</td>
    <td><b>灯光</b><br>台灯和房间的灯都能关掉，只剩屏幕和窗外的城市。画面有电影感的调色：暖色的灯会晕出一圈橙红色的光晕，小而亮的灯拉出细细的水平光条，焦点跟着镜头看的东西走。</td>
  </tr>
  <tr>
    <td><img src="docs/images/room-left-v2.jpg" alt="转向左墙：高高的雕花书柜摆满了书，墙角的画架上有一幅画"></td>
    <td><img src="docs/images/room-record-v2.jpg" alt="餐边柜上的唱机放着《哥德堡变奏曲》A 面，唱片卡片打开着"></td>
  </tr>
  <tr>
    <td><b>向左转 · 书柜</b><br>往左拖，镜头转过墙角画架上的一幅画，来到左墙的书柜前。架子上的每一本书都能抽出来读。</td>
    <td><b>唱机 · 音乐</b><br>模板自带两张唱片：Open Goldberg Variations 的 A 面和 B 面（公有领域）。A 面会自己开始播放；点唱机可以换唱片、调音量，或者关掉黑胶音色。</td>
  </tr>
  <tr>
    <td>

https://github.com/user-attachments/assets/83799c29-4751-493d-af0f-064885b21a7d

</td>
    <td>

https://github.com/user-attachments/assets/3266b5bc-f9f4-431d-9087-a6c6a343a723

</td>
  </tr>
  <tr>
    <td><b>答录机 · 留言</b><br>在桌子左端，MESSAGES 键旁边的红灯每有一条你没听过的留言就闪一下。点答录机，留言以字幕的形式一个词一个词地出现，下面写着留言人。这些是别人对你的评价。</td>
    <td><b>电话 · 给你留言</b><br>拿起转盘电话：拨号音之后，拨盘转出三位号码，再嗒嗒地转回原位；铃响一声，答录机接起电话。访客在同一块字幕区里写字，按 Enter 就通过表单服务发到你的邮箱。在这个模板里，这条线路只是演示，什么都不会发出去。</td>
  </tr>
  <tr>
    <td><img src="docs/images/room-activity.jpg" alt="书架旁墙上的木制年历：GitHub、Codex 和 Claude 的雕像下面是十二周染了色的木片"></td>
    <td><a href="docs/images/tokyo-window-night.webp"><img src="docs/images/tokyo-window-night.webp" alt="夜里从窗口看出去的天际线，右边是亮着灯的东京塔"></a></td>
  </tr>
  <tr>
    <td><b>Activity Almanac · 用量</b><br>书架旁边挂着一本雕花的木制日历。每块木片是过去十二周里的一天，那天越忙，颜色染得越深。点一个雕像，在 GitHub 贡献和 Codex、Claude 的 token 用量之间切换；点一块木片，看那一天的数字。模板显示的是标明了的示例数据，用一个本地脚本就能换成你自己的。</td>
    <td><b>看看窗外</b><br>点窗户，看雨夜里的东京塔。拖动可以四处看，选 <b>Back to desk</b> 回到桌前。</td>
  </tr>
</table>

### 界面语言和字体

界面有 English、简体中文、Français 和日本語四种。在房间底部那行的最后一项选择（文字版在标题下面一行列出四种）；页面不刷新，当场换过去，并且记住选择。第一次访问按浏览器的语言选，网址加 `?lang=zh-CN`（或 `en`、`fr`、`ja`）可以直接指定。界面上的字都翻译了：导航栏、物件上的提示、成就、面板、唱片卡片、论文查看器、答录机和电话的字幕、加载画面和电脑上的操作提示；日期也按语言写。模板的示例内容同样有四种语言：电脑菜单、桌上的三份文件、联系方式和答录机里的留言。书架上的示例书仍是英文，致谢里的条目和房间里实物上的字（日历方块、唱片标签、报纸报头）也不翻译。本 README 里引用的界面文字是英文界面上的说法。

字体放在 `assets/fonts/`（拉丁字符子集，SIL OFL，许可证文本在同一个文件夹里）：导航和标题用 Cinzel，提示、面板和按钮用 EB Garamond，录像带封套上的大标题和报纸头条用 Playfair Display，报头用 UnifrakturMaguntia，论文上的手写批注用 Caveat。论文正文用系统自带的 Times、Georgia 和 Helvetica。中文用系统的宋体，日文用冬青明朝或游明朝，两者分开设置，让日文显示日文的字形；中日文都不用硬拧出来的假斜体，字号和字距也单独调过。中文和日文版本的论文按各自语言的排版习惯：正文宋体或明朝，标题和图注用无衬线字体。网站自己提供字体文件，不向 Google 发任何请求。

## 在本地运行

需要 Node.js 22 或更新的版本。没有 npm 依赖，不用安装，也不用构建：

```bash
node scripts/serve.mjs
```

然后打开 http://localhost:5173。`?room=1` 强制使用 3D 版，`?plain=1` 强制使用文字版。全部都是静态文件，整个文件夹可以直接放到 GitHub Pages、Vercel 或 Netlify 上。

点窗户，从桌前走到玻璃跟前，俯瞰这片原创的东京夜景。拖动或用方向键四处看。选 **Back to desk** 或按 Esc 返回。窗边视角也有直达链接 `?room=1#window`。可选的灯光对比在 `?room=1&window=compare#window`。

**范围：** 仓库包含桌前这个房间、它的前端交互、搭建房间的 Blender 脚本和一个本地静态文件服务器。没有账号、没有数据库、没有保存简历的 API，也没有在线编辑器。Three.js 和 Draco 解码器从 CDN 加载，所以第一次运行需要联网。

检查：`npm test` 覆盖本地服务器的访问规则、致谢列表和语言字表；`npm run audit:public` 扫描已跟踪的文件，查找本地路径、常见的凭据格式、联系方式和不该公开的文件。你还可以维护一份不进 Git 的 `.private-terms` 词表，列出不能出现在公开文件里的词（见 `scripts/audit_public.py`）。自动扫描代替不了你亲自把新内容和第三方素材读一遍。

## 能做什么

| 交互 | 说明 |
|---|---|
| 开场视角 | 镜头对着窗下桌上的电脑，绕着它转。往左拖，转过墙角画架上的画，停在左墙书柜前，整个书柜都在画面里（转的时候环绕中心滑向书柜，转回来时再滑回去；离开书架视角也会回到这里）；往右拖，看到餐边柜上的唱机和软木板（中心向右、向前移，镜头后退并稍稍低头，好让唱机装进画面，回来时原路返回）。滚轮或双指捏合缩放。页面一打开，电视就开始播放你的作品，一盘接一盘轮着放 |
| 导航栏 | 左边是你的名字；右边是 About / Papers / Work / Books / Photos / Contact。点一项和点对应的物件效果一样：镜头飞过去，面板打开，地址随之改变。鼠标移到某一项上，对应的物件会高亮。当前项反色显示；再点它一次或点你的名字，就回到桌前。一开始只有 About / Work / Contact 是清楚的：Papers、Books 和 Photos 是模糊的占位，点不了（悬停时显示 "Not yet discovered"），直到访客在房间里找到它们（见“成就”）。文字版没有锁 |
| 语言 | 底部那行的最后一项可以选 English、简体中文、Français 和日本語。页面当场切换，电脑屏幕、论文、留言和联系方式都一起换过去，下次来还是这种语言 |
| 成就 | Steam 风格：访客第一次发现某样东西时，右下角滑出一张成就卡片（那里有面板打开时会让开）：拿起桌上的论文（Paper Trail）、走到书架前（Bookworm）、凑近看软木板（Pinned Memories）。与此同时，对应的导航项变清楚、可以点了。解锁记录存在浏览器里（localStorage），回访的访客不用再找一遍 |
| 悬停 | 物件变亮，旁边出现提示；录像带会从架子上稍稍抬起 |
| 电脑 | 闲置时屏幕显示屏保：窗外的风景画成像素画（星星闪烁，偶尔有窗户的灯亮灭，障碍灯闪烁），上面是标题和 Trendoday 桂冠。点电脑，镜头飞到屏幕前，屏保溶解成 PC-98 冒险游戏式的界面：一个场景窗口（同样的像素风景，每一项重新取景）、一个指令窗口（列出 `#about` 里那个 `.pc-menu` 的各项）和一个消息框。每一项是一页文字，或者一个能展开的列表（时间线、笔记、问答）；文字一次打出一页，▼ 表示后面还有。↑↓ 选择，Enter / → / 空格 打开或翻页，Esc / ← 返回，数字键直接打开某一项，L 切换语言（每种语言一个菜单）。带 `data-tape` 的时间线条目会多出一个 "Play on the TV"，播放对应的录像带。访客离开电脑一分钟后，屏保回来 |
| 论文 | 键盘左边那叠纸：一份折着的报纸横搭在一篇订书钉订着的会议论文和一篇回形针夹着的期刊论文上。点它，整叠纸来到访客面前（`#papers`、`#papers/conference`、`#papers/journal`）：报纸在前面展开，论文在后面呈扇形散开。← → 翻页：报纸绕左边翻页；订书钉订着的那篇先掀起页角，那一页再绕着订书钉立起来，翻到最后；回形针夹着的那篇，回形针先滑下来，最上面一页移到其他页后面，回形针再滑回去。最后一页之后，下一份文档来到最前面。下面的按钮可以直接跳到某份文档，`data-pdf` 属性会加一个下载按钮。旧的 `#resume` 链接仍然有效 |
| 答录机 · 留言 | 在桌子左端，一部黑色转盘电话后面。只要还有访客没听过的留言，MESSAGES 键旁边的小红灯就按留言条数闪几下，然后停一会儿。点答录机：磁带转起来，嘀的一声，每条留言一个词一个词地出现在屏幕底部，下面写着留言人；再点一下跳到下一条。两声嘀之后 "End of messages" 结束播放，对这位访客来说灯就一直灭着，直到留言有变化。镜头不动；Esc 停止播放 |
| 电话 · 给你留言 | 答录机前面那部黑色转盘电话。点它：听筒拿起，线路响一声，答录机嘀的一声接起，访客写留言时它的灯一直亮着。留言直接打在底部的字幕区里（和留言同一种字体），可以另外写一行名字和联系方式；按 Enter 通过表单服务发到你的邮箱，Esc 挂断并保留草稿。一分钟只能留一条。用模板的示例地址时，电话以演示模式运行：别的都正常，只是按 Enter 什么都不发，并且会说明这一点。完全没有地址的话，电话直接打开 Contact |
| 电视 / 录像带架 | 作品。架子上的录像带（一个 Sketchfab 模型）竖着插在封套里，封套由页面根据 `#work` 画出来：名字竖着写在书脊上，正面像一盘老租赁录像带，背面是简介和条形码（名字是 `<a>` 的文字，颜色是 `data-color`）。点任意一盘：上一盘飞回自己的位置，新的一盘整个抬出来飞进录像机，雪花之后开始播放，电视的颜色照亮房间。一盘带子可以是一个分章节的短节目（标题卡、用代码画的动画、数字卡、图片、前后对比的划变、视频、并排对比、片尾卡），电视下方有字幕和章节标记；节目还可以配旁白，字幕随着声音一句一句出现。↑↓ 或点电视换章节，放完后下一盘带子进机。你看房间别处时电视照样在放，但它的声音（雪花声、磁带嘶声、旁白、配乐）只有在 Work 视角里才听得到 |
| 面板 | Work 视角里有 ◀◀ ■ ▶▶ 控制（按键 ← → 和空格）和项目链接 |
| 便签本 / 电话 | 联系方式手写在便签本上（烘焙好的纸面上的一张贴花，会跟着台灯的光变化），面板里有可以点的链接 |
| 书架 | 在左墙（往左拖转过去）。镜头飞过去，但不打开列表：书架本身就是目录，访客点想看的那本书（悬停显示书名）。悬停时书会稍稍滑出；点击后，书滑出来、飞起来、翻开（地址变成 `#shelf/<title>`），同样没有面板。划线多的书有好几页：点右页往后翻，点左页往前翻，点别处把书放回去；← → 翻页，读到最后会换下一本，Esc 合上 |
| 软木板 · 照片 | 在挂钟下面，钉着做旧的照片。点它，镜头上移到板前，照片就在原处看（`#photos`），可以拖动 |
| 唱机 | 房间加载完，第一张唱片会自己开始播放：浏览器不允许页面在访客操作之前发出声音，所以它在第一次点击、拖动或按键时开始。暂停过的访客会被记住，下次不再自动播放；在页脚把 Sound 关掉也会暂停它。点唱机打开唱片卡片：选唱片、播放或暂停、调音量，在黑胶音色和干净的录音之间切换；转盘上的唱片换上所选唱片的标签，转速升到约 33⅓ 转/分，暂停时慢慢停下。模板自带两张唱片：Kimiko Ishizaka 演奏的巴赫《哥德堡变奏曲》A 面（咏叹调和第 1–7 变奏，默认）和 B 面（第 13、30 变奏和结尾的咏叹调），都属于公有领域（想换成自己的音乐，见“换成你自己的”）。列表里没有曲目时，转盘上是一张空白唱片 |
| 台灯、落地灯、柜灯 | 点击开关；光照实时变化 |
| 致谢 | 页脚的 "Credits" 链接（`#credits`）：房间里每个第三方素材的作者、原始链接、许可证和改动。镜头停在原处，只打开面板 |
| 路由 | `#about` `#papers` `#work` `#shelf` `#photos` `#online` `#credits` 都是可以分享的真实地址；浏览器的后退键、页面上的 "← Back"、Esc 和导航栏里的名字都能回到桌前 |
| 加载 | 下载进度条（约 13 MB）；跑不了 WebGL2 的设备直接进文字版 |
| 手机 | 手机先拿到文字版（房间是为大屏幕做的，要下载约 13 MB），顶部有个链接可以照样打开 3D 房间，选择会被记住。在房间里，提示显示 "Tap" 而不是 "Click"；竖屏时面板在底部，镜头往下倾，让物件留在面板上方；分辨率自动降低，泛光和景深关掉，以保住帧率 |

## 换成你自己的

所有内容都在 `index.html` 里：3D 版读取它，文字版就是这份 HTML 本身。每个栏目怎么写，`index.html` 里的注释都有说明。

- 导航：每个带 `data-nav` 属性的 `<section>` 会在顶部栏得到一项，标签就是 `data-nav` 的值。如果你加的栏目在房间里还没有对应的物件，它的导航项会打开文字版里的那一节。
- 名字和介绍：`<h1>`、`.tagline` 和 `#about`。电脑菜单是 `#about` 里的 `.pc-menu`（每种语言一个）。
- 语言：界面上的字放在 `js/i18n/<code>.js`，一种语言一份字表；`en.js` 是基准，`npm test` 检查其他几份的键和变量是否一致。要加一种语言：复制 `en.js` 翻译好，在 `js/i18n.js` 的 `LANGS` 里加一行，再加进 `index.html` 顶部小脚本里的默认列表和 `js/boot.js` 的 `BOOT` 表（加载画面比其他东西都先出来）。`<html data-langs="en zh-CN">` 可以限定可选的语言。内容也可以写多种语言：同一块内容每种语言写一份，用同一个 `data-l10n`、各自的 `lang`，就像论文、`#messages`、`#online` 和几份 `.pc-menu` 那样，页面会显示和界面语言一致的那份，没有就显示不带 `lang` 的那份。只写一种语言的话，把其他版本删掉即可。导航栏里各节的名字，只要还是模板原来的英文名，就跟着界面语言走；你改了名字就用你的，也可以用 `data-nav-fr`、`data-nav-ja` 等给每种语言单独写。
- 论文：`#papers` 里有三份文档（`article.pp-doc`），按拿在手里时从前到后的顺序：一份报纸（头版和一个内页）、一篇双栏会议论文和一篇双栏期刊论文。`data-bind` 设置每份怎么装订（`fold`、`staple`、`clip`），`data-tabs` 加索引贴，`data-pdf` 加下载按钮；每页都是固定的 794 × 1123 版面（头版用 `.pp-news`，内页用 `.pp-news.pp-news-in`，另有 `.pp-conf`、`.pp-jour`）。红笔批注和高亮是可选的标记，可以删掉。报纸页只留给真正见过报的报道。你自己的论文也可以放在 `assets/papers/papers.html`（同样的标记；这个文件夹被 Git 忽略）。桌上显示的是每份文档第一页的烘焙贴图：改动之后运行 `node scripts/render-papers.mjs`，再重新烘焙房间。
- 作品：`#work` 里每个 `<li>` 是一盘录像带；桌上的架子放 4 盘。`data-tape` 决定电视显示什么：`bars` / `synth` / `bounce` / `rain` 是用代码画的画面，`show` 是分章节的节目，它的 `data-show` 指向节目文件（`assets/tapes/<name>/show.json`；章节类型的说明在 `js/tapes/show.js` 开头，示例在 `assets/tapes/sample/`：一个占位节目，以及 Unfog——一个虚构的项目，做成了带旁白的成片节目）。节目里用到的动画写在 `js/tapes/anims.js`。`data-color` 设置封套和电视光的颜色。
- 书单：`#shelf` 里每个 `<li>` 是一本书：`<a>` 是书名和链接，`.by` 是作者，`<blockquote class="key">` 是单独印在左页的那句话，其他 `<blockquote>` 是右页的划线。`data-size`（宽 × 高 × 厚，单位 mm）、`data-kind`（hardcover / paperback）、`data-color` / `data-ink`、`data-style`（生成封面的样式）和 `data-read` / `data-progress`（什么时候读完 / 读到多少）在注释里都有说明。改变书的数量或尺寸需要重新烘焙房间，因为书是按这些尺寸建模的。书按列表顺序填进书架：先是齐眼高的那层，然后是下面一层，再是最上层，剩下的空位用旧书填满。真实封面放在 `assets/books/covers/`，配一个 `covers.json`（书名 → 图片文件）；这个文件夹被 Git 忽略，`js/main.js` 在加载时按书名加上封面，找不到就用生成的封面。
- 照片：`#photos` 里每个 `<li>` 是一张 `<img>`，加一个可选的说明。先把照片做旧：原图放进 `photos-src/`，运行 `/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/age_photos.py -- --src photos-src --out assets/photos`。这会生成 `<name>.webp`、`<name>.board.webp`（软木板用，长边 1024 px）和一个 `photos.json` 列表；这个列表存在时，软木板用这些照片，否则用 `#photos` 里的。做旧包括泛黄、褪色、斑驳的污渍和霉点、磨损的边角和折痕；卷起的四角是页面里真实的几何体。照片的位置存在浏览器里；在控制台运行 `__room.cmd('photos-reset')` 可以复原。做旧会重新编码图片，所以原图的 EXIF 数据（拍摄时间、GPS 位置）不会带过来。`photos-src/` 和 `assets/photos/` 被 Git 忽略；模板用的是九张做旧的东京照片。[摄影师和 CC0 来源](assets/photos-sample/SOURCES.txt)。
- 联系方式：`#online`，同时显示在便签本和面板里。你也可以写在 `assets/resume/contact.html`（几个 `<li>`，被 Git 忽略）；`js/main.js` 在加载时把它们换进 `#online`。
- 留言：`#messages` 里每个 `<li>` 是答录机上的一条留言，用来放别人对你的评价：`data-when` 是答录机报出的时间，`<blockquote>` 是对方说的话（写得口语一些，像语音留言那样），`<p class="from">` 写 `<b>Name</b>, role`，可选的 `data-audio` 指向一段录音（没有的话，文字按阅读速度出现，配一点磁带嘶声）。真实的留言也可以放在 `assets/messages/messages.html`（被 Git 忽略）。没有留言时灯不亮，点一下只会嘀一声。
- 给你留言：`#messages` 末尾的 `<form class="leave-message">`。把表单服务的地址填进 `action`（比如一个 Formspree 表单 `https://formspree.io/f/…`，每次提交都会发邮件给你）；这样房间里的电话和文字版都能让访客给你写信。模板带的是示例地址 `https://formspree.io/f/your-form-id`：这时电话以演示模式运行（什么都不发，并且告诉访客），文字版隐藏表单。`action` 留空的话，电话改为打开 Contact。如果你复制了这个模板，记得改掉地址，免得留言发到别人那里。
- 墙上的海报和版画：墙角画架和窗户之间的墙上能挂一张大海报，下面贴五张小版画（像实验室里的打印件那样用胶带贴着；尺寸和位置在 `blender/bake_room.py` 的 `POSTERS` 里，键名 `poster`、`poster_2` … `poster_6`）。用 `/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/age_poster.py -- --src <image> --out assets/posters --name <name> --key <key> --title "<hover text>"` 给每张图做旧：杂志封面会得到褪色的油墨、泛黄的纸、晒褪了色的一边、折痕、磨损的边缘和淡淡的水渍；论文插图加上 `--sheet 1.414 --margin 0.06 --folds 0 --age 0.45`，放在一张轻微做旧的白纸上。每次运行都会把一项写进 `assets/posters/posters.json`；这个文件夹被 Git 忽略，因为封面和插图通常是别人的作品。公开模板用 *Decomposition of Light* 作为主海报，下面是五张历史上的科学版画。两组都共用房间的烘焙光照和白色的角胶带。[版画和来源](assets/posters-sample/SOURCES.txt)。
- 个人模式：上面这些私人文件（`assets/papers/`、`assets/resume/`、`assets/books/covers/`、`assets/photos/photos.json`、`assets/posters/posters.json`）只有在用 `?personal` 打开页面（比如 `http://localhost:5173/?personal`）或 `<html>` 标签带 `data-personal` 属性时才会读取。默认视图用模板的示例，即使你电脑上有私人素材。
- 音乐：仓库自带两张唱片，[The Open Goldberg Variations](https://opengoldbergvariations.org/) 的 A 面和 B 面（Kimiko Ishizaka 演奏的巴赫，以 CC0 发布；文件和制作方法在 `assets/records/`）。要放自己的音乐，把 mp3 文件放进 `assets/audio/`（被 Git 忽略，因为大多数音乐有版权），替换或扩充 `js/music-tracks.js` 里的列表（`id`、标题、艺术家、mp3 路径，以及唱片标签的颜色和文字；文件里有示例），唱机就能用了：房间加载后列表里的第一张自动播放，一首曲子放完会循环，默认音量 30%，所选的唱片和音量存在浏览器里，只有按下播放时才加载音频。黑胶音色会实时柔化高频，加一点嘶声和稀疏的爆豆声；文件本身不变。
- 新的电视画面：在 `js/tapes/` 里写一个模块，接口是 `mount({ ctx, width, height, tape }) → { frame(t, dt) }`，并在 `js/tapes/index.js` 里注册。

### Activity Almanac

打开 `?room=1#activity`，或者点书架旁的木制日历。选一个雕像切换数据源，选一块木片看那一天。按键 1–3 选择数据源，方向键选择日期。马克杯有自己的特写 `?room=1#mug`。

模板带一份标明了的 12 周示例。要在本地看你自己的用量，在 macOS 上登录好 GitHub CLI、开着 Agent HUD，运行 `python3 scripts/sync-activity.py`（日期按电脑的时区算；`--timezone Asia/Tokyo` 可以换成别的时区），然后打开 `?room=1&usage#activity`。再运行一次命令即可刷新。GitHub 提供每日贡献，Agent HUD 提供本地索引的输入加输出 token 数。灰色木片表示没有那段历史。被忽略的快照 `assets/activity-local/daily.json` 包含每日计数和时间戳，不会进入 Pages 构建。

## 代码结构

| 文件 | 用途 |
|---|---|
| `js/main.js` | 检查设备，加载 3D 版或文字版；生成导航栏；本地有论文、联系方式列表和封面列表时把它们换进来；在文字版里缩放论文 |
| `js/nav.js` | 导航栏：根据 `section[data-nav]` 元素生成；3D 版里调用场景的 `go()`（和点击物件同一个入口），文字版里用页内锚点；还没找到的项被锁住（模糊、点不了） |
| `js/achievements.js` | 成就：成就列表、角落里 Steam 风格的卡片、解锁导航项、在 localStorage 里记住解锁 |
| `js/content.js` | 从 HTML 里读出内容（介绍、菜单、作品、书、照片、联系方式） |
| `js/i18n.js` / `js/i18n/` | 界面语言：选定语言，每种语言一份界面字表，显示多语言内容里和界面一致的那份（`data-l10n`），当场切换 |
| `js/lang-picker.js` | 语言切换：房间底部那行的最后一项，以及文字版标题下面那一行 |
| `js/baked.js` | 加载烘焙好的场景（带进度）、光照贴图着色器、热区高亮、便签本贴花，并把录像带拆成能各自移动的物体 |
| `js/room.js` | 交互：镜头（绕电脑环绕、飞向物件）、拾取、路由、面板、录像带动画、电视字幕、灯光 |
| `js/grade.js` | 渲染和整体观感：场景通道（多重采样）带白平衡和景深，水平光条，然后是调色、暗角、锐化 / 柔化、噪点 / 颗粒和 VHS 效果，有好几套预设 |
| `js/pc.js` | 电脑屏幕：PC-98 冒险游戏的布局（场景窗口、指令窗口、消息框），分页和打字效果，键盘和鼠标，语言切换，屏保和菜单之间的切换 |
| `js/screensaver.js` / `js/pc-pixel.js` | 屏保动画（标题闪光、星星、窗户灯光、障碍灯、桂冠出现），以及屏幕和屏保共用的像素绘制工具：调色板、5 × 7 字母、阈值化成 16 点阵位图字体样子的系统文字、Bayer 溶解遮罩 |
| `js/papers.js` | 桌上的论文：整叠从桌上拿起、报纸展开、按装订方式翻页（报纸、掀起页角的订书钉、回形针）、切换文档、凑近阅读 |
| `js/sleeves.js` | 录像带封套：根据 `#work` 绘制；封套和带子合成一个盒子，补上封套敞开的顶部和指槽 |
| `js/tv.js` / `js/tapes/` | 电视和每盘带子的画面（画在 2D canvas 上，用作贴图）；`show.js` 播放分章节的节目，`anims.js` 放用代码画的动画 |
| `js/books.js` | 书架上的真书：封面（书脊和封面画在 canvas 上，或用真实封面）、悬停滑出、飞到访客面前、翻开成一本实时打光的书（左页是代表句和阅读状态，右页起是划线，放不下就接到后面的页，翻页时纸页会弯曲） |
| `js/photos.js` | 照片墙：软木板上的一层软木，钉着做旧的照片（图钉、阴影、卷角），可以拖动 |
| `js/music.js` / `js/turntable.js` / `js/vinyl-audio.js` / `js/music-tracks.js` | 唱片卡片和播放、转盘上旋转的唱片、黑胶音色、曲目列表 |
| `js/window-view.js` | 窗外的雨夜：两层城市全景（从数据图读取：偶尔亮灭的窗户、车流、障碍灯）、实时的天空（东京：被城市照成暖灰色的低矮雨云；旧的程序化城市：星星、绕天极转动的银河、月亮、飘动的云）和雨 |
| `js/deskcal.js` | 桌上的万年历：数字方块、星期滚筒和月份条转到今天的日期；点它会打乱 |
| `js/answering.js` | 桌子左端的答录机：闪烁的留言灯、把 `#messages` 播成字幕，以及嘀声和磁带嘶声（在浏览器里生成，没有音频文件） |
| `js/phone.js` | 转盘电话：在字幕区写留言，发送到 `#messages` 里的表单地址；用模板示例地址时是什么都不发的演示，没设地址时打开 Contact |
| `js/dial.js` | 电话的拨号盘（在 `blender/bake_room.py` 里单独拆出，`manifest.phone.wheel`）：拨一个数字时顺时针转到指挡，再以每秒十格的速度转回，每格嗒一声，像真的调速器一样 |
| `js/activity/` | 书架旁的 Activity Almanac（`board.js`：雕花木板、雕像和日期木片；`calendar.js`：十二周的示例数据，或者带 `?usage` 时的本地快照），以及马克杯上的热气（`steam.js`） |
| `js/sfx.js` / `js/sfx-synth.js` | 声音：窗外的雨和偶尔从屋檐滴下的水、一段安静的配乐、电视播放项目时的磁带嘶声和旁白，以及书（按每本书的重量缩放）、论文、照片、开关、录像带、日历和电脑菜单的短音效。每个音效先统一到相同的响度，背景声跟着你看的方向变：看电视时雨声和唱片退后，看窗户时雨声靠前。水滴声和录像机吞带的声音是在 `sfx-synth.js` 里合成的，不是录音。声音在第一次点击后才开始（浏览器不允许在那之前发声）；底部的 "Sound on / off" 链接会被记住。文件、它们的 CC0 来源和实测的混音见 [`assets/sfx/README.md`](assets/sfx/README.md) |
| `js/paint.js` | 便签本的纸页 |
| `blender/` | 渲染夜景、搭建房间并烘焙光照的 Python 脚本；`age_photos.py` / `age_poster.py` 给照片和墙上的海报做旧 |
| `blender/answering_prep.py` | 把扫描来的答录机重建成干净的外壳（扫描件的表面坑坑洼洼），再把扫描的颜色烘焙上去；下载模型之后、烘焙房间之前运行一次 |
| `blender/render_view.py` 及辅助脚本 | 窗外的风景：`plateau_prep.py` 转换 PLATEAU CityGML，`osm_city.py` 生成 OpenStreetMap 的建筑、道路和东京塔，`street_detail.py` 生成电线杆、树、庭院和店面，`window_atlas.py` / `sign_atlas.py` 制作立面照片和店招的图集，`postfx.py` 加泛光和 AgX 色调映射 |
| `assets/vendor/` | 第三方 3D 素材的列表（`credits.json`）和许可证说明 |
| `scripts/fetch_assets.mjs` | 把房间里用到的第三方原始文件下载到 `vendor-src/`（不在仓库里） |
| `scripts/fetch_city.mjs` | 把窗外风景用的城市数据（OpenStreetMap、PLATEAU、三张夜景照片）下载到 `vendor-src/`，并生成中间文件 |
| `scripts/credits_html.mjs` | 根据 `credits.json` 在 `index.html` 里生成致谢列表 |
| `scripts/render-papers.mjs` | 把 `#papers` 里每份文档的第一页截到 `output/papers-tex/`，作为桌上那叠纸的贴图（烘焙房间前运行） |
| `scripts/sync-activity.py` | 把你自己的每日 GitHub 贡献和 Codex / Claude token 数写进 `assets/activity-local/daily.json`（不在仓库里），给 Activity Almanac 用 |
| `scripts/make_screensaver.py` | 把屏保画进 `assets/screensaver/`：从窗口投影两张窗外全景（按照 `view.json` 里的 `turn` 和 `moon`），逐层重画成 320 × 240 的像素画，加上标题、副标题和桂冠（`--title`、`--subtitle`、`--no-badge`）；重新渲染窗外风景之后再跑一次 |
| `scripts/make_sample_tape.py` | 画 Unfog 示例带的画面（线框的应用截图，以及起雾 / 清晰的前后对比） |
| `scripts/render-sfx-synth.mjs` | 把 `js/sfx-synth.js` 合成的声音写成 WAV 文件，方便试听 |
| `scripts/serve.mjs` | 本地静态文件服务器（只绑定 localhost，只提供允许的文件类型） |

## 第三方素材

房间用了 29 个第三方素材：22 个来自 Sketchfab（CC BY 4.0，要求署名并注明改动），6 个来自 Poly Haven，还有一幅来自 Innerscene 3D Parts Library 的窗帘（后两者都是 CC0）。窗外的风景由地图数据和城市模型搭建：OpenStreetMap（© OpenStreetMap contributors，ODbL）、日本国土交通省 PLATEAU 的港区 3D 城市模型（日本政府标准利用规约 2.0 版，与 CC BY 4.0 兼容）、三张来自 Wikimedia Commons 的 CC0 夜景照片，以及用 Noto Sans CJK 写字的店招（SIL OFL，用的是 Blender 自带的那份；字体本身不再分发）。署名在网站的 `#credits` 下，文字版里也有。列表由 `node scripts/credits_html.mjs` 根据 `credits.json` 生成到 `index.html` 里；素材有变化时就重新运行一次（`npm test` 会检查它是不是最新的）。这些素材保留各自的许可证，不受仓库代码许可证的约束；见 [`assets/vendor/README.md`](assets/vendor/README.md)。原始文件不在仓库里，需要时重新下载：

音效和音乐都属于公有领域（CC0 1.0）：来源列在 [`assets/sfx/README.md`](assets/sfx/README.md) 和 [`assets/records/README.md`](assets/records/README.md) 里。Unfog 示例带的旁白是合成语音，用 hexgrad 的 [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) 生成（Apache 2.0，音色 `am_onyx`）；脚本、画面和项目都是为模板虚构的。

```bash
node scripts/fetch_assets.mjs
node scripts/fetch_city.mjs      # 窗外风景的数据（约 1.5 GB，之后还要处理几分钟）
```

烘焙脚本把烘焙物件的热区包围盒和镜头取景存进 `assets/baked/manifest.json`（`hotspots`、`views`、`tapes`、`books`、`photos`）。Activity 木板跟着书架的边界走，热气锚定在导出的咖啡液面上。在 Blender 里移动了烘焙物件，就再导出一次。

## 烘焙光照（Blender → 浏览器）

两步，都是不用打开 Blender 界面就能运行的 Python 脚本：

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/render_view.py -- --width 3840 --samples 64
```

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/bake_room.py -- --size 2048 --samples 1024
```

只改了不影响光照的东西（比如热区或镜头视角）时，加上 `--skip-bake 1` 跳过烘焙，几秒钟就能重新导出模型和 manifest：

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/bake_room.py -- --skip-bake 1
```

- **窗外的风景**（`blender/render_view.py` + `js/window-view.js`）：东京塔周边真实街区的雨夜，从麻布十番上空 70 m 处看出去，距东京塔 0.8 km，塔就在电脑右边一点。建筑来自日本国土交通省 PLATEAU 的港区 3D 城市模型（17,000 栋建筑，大多带真实的屋顶形状、实测高度、用途和层数，坐落在真实地形上），港区以外的来自 OpenStreetMap；道路按 OpenStreetMap 的车道数、桥梁和层级生成，所以首都高速跑在带护栏和桥墩的高架上。东京塔本身按真实轮廓用脚本建模：格构的塔腿、塔脚的拱、两个展望台、天线杆和红白相间的涂装，被橙色的泛光灯照亮。近处（约 280 m 以内）的窗户按每栋楼的用途和层高逐层绘制：办公楼层整层亮或整层暗，住宅按户点灯，冷暖光混杂，有些窗帘拉了一半；更远的立面则是从这一带的 CC0 夜景照片里裁下来的色块，所以远处的窗户看起来像拍出来的。镜头附近有带电线和路灯的电线杆、行道树、独栋住宅庭院里的小树，还有店面——挂着一排红灯笼和暖帘的居酒屋、带遮阳篷和绿植的咖啡馆、一家便利店——以及用 Noto Sans CJK 写字的突出式招牌和屋顶招牌。Cycles 把它渲染成两张局部全景（等距柱状投影，水平 ±80°，垂直 −40° 到 +55°，镜头怎么转都碰不到边缘），高动态范围；`postfx.py` 加上分层泛光和 AgX 色调映射，近景层以 1.5 倍分辨率渲染并锐化，让近处的细节比远处更清楚。一层放 250 m 以内的所有东西，另一层放其余部分，都是透明背景的 WebP，在浏览器里贴到以窗户为中心、半径 10 m 和 40 m 的两个球面上，鼠标移动时近景和远景会相对错动。每层都有一张半分辨率的数据图（按类别：每扇亮着的窗户一个随机值、车道、障碍灯），浏览器靠它让个别窗户亮灭、障碍灯闪烁。车灯单独绘制：`view.json` 存着每条车道的起点和终点，车子在所属层的球面上以真实的速度沿车道行驶，数据图告诉它这个方向是车道还是被建筑挡住了。天空在浏览器里实时绘制：被城市从下方照成暖灰色的低矮雨云，月亮藏在云后面；窗外还有几千条实例化的雨丝。另外只渲染一张平面图 `view_full.jpg`，用来在烘焙时照亮房间。`--osm ""` 可以换回以前那座带星空的程序化河畔城市。
- **房间**（`blender/bake_room.py`）：一间 3.3 × 3.0 m 的小书房，墙上是暖白色、亚麻纹理的墙纸。桌子后面，一扇 2.2 m 的白色格子窗（一个 Sketchfab 模型，装着一层淡淡的玻璃）以电脑为中心，从桌面上方不远处的石质窗台一直通到檐口，所以看不到窗顶。窗前是一张 1.5 m 的胡桃木书桌（5.5 cm 厚的桌面带斜边，右边三个抽屉、中间一个浅抽屉，都配黄铜拉手；木纹是烘焙时生成的 1024² 贴图，三块拼板，山形纹）。中间是一台米色的复古台式电脑（方形屏幕、窄边框，显示器放在卧式主机上，软驱里插着一张软盘，侧面贴着一张便利贴），前面是一把自制键盘，右边是鼠标。周围有：一盏立在两本旧书上的台灯，台灯前一个木制万年历（一个 Sketchfab 模型，页面会把它的数字方块、星期滚筒和月份条转到今天的日期），一个录像带架（四盘带子插在封套里），一个咖啡马克杯、眼镜、遥控器、便签本和笔筒，还有些杂物：一份折着的报纸横搭在两篇打印的论文上（一篇订着订书钉、贴着索引贴，一篇夹着回形针），以及桌子左端的一部黑色转盘电话，后面是一台米色答录机（它的留言就是 `#messages` 栏目）。书桌右边，一辆小推车上放着电视和录像机，斜着朝向镜头。左墙前，往前挪了一些、不正对书桌的地方，立着一个 2.3 m 的雕花木书柜（一个 Sketchfab 模型，底部一个抽屉，五层搁板），放着一排排旧精装书（也是 Sketchfab），按书单建模的真书，一台 8 mm 电影摄影机，几盒磁带和一小盆垂下来的绿萝；书柜另一头立着一盆龟背竹，前面地上还堆着一摞书。左后方的墙角，离开墙面立着一个画室画架（Sketchfab），上面是一个镀金画框（Poly Haven），里面是克劳德·莫奈的《日出·印象》（1872 年，公有领域）；悬停会显示画名。窗户右边挂着一幅用系带束起的灰橄榄色亚麻窗帘，配黄铜环；右墙上是餐边柜、唱机、一幅画、一个挂钟，挂钟下面是一块 90 cm 的软木板（照片墙）。开场镜头站在电脑前面绕着它转，电脑和窗户在画面中间，右边露出半台电视；视场角 34°，镜头不能上仰到天花板。向左转时，环绕中心也会滑向书柜：镜头经过墙角的那幅画，最后对着书柜；向右转会看到唱机。
- **四个光照层**被烘焙：环境光（月光、窗外的城市和电脑屏幕）、房间灯（落地灯、柜灯、沿窗户顶部的一道看不见的柔光，书柜上还有一道）、台灯和电视。开关灯和改变电视的颜色只改着色器里的系数，什么都不用重新计算。
- **渲染和整体观感**（`js/grade.js`），分几个通道。`CameraPass` 代替 RenderPass：把场景渲染进 4× 多重采样的 HDR 缓冲，然后在线性光里做白平衡和景深（薄透镜模型：焦距由视场角和 24 mm 的胶片高度推出，对焦距离跟着镜头看的物件走，切换时慢慢拉焦；单次螺旋采样，模糊大的地方读 mipmap，于是灯光变成散景）。五级泛光（UnrealBloomPass）可以分别着色；橙红色的最外一级就是胶片的光晕（halation）。`StreakPass` 像变形宽银幕镜头那样把小而亮的灯水平拉长：高光缩到四分之一，只在水平方向模糊四次，再加回去。`GradePass` 在色调映射之后运行，负责调色、暗角 / 自然的镜头衰减（cos⁴）、锐化 / 柔化、色差、传感器噪点 / 胶片颗粒，以及 VHS 观感的扫描线。默认是 `cinema`（ACES，带橙红光晕的暖色泛光，小亮灯的水平光条，略偏青的暗部和偏暖的高光，轻微的 f/4 景深，细颗粒）；`?look=<name>` 选别的（`none` 原样渲染 / `real` 写实相机 / `film` 暖色胶片 / `cine` 夜景胶片 / `vhs` VHS 录像带 / `polaroid` 褪色相纸 / `lofi` 深夜 lo-fi），`?looks` 在左下角显示一排按钮，可以实时切换。所有参数都在 `LOOKS` 里，每种观感还可以改泛光和光晕的颜色、光条、色调映射和光圈。
- **热区**：建模时，`with hot('about'):` 给属于电脑的面打上标记，导出时根据这些标记算出紧贴的包围盒（可以绕竖轴旋转，以贴合斜放的便签本）。在浏览器里，射线第一个击中的面落在哪个盒子里，点的就是哪个；高亮也是在着色器里根据这个盒子算的，不需要额外的几何体。
- **书架上的真书**：烘焙脚本从 `index.html` 读取书单，按尺寸给每本书建模（精装书的封板比书页宽出一点），把封面 UV 横向排成 [封底 | 书脊 | 封面]，再由页面把封面画上去。manifest 的 `books` 存着每本书的位置和尺寸，`photos` 存着软木板表面的位置和朝向。
- **共享尺寸**在 `blender/shared.py` 里（窗户尺寸、桌子高度、月亮方向、窗外风景的参数）。

在 Apple M5（10 核 GPU）上实测：东京风景（远景层 3840×2280，近景层 5760×3420，64 采样）连同搭建场景、数据图和平面图大约 7 分钟；以 2048²、1024 采样烘焙房间的四个光照层大约 1 分钟。

## 调试

- 页面暴露了 `window.__room`；导航点击也走 `__room.go(id)`。`__room.go('work')` 切换视角，`__room.tick(dt)` 手动推进一帧（浏览器会放慢后台标签页里的动画），`__room.hoverAt(x, y)` / `clickAt(x, y)` 模拟鼠标。
- 成就：`window.__achievements`。`__achievements.reset()` 清除解锁记录（重新加载后导航栏会再次锁上），`__achievements.unlock('photos')` 直接解锁一项。

## 关于这个仓库

仓库里的名字、简历、作品、书单、照片和联系方式都是示例。真实的简历和联系方式、真实的书封面、个人照片、你自己的音乐以及第三方原始下载都不在仓库里（见 `.gitignore`），可以只留在你自己的电脑上。Blender 脚本保持可编辑，图片和模型里的本地路径元数据已经去掉。发布前检查过哪些东西，列在[发布检查清单](docs/PUBLICATION.md)里；GitHub Pages 的设置见 [docs/PAGES.md](docs/PAGES.md)。

代码以 [MIT 许可证](LICENSE)发布。第三方 3D 素材保留各自的许可证（CC BY 4.0 / CC0 1.0，见上面的“第三方素材”），字体采用 SIL OFL；两者都不受 MIT 许可证的约束。

## 下一步

1. 雨：窗外的雨丝和水面的涟漪已经有了；玻璃上的雨滴和带反射的湿街道还没做。
2. 模型压缩（Meshopt）和 AVIF / KTX2 贴图，把 13 MB 的下载量降下来。
