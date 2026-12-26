# 造梦师 · 房主创作台

**指向万物，开口造梦**

「造梦师」是珠海一中的独立联机模式。每间房有自己的玩法、NPC、地形、进度和发布历史，使用校园漫游的地图和移动控制。天空、目标和剧情随房主发布的规则变化。校园防线与生化大逃亡仍按原有规则运行。

## 第一次造梦

1. 按[本地启动说明](../README.md#本地启动)运行游戏。在同一浏览器、同一站点登录[管理后台](http://127.0.0.1:4173/admin)。首次登录先改密并重新登录。刷新游戏，在首页选「造梦师」，或直达[本机梦境大厅](http://127.0.0.1:4173/?room=4)。
2. 填写可选的梦境名，点「创建梦境」。勾选「允许其他管理员加入」后，其他已登录的管理员就能从列表进入。每房最多 6 人，梦境独立上限为 10 间。
3. 进场后，房主会见到星灵**小愿**。点「说出我的愿望」进入创作台，或选「先四处看看」。之后可点「找小愿」、按 `F2`，或连按两次 `Esc` 从菜单打开创作台。
4. 已配置模型时，默认进入「AI 对话」。试着发送「让校园下起星雨。十秒后让大家选择天亮或继续做梦，分别给一个结局。」无需先选楼。还没接入模型时，可直接试用下方的[手动脚本](#可直接试玩的脚本)。
5. 先别发布，继续说「改成五秒，继续做梦时飘起雪花」。检查草稿预览中的时间、选项和效果，点击「确认发布到当前房间」。按 `Esc` 回到校园。打开创作台期间游戏和计时仍会继续。
6. 出现选项时，任何队员都可点按钮或按对应的数字键 `5` 至 `8`。服务器采用全房第一个有效选择。要换房或离开，可连按两次 `Esc` 选择「更换梦境」或「返回主页」。

**只有房主能编辑和发布。** 邀请链接不会授予管理员身份。退出后台、改密或登录过期后，失效会话会被移出梦境。请在同一站点重新登录并刷新游戏。房主断线后有 30 秒重连宽限期，随后可由在场成员接任。离房会清除房主的未发布草稿与对话，已发布玩法继续随房间运行。

## 魔法棒如何指向「这里」

- 用鼠标双击地面、建筑表面、已造的平台、装饰物或梦境 NPC。触屏上请快速连点同一位置两次。单击场景不会唤起小愿，拖动仍可转动视角。
- 锁定鼠标时，将画面中央的准星对准目标再双击。也可直接按 `Q` 指向画面中心。
- 在 AI 对话模式下，命中后会弹出小愿的输入框。点「展开对话」查看完整创作台。检查「指向」标签，选错时点 `×` 取消。指向目标本身不会调用模型。发送时可以说「从这个点向北搭一座宽 5 米、长 30 米、升高 9 米的玻璃斜坡，在尽头接一座草地浮岛」。
- 客户端射线最远 150 米。服务器检查目标与玩家距离不超过 160 米，并检查所选平台、装饰物或 NPC 是否仍在房间。目标失效时，走近后重新指向。模型名可能不准确，请核对预览。
- 原地图的命中点可用作新地形起点。现有建筑、墙体与地图网格保持原样。NPC 按组生成和移除，选中其中一名时要留意对同组其他角色的影响。当前 NPC 为待机角色，剧情交互可使用按钮。

## 和小愿一起完善想法

可以先问「这里适合什么故事？」准备动手时，告诉小愿「帮我创建」或「修改这份草稿」。每次 AI 输入最多 1,000 字。

缺少关键信息时，小愿会主动追问，每次只问一个问题。例如，你说「玩家进楼时生成 5 名向导」，但还没选定地点，小愿可能会问「想在哪栋楼的哪一层遇到向导？」

点一条建议填入输入框，按需修改后发送，也可以直接回答「厚德楼①一层」。**追问期间原有草稿会保留**，无需重写整段要求。

### 查看每轮流程

在创作台展开这一轮的流程概要，可以查看本次带入了哪些场景信息和历史对话概况、模型请求与回复的状态、脚本校验结果，以及校验失败后是否请求了修复。房主确认发布后，还可以查看发布结果。概要仅向房主展示，不显示密钥或原始请求。

小愿构思回复、生成预览或发布玩法时，界面会持续显示当前处理状态。按 `Esc` 关闭创作台后，游戏画面仍会显示状态，操作会继续。点状态条或按 `F2` 可回到创作台。小愿等待你回答、草稿尚未发布或请求失败时，画面上会持续提醒你还有未完成的操作。

## 草稿、发布与回滚

- 对话优先修改未发布草稿。没有草稿时，以当前运行的版本为基础。纯讨论和生成失败都会保留已有草稿。「放弃草稿并清空对话」只清理编辑内容。
- 「本地探索模板」和「手动输入 JSON」无需模型。模板使用 SDK 1，选择厚德楼①一层，输入「首次进入时生成 5 名幸存者，全队探索 3 个房间」。队员进入任意办公室后，5 人分散出现在本层各室内空间，队伍进度变为 1/3。同一间办公室只计一次，走廊不计。直接粘贴完整 JSON 也会跳过模型。
- 房主确认后，服务器在下一次房间更新时切换版本。SDK 2 的变量声明与规则结构一致时可保留进度，例如只改标题或动作的 `text`。替换事件、改变地形参数或重排规则通常会重新开始。SDK 1 在同地点、同事件与区域筛选、同动作类型和顺序下可调整人数或目标数。以发布前提示为准。
- 「停用玩法」清除当前扩展效果。点击「回滚至 v…」可恢复上一个版本，最多保留 10 份历史。兼容的手动回滚沿用最新进度，其他回滚恢复目标版本的快照。执行异常时自动恢复上一份快照，无历史则停用。
- 空房通常保留 10 分钟。房间被回收或服务进程重启后，本局进度释放。想保留作品，可从「查看完整脚本」复制 JSON。服务端在 `server/extensions.sqlite3` 异步记录发布、停用和回滚，写入时清理超过 30 天的记录，归档不自动恢复对局。

### 查看场景前后对照图

房主发布、停用或回滚玩法时，游戏内相机会在应用场景变更前后各拍一组正面、侧面和俯视图，共 6 张。相机单独渲染游戏场景，不截取用户屏幕、聊天或其他玩家。房主的创作台只显示本次房间最新一组对照图。拍摄失败不影响玩法生效。

服务器会另存一份对照图用于[排查问题](#调试与导出对照图)。房主可在变更前取消勾选「保存场景变更前后对照图」，关闭拍摄和上传。

## 可直接试玩的脚本

在「手动输入 JSON」中粘贴以下 SDK 2 脚本并生成预览。发布后，校园进入星夜，五秒后所有人看到两个选择。可在两次试玩间停用再重新发布，分别验证结局。

```json
{
  "sdk": "2",
  "title": "星雨之后",
  "vars": {},
  "rules": [
    {"when":"room.start","actions":[
      {"type":"atmosphere","light":"night","weather":"stars"},
      {"type":"objective","text":"等第一颗星落下，和同伴一起决定天色。"},
      {"type":"timer.start","timer":"落星","seconds":5}
    ]},
    {"when":"timer","timer":"落星","actions":[
      {"type":"choices","options":[{"id":"醒来","text":"迎接天亮"},{"id":"留梦","text":"继续做梦"}]}
    ]},
    {"when":"player.choice","choice":"醒来","actions":[
      {"type":"atmosphere","light":"normal","weather":"clear"},
      {"type":"finish","text":"晨光落在了教学楼上。"}
    ]},
    {"when":"player.choice","choice":"留梦","actions":[
      {"type":"atmosphere","light":"dream","weather":"snow"},
      {"type":"finish","text":"星光变成了雪，落满整个校园。"}
    ]}
  ]
}
```

### SDK 2 规则

每份脚本有 `sdk`、`title`、`vars` 和 `rules`。标题最多 32 字，最多 16 个整数变量，初始值和运算结果在 −999999 到 999999 之间。标识符可用汉字、字母、数字、下划线，长度 1 至 24。每份脚本包含 1 至 24 条规则，每条有 1 至 8 个动作。

每条规则默认全房触发一次，可设 `"repeat": true`。同一事件按规则顺序执行，后面的条件可读到前面的修改。`"if":[{"var":"星光","op":">=","value":3}]` 表示已声明变量「星光」至少为 3。每条最多 8 个条件，全部满足才执行。支持 `==`、`!=`、`>`、`>=`、`<`、`<=`。

| 事件 `when` | 触发条件 |
| --- | --- |
| `room.start` | 新玩法启用 |
| `player.enter`、`player.leave`、`player.death` | 加入、离开或阵亡事件。启动时也会检查现有成员 |
| `building.enter`、`zone.enter`、`zone.leave` | 进入指定楼层的已标注室内空间、进入或离开具体房间。必填 `building` 字符串和 `floor` 整数，`zone` 为可选的层内序号，从 1 开始 |
| `timer`、`player.choice` | 对应 `timer` 到期、对应 `choice` 选项被选中 |

| 动作 `type` | 参数与效果 |
| --- | --- |
| `set`、`add` | `var`、`value`，赋值或增减 |
| `timer.start`、`timer.cancel` | `timer` 为名称，启动需 `seconds` 1 至 600 秒。最多 8 个不同计时器 |
| `npc.spawn`、`npc.remove` | 按 `group` 管理。生成需 `building`、`floor`、`count`，可选 `zone`、`name`。同组覆盖，各组最大人数之和不超过 30。还受实际出生点限制，每间最多 4 人 |
| `atmosphere` | `light` 可用 normal、night、sunset、dream。`weather` 可用 clear、stars、snow、rain、fireflies |
| `choices` | `options` 最多 4 项，每项有唯一 `id` 与最多 20 字的 `text`，空数组收起选项 |
| `ui.broadcast`、`objective`、`finish` | 全房通知、当前目标、结局。单行 `text` 最多 80 字，可引用 `{变量名}`。目标可附建筑与楼层、可选房间序号。结局立即结束规则并清除计时器与选项 |
| `terrain.create`、`terrain.remove` | 创建平台或按 `id` 移除本脚本声明的平台 |
| `object.create`、`object.remove` | 创建或按 `id` 移除立体装饰物。同编号重复创建会覆盖，每份脚本最多 8 个物体编号 |

### 立体装饰物

告诉小愿「在创美泉放一个五米高、会冒泡的便便」，或把下方动作放入 `room.start` 的 `actions`。发布后到创美泉查看。用魔法棒选中它，再说「改成三米高，关掉气泡」，编辑时保留原来的 `id` 和 `origin`。

```json
{"type":"object.create","id":"泡泡便便","kind":"poop","height":5,"bubbles":true,"origin":"fountain"}
```

创建时所有字段都必填。当前仅支持 `kind: "poop"`，不可加载自定义模型。`height` 为 1 至 12 的整数，单位是米。`bubbles` 为布尔值。放置点 `origin` 可选 `fountain`（创美泉）、`target`（魔法棒命中点）或 `here`（发布时房主前方约 8 米）。若要在后续事件中移除它，使用 `{"type":"object.remove","id":"泡泡便便"}`。

### 可行走地形

将下方动作放在 `room.start` 的 `actions` 中，站在开阔处发布。平台是单向可行走表面，没有侧墙，允许从下面穿过。预览不检查与原建筑的所有相交情况。移除脚下的平台可能使角色掉落。

```json
[
  {"type":"terrain.create","id":"云梯","shape":"ramp","origin":"here","direction":"north","length":30,"width":5,"rise":9,"material":"glass"},
  {"type":"terrain.create","id":"花园","shape":"island","origin":"云梯","direction":"north","length":14,"width":14,"rise":0,"material":"grass"}
]
```

- 每个梦境最多 12 个平台编号。`origin` 可用 `here`（新玩法发布时房主所在位置）、`target`（服务器已记录的魔法棒命中点）或另一个平台编号（接到末端）。同一份脚本共用一个魔杖起点。重新指向地图并发布会改变引用该起点的平台，指向已有平台进行编辑时会保留原起点。先创建起点平台，禁止循环引用。`here`、`target` 是保留名。
- `shape` 取 bridge、ramp 或 island。`direction` 取 forward、north、south、east 或 west。`material` 取 stone、grass、glass 或 ice。
- 长、宽、高差均为整数米。长度 2 至 80，宽度 2 至 32。平桥与浮岛高差为 0，斜坡最高可升高 `min(24, floor(length / 3))` 米。平台边界须在水平坐标绝对值小于 6,400 米、高度 −655 至 655 米的范围内。

## 服务端配置与隔离

- 本机服务自动检测 `~/ai-project/ai-game-ds-sk`，也可用 `WORLD_AGENT_KEY_FILE` 指定路径，设为空字符串关闭自动检测。密钥文件放在仓库和静态目录外，仅含一行密钥，建议只允许服务端用户读取。
- 默认仅本机直连可使用文件中的 DeepSeek 密钥。开放给远端管理员需显式配置 `WORLD_AGENT_KEY_FILE` 与 `WORLD_AGENT_REMOTE_ADMIN=1`。文件凭据仅用于 `https://api.deepseek.com/chat/completions`，模型名 `deepseek-flash`，禁止请求重定向。
- 自定义兼容接口需同时设置 `WORLD_AGENT_URL` 和 `WORLD_AGENT_MODEL`，可选 `WORLD_AGENT_KEY`。三者中任一非空都会关闭本机密钥文件发现。兼容服务需在 `choices[0].message.content` 返回含 `answer`、`suggestions` 和 `script` 的 JSON 字符串，纯讨论时 `script` 为 `null`。
- AI 请求会产生 API 用量。模型接收本轮输入、最近最多 12 条消息、当前草稿或已发布脚本、地图目录、已识别区域、选中目标摘要和对局状态。请勿输入隐私信息。单次模型请求超时 40 秒、响应上限 64 KiB。内容校验失败时最多额外请求一次修复。
- [脚本解释器](../server/extensions/logic.py)只支持白名单动作，不能访问文件、网络或运行系统命令。运行时与游戏共用 Python 进程，每房独立持有状态。SDK 2 每轮最多 384 个动作、8 条广播，处理后检查 5 毫秒线程 CPU 预算。SDK 1 检查 2 毫秒预算。这里没有独立进程的硬内存上限。

### 调试与导出对照图

在服务端 `campus` 日志中搜索 `dream_debug` 前缀，按 `instance` 和 `turn` 串起同一轮的请求、修复与发布。预览的 `expected` 统计脚本声明的物体，也包含等待事件触发的物体。发布的 `actual` 统计当前已生成的物体。客户端回报的 `match` 表示装饰物和平台的显示数量是否与服务端一致。诊断日志不记录对话、脚本原文、坐标或密钥。

对照图按房间号、房间实例和修订号存入私有调试库 `server/extensions.sqlite3.captures`。保留期为 7 天，全库最多 128 组。可在服务器项目根目录使用项目的 Python 环境导出最近一组匹配的图片。

```sh
python -m server.extensions.captures 123456
```

将 `123456` 换成六位房间号。可追加 `--revision N` 指定修订号，或用 `--instance ID` 区分复用同一房间号的不同对局。两个选项可同时使用。命令会打印保存 6 张 JPEG 的私有临时目录，排查后请自行删除导出的副本。

## 联机协议与验证

`GET /api/rooms` 返回 `canCreateAI` 和 `dreamMaxRooms`。梦境的 `modeId` 为 `dream`。`?room=4` 指向大厅，`?room=六位房间号` 用于邀请。只有登录有效的管理员能在列表中看到梦境并进入。

复用 `/campus/ws`。发送 `["room_create",名称,"dream",是否公开]` 或 `["room_join",房间号]` 预留席位，收到 `room_created` 或 `room_hint` 后按原协议 `join`。进房通过 `ext_init` 取得快照、目录、模型可用性和模型名。后续命令格式为 `[命令,instance,revision,参数]`，实例与修订号取自服务器最新快照。

| 命令 | 参数及回应 |
| --- | --- |
| `ext_chat` | `{text,target?}`。目标含 `point`、`label`、`npc`、`terrain`，选中装饰物时附带 `object` 编号。返回 `ext_reply` 或带令牌的 `ext_preview` |
| `ext_preview` | 手动 `{script}` 或本地模板 `{text,building,floor,model:false}` |
| `ext_clear` | `null`，返回 `ext_cleared` |
| `ext_publish` | 当前草稿令牌。服务器再次确认房主、连接与修订号 |
| `ext_disable`、`ext_rollback` | `null`。与发布一样，在房间更新时生效并广播 `ext_state` |
| `ext_render` | 房主回报 `{props,terrain,status}`。只接收每个修订号首份有效报告，无响应，不改变游戏状态。关闭拍摄时仍回报显示数量和状态 |
| `ext_choice` | 任意在场成员可发送 `{id:choiceId,option:选项的字符串ID}`。过期或重复选择无效 |

服务器仅向房主发送 `ext_progress` 进度消息。客户端收到进度后继续等待本轮结果。普通讨论返回 `["ext_reply",roomId,revision,answer,suggestions]`，追问时末尾追加 `true`，即 `["ext_reply",roomId,revision,answer,suggestions,true]`。两种回复都保留当前草稿和令牌，只有收到新的 `ext_preview` 才替换草稿。

[服务端适配器](../server/extensions/bridge.py)与[创作台](../site/dream-studio.js)负责上述消息。每房同一时间处理一次生成，AI 对话间隔至少 1 秒。失败会返回 `ext_error`。模拟仅验证有限的事件路径，建议用两个管理员会话分别测试选项、晚加入同步、回滚和另一间房的隔离。

在项目根目录运行下列测试。测试使用模拟模型和临时数据库，无需实际密钥。更新一中导航后，按[地图维护说明](maps.md)重新导出 [world.json](../maps/zh1z/world.json)，再验证出生点和室内触发区域。

```sh
.venv/bin/python -B -m unittest discover -s tests -p 'test_extensions.py' -q
.venv/bin/python -B -m unittest discover -s tests -p 'test_conversation.py' -q
.venv/bin/python -B -m unittest discover -s tests -p 'test_logic.py' -q
node tests/dream-studio.cjs
node tests/dream-terrain.cjs
node tests/dream-props.cjs
node tests/dream-cameras.cjs
```
