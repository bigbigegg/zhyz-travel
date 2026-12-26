# 觉醒吧，我的重炮

**浏览器 3D 联机校园游戏**　·　[选玩法](#怎么玩)　·　[看地图](#校园地图与鸣谢)　·　[本地启动](#本地启动)　·　[反馈](#使用声明与联系)　·　[支持开发](#支持开发)

<img src="site/maps/awakening-blue-v3.webp" width="620" alt="觉醒吧，我的重炮 · 校园防线与生化大逃亡">

2126 年，停了整整一百年的校钟突然响了。你和同学赶回校园，发现图书馆前已经架起机枪，操场上空裂开了一道口子。

今晚是把最后一座炮塔放在楼梯口，还是给自己换一把 RPG？要是整队只剩你一个人，能撑到下一次铃响吗？

## 怎么玩

用**电脑横屏、键盘和鼠标**进入合作模式。两种玩法都支持 **1–6 人**，一个人也能开房练习。

| 玩法 | 如何过关 | 第一次玩可以这样做 |
| --- | --- | --- |
| **校园防线 2126** | 守住水晶，清完一波继续下一波。每 5 波迎战巨型首领。 | 按 `M` 看来袭路线，用工事金在路口架塔。瞄准附近的固定机枪按 `K` 接管，短点射让枪管有时间降温。 |
| **生化大逃亡** | 每波 5 分钟，至少一人活到倒计时结束，全队就能满血归队。全灭则本局结束。 | 先在出生点整备，再和队友一起移动。怪物会从附近出现并跳跃追击，在一中还能沿楼梯追上天桥。落地才能再次跳跃，无法蹬墙或空中冲刺。在夜雾里听叫声判断方位。遇到叠人墙的感染者，优先攻击底层。 |

**手机与电脑**均可在七所校园中选择自由漫游或僵尸模式。每所校园各有一个漫游房和一个僵尸房，与朋友选择相同玩法和地图就能相遇。**自由漫游**可以逛校园、组队探索，珠海一中还可以找金币、打篮球、偶遇散步的同学。**僵尸模式**里可以挥剑、蹬墙，和同学一起对付四种「姜诗」。

### 和同学开一局

1. 阅读使用声明，选一个合作模式。按校名或城市搜索地图，查看目标位置和预计下载量。
2. 填房间名，保留「允许他人加入」，点击「创建并进入」。同学在相同模式的房间列表里按名字加入。想独自练习可以取消勾选。
3. 看简报、选形象。进场后先找绿色弹药箱，再按 `G` 开波。连续按两次 `Esc` 可打开菜单、设置键位或返回主页。

开局有 M4A1、USP、战术刀和两枚手雷。**个人军费**用来买枪和升级，**工事金**由防守队伍共用。弹药免费补给，出发前记得装满。大逃亡中途阵亡后要等队友撑过这一波，重新连接也不会提前复活。

<details>
<summary><strong>展开合作模式默认键位</strong></summary>

| 操作 | 默认键位 |
| --- | --- |
| 移动、跳跃、加速或空中冲刺（大逃亡仅加速跑） | `W A S D`、空格、`Shift` |
| 开火、瞄准、换弹 | 鼠标左键、右键、`R`。狙击枪点按右键切换开镜 |
| 主武器、副武器、近战、手雷 | `1`、`2`、`3`、`4`。连按 `1` 轮换三把主武器，手雷按住左键准备、松开投掷 |
| 循环切换武器、正面护盾 | 滚轮或 `Q`、`E`。面向来袭方向，最多格挡 5 秒 |
| 商店、免费补给 | 基地或出生点附近按 `B`，靠近弹药箱按 `T` 补齐弹匣、备弹和手雷 |
| 视角、大地图、队友和战绩 | `C` 切换第一或第三人称，`M` 展开或收起地图，按住 `Tab` 查看战绩 |
| 防线专用 | `I` 查看敌情，`F` 前往前线，`H` 回防，`T` 开宝箱，`Z` 使用奖励 |
| 工事维护 | 靠近并瞄准设施，按 `U` 升级、`Y` 修理、`O` 移动或 `X` 拆除，具体看屏幕提示 |

</details>

### 造梦师（管理员专属）

**指向万物，开口造梦**

「造梦师」是珠海一中的独立联机模式，支持电脑和手机。所有参与者都要先在游戏站点的 `/admin` 登录。刷新首页，选「造梦师」→「创建梦境」。只有房主能编辑、发布和回滚。

**免模型试玩**　房主点「找小愿」或按 `F2`，选择「预览示例 · 厚德楼① · 丧尸探索」。确认发布后，走进一层的任一办公室。首批 5 名感染者会在本层出现，在各自房间内追击。全队探索 3 间不同办公室即可停刷清场，首间也算。想加快节奏，切换到对话，发送「改为每 30 秒刷新」，核对草稿后再发布。

**让保安迎接同学**　没有草稿时点击 **预览「二饭堂门廊保安」**，核对造型、地点与台词，确认发布。回到校园点「前往二饭堂门廊」，走到保安 4 米内，全房就会看到问候字幕。离开范围再走近可以重听。这个[守卫示例](guides/extensions.md#二饭堂门廊保安)也无需对话模型。接入模型后，可双击地面指定角色落点，或双击角色请小愿只换制服、保留本局进度。

**自己创作**　在「梦境清单」里切换已发布版本和草稿，按[十类能力](guides/extensions.md#造梦边界)查看实体、时钟和关联规则。点击示例只会填入输入框。接入模型后还可以双击地面，告诉小愿「在这里造一颗会旋转的紫色星球，有人靠近到 5 米内时下起星雨」。未接入模型时可以用本地对话创建丧尸探索，或[导入世界和补丁](guides/extensions.md#导入世界和补丁)。

**数据与费用**　AI 对话可能向模型发送输入、脚本及场景摘要。启用角色配音后，试听或事件播放可能将台词发送至阿里云百炼并产生费用。游戏内场景对照图默认上传到服务器私有调试库，可在变更前取消勾选。详见[玩法指南](guides/extensions.md)和[服务端配置](guides/extensions.md#服务端配置与隔离)。

## 校园地图与鸣谢

| 中山大学东校园 | 华南理工大学 | 广州大学 · 大学城校区 | 浙江大学 |
| :---: | :---: | :---: | :---: |
| ![中大东校园](site/maps/east-full-v2.webp) | ![华工大学城校区](site/maps/scut-full-v2.webp) | ![广州大学主战区](site/maps/gzhu-full-v2.webp) | ![浙大紫金港校区](site/maps/zju-full-v2.webp) |

感谢以下 GitHub 项目的作者、校友和地图贡献者。点击项目名可以查看原始场景及制作过程。两种合作模式共用选图大厅，房主建房时确定地图。末日主题目前仅在珠海一中提供。

| 地图 | 防线守点 | 参考项目 |
| --- | --- | --- |
| 珠海一中 | 三拱内院 | [revalue-o/zh1z-campus](https://github.com/revalue-o/zh1z-campus) |
| 珠海二中 | 中心广场 | [MiaoYoH/zh2z-campus](https://github.com/MiaoYoH/zh2z-campus) |
| 中山大学珠海校区 | 公共教学楼东侧草坪 | [lichh53/sysu-zhuhai-3d](https://github.com/lichh53/sysu-zhuhai-3d) |
| 中山大学东校园 | 图书馆前广场 | [xy3xy3/sysueast-blender](https://github.com/xy3xy3/sysueast-blender) |
| 华南理工大学大学城校区 | 中心广场 | [Geezer565/scut-campus-walk](https://github.com/Geezer565/scut-campus-walk) |
| 广州大学 · 大学城校区 | 广州大学图书馆南广场 | [RenardYu/gzhu-3d](https://github.com/RenardYu/gzhu-3d) |
| 浙江大学紫金港校区 | 主图书馆南广场 | [ZJU-LAPUTA/zju-laputa-campus](https://github.com/ZJU-LAPUTA/zju-laputa-campus) |

**选图建议**　大厅按校园完整度、场景细节和可进入空间综合评出 8–10 分。评分是当前版本的编辑推荐，最高分会自动标注。想走楼梯、探索连廊和教学楼，推荐珠海一中。喜欢远距离转移，可以尝试浙大紫金港。

**地图范围**　[中大东校园](maps/east/README.md)采用上游完整 Web 场景。华工直接使用原有 869 个区块。浙大保留原版校园地标和路网。[广州大学](maps/gzhu/README.md)覆盖大学城校区，广州大学城全岛待接入。各地图沿用上游实际覆盖范围，游戏中的碰撞、光照和室内开放程度存在差异，请勿用于现实导航。

**数据和许可**　部分校园底图来自 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，相关衍生地图数据按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。一中保留[上游 MIT 许可](maps/zh1z/LICENSE)。华工模型由 Geezer565《云游华园》提供，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用原始模型并适配材质，详见[华工来源说明](maps/scut/README.md)。公开仓库中的模型、贴图和数据各有权利归属，再分发前请核实相应许可。

## 本地启动

准备 Python 3.11 或更新版本。从仓库根目录运行以下命令即可启动本机服务，无需先安装 Node.js。首次体验建议选**珠海一中原版校园**，地图已随仓库提供。

**macOS / Linux**

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r server/requirements.txt
.venv/bin/python server/app.py --host 127.0.0.1 --port 4173
```

打开 [http://127.0.0.1:4173](http://127.0.0.1:4173)。要让同一局域网的同学加入，把启动命令中的 `127.0.0.1` 改为 `0.0.0.0`，同学通过你电脑的局域网 IP 和端口访问。

**Windows**　安装带 `py` 启动器的 Python，双击 [start.cmd](start.cmd)。默认开放局域网访问，本机打开 [http://localhost/](http://localhost/)。如 80 端口已被占用，可在命令提示符运行 `set PORT=4173` 后运行 `start.cmd`。

中大珠海、中大东校园、华工、广州大学和浙大需要额外准备模型文件。详见[模型准备与地图维护](guides/maps.md)和[部署、联机与管理后台](guides/operations.md)。

## 动作音效素材

以下录音按 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 使用，经过截取、变速、均衡和混音。

- [Kenney RPG Sounds](https://github.com/iwenzhou/kenney/tree/master/Audio%20%28295%20files%29/RPG%20sounds%20%2850%20sounds%29) 的 cloth1–3、knifeSlice、knifeSlice2、chop 和 drawKnife2
- PyranoStudios 的 [Air Whoosh](https://opengameart.org/content/air-whoosh)
- SketchMan3 的 [Wind Whoosh Loop](https://opengameart.org/content/wind-whoosh-loop)
- rubberduck 的 [50 CC0 Sci-Fi SFX](https://opengameart.org/content/50-cc0-sci-fi-sfx)

工事音效由现有动作与枪械录音混制。合作模式的部分简报、进攻路线播报和倒计时由[阿里云百炼](https://help.aliyun.com/zh/model-studio/token-plan-speech-synthesis)的 `qwen-audio-3.0-tts-plus` 和 `longanlufeng` 音色预先合成，再混入无线电噪声。这些播报在游戏中直接播放预制录音。

## 使用声明与联系

**联系人**　重炮

《觉醒吧，我的重炮》是非商业校园二创项目，仅供个人学习、技术研究与内部测试，与各校官方无关。请文明交流，保护他人隐私，勿在现实中模仿游戏内的战斗行为。请勿将本项目用于商业用途。第三方素材仍适用各自许可。

- **维护者邮箱**　[478072373@qq.com](mailto:478072373@qq.com)　如发现侵权或署名遗漏，请提供素材位置及相关说明，方便及时核实处理。
- **GitHub 仓库**　[https://github.com/bigbigegg/zhyz-travel](https://github.com/bigbigegg/zhyz-travel)
- **问题反馈**　[提交 Issue](https://github.com/bigbigegg/zhyz-travel/issues) 时，附上版本号、模式、地图、浏览器和复现步骤。请遮挡聊天内容、个人信息和带签名的资源链接。

## 支持开发

如果你和同学玩得开心，欢迎请我买点 AI Token，继续做地图、调手感。打赏全凭自愿，不影响游戏体验，也不会解锁额外道具或权益。

<details>
<summary>微信打赏 · 点击展开收款码</summary>

<img src="site/support-wechat.jpg" width="280" alt="微信打赏收款码">

[打开收款码原图](site/support-wechat.jpg) · 手机可长按图片保存

</details>
