# 部署、联机与管理后台

[本地启动](../README.md#本地启动) · [模型准备与地图维护](maps.md)

## 进程与网络

Python 3.11+ 运行 [server/app.py](../server/app.py)，依赖见 [server/requirements.txt](../server/requirements.txt)。该进程同时提供静态站点、管理后台、HTTP API 和 WebSocket。直接启动脚本默认端口为 4173，Windows 的 [start.cmd](../start.cmd) 默认端口为 80。可用 `--host`、`--port` 或环境变量 `HOST`、`PORT` 覆盖。

局域网内可运行以下命令。客户端通过服务端电脑的局域网地址访问。使用反向代理时，需要将 `/campus/ws` 的升级请求转交给同一服务进程。房间状态在进程内维护。

```sh
.venv/bin/python server/app.py --host 0.0.0.0 --port 4173
```

- `GET /api/rooms` 返回当前房间列表。自由漫游和僵尸模式使用固定房间，防线和大逃亡独立建房，按房间隔离玩家、聊天与战斗事件。
- `?room=1` 预选僵尸，`?room=2` 预选校园防线，`?room=3` 预选生化大逃亡。预选模式不会直接预订席位。
- [campus-net.js](../site/campus-net.js) 复用单条 WebSocket 并负责重连。客户端用 `join` 加入房间，服务端发送 `room_info`。切换房间先离开原房间，再带目标房间编号重新加入。
- 两种合作模式共用 `defense` 房间协议。大逃亡有独立的 `escape` 标志。服务端通过 `df_init` 发送地图、战斗状态和个人装备。防线模拟见 [defense.py](../server/defense.py)，限时生存、生命判定和幸存者归队见 [escape.py](../server/escape.py)。
- 经典模式可通过 `/api/teams?room=N` 查询队伍，通过 `/api/coin/status` 查看金币状态和积分。旧版的 `/campus/live`、`/campus/fun`、`/api/spray` 和 `/api/throw` 仍用于兼容。

## 模块索引

| 位置 | 职责 |
| --- | --- |
| `site/index.html`、`mode-lobby.js` | 使用声明、模式入口、校园搜索、创建与加入房间 |
| `site/tour-3c5557f5aaed.js`、`load-progress.js` | 3D 场景、角色、下载进度和剩余时间 |
| `site/defense*.js`、`health.js` | 合作模式战斗、HUD、武器、工事、音效与生命值 |
| `site/appearance.js`、`campus-tailor.js`、`keybindings.js` | 形象、校服与键位设置 |
| `site/zombie.js`、`sword.js`、`touch-props.js` | 经典僵尸、近战、移动端道具栏 |
| `site/coin.js`、`team.js`、`basketball.js`、`firecracker.js` | 漫游积分、队伍、篮球与道具 |
| `maps/catalog.json`、`maps/shared.js` | 校园目录、通用场景碰撞和雷达 |
| `server/npc_points.json`、`nav_grid.json`、`schedule.json` | 一中 NPC 点位、室外导航和铃声时间表 |

## 静态资源和对象存储

浏览房间时会显示轻量预览图。开始创建或加入合作房间后，浏览器按版本请求 `/defense-pack.js` 并进入简报，确认进房后才加载所选地图。更换校园会重新加载页面。大模型与资源分包的传输量和剩余时间为估算值，浏览器缓存、网络速度和解压时间会影响实际耗时。

本地原版可直接使用 `site/large/` 的校园、汽车和冰盾模型。其余校区的模型准备方式见[地图指南](maps.md)。末日主题需要额外的 HTTPS 资源包，缺失或加载失败时会回退到原版校园。

需要对象存储时，在服务端创建 Git 忽略的 `server/oss_urls.json`，用实际可读取的资源地址替换下面的占位符。只填写要分流的文件。

```json
{
  "/local-assets/campus-fffea98764ad63f8.glb": "<signed-url>",
  "/local-assets/car-benchi.glb": "<signed-url>",
  "/local-assets/ice-shield.glb": "<signed-url>",
  "/maps/sysu-c277e5868457350e.bin": "<signed-url>"
}
```

- 客户端通过 `/deploy-config.js` 读取映射，因此其中的地址对访客可见。只提供资源读取地址，禁止放入账号、私钥、访问密钥或具备写入权限的凭据。
- 跨域获取模型和音频时需允许游戏站点发起 GET 请求。部分客户端模块优先使用映射地址，服务端也会对已映射的外网静态资源请求做重定向。
- **一中的校园 GLB** 已预先压缩，需要 `Content-Encoding: gzip`。**其他校园的 .bin** 由浏览器端的地图模块主动解压，服务端应以二进制原样返回，避免重复解压。
- 新资源按内容摘要命名并保留旧文件。同步更新前端路径、地图目录及服务端资源统计。重启测试进程使缓存和配置生效，再检查 `/deploy-config.js` 的版本以及各地图实际下载量。不要把完整配置、签名链接或日志中的凭据发到公开 Issue。
- [action-audio.js](../site/action-audio.js) 预取单声道 WAV 并复用解码结果。工事音效在进房时预载，开火时依据相对镜头方向调整声像。授权与来源见[动作音效素材](../README.md#动作音效素材)。

## 服务管理

访问 `/admin`。管理员配置位于本机 `server/admin.json`，首次登录需修改初始密码。有效期内的管理会话可跨正常服务重启保留。部署时限制管理入口的访问范围。

- **总览**按校园查看真人在线人数、四种模式的活跃房间和趋势。点击校园分布进入该校房间列表，点击模式人数查看玩家。
- **房间与玩家**支持按校园、模式筛选，查看房主、公开状态、波次、敌人数和正在加载的人数。进入成员列表可按昵称或 ID 搜索，踢出前会核对房间和昵称。
- **聊天与公告**可按校园、模式、房间的交集发送。预览时显示当前在线人数，确认后按发送时的实际在线玩家投递。消息类型筛选只影响历史记录。旧记录缺少房间信息，请在全部范围查看。
- **玩法设置 → 漫游与组队**可按校园独立保存自由漫游的 NPC 数量（0–200，0 关闭）与性格权重。珠海一中沿用原配置，其余校园默认各 8 个。数量立即生效，权重用于新生成的 NPC。空房暂停模拟，NPC 不占真人名额。组队人数上限仍对所有校园生效。
- **僵尸模式**可调整刷新节奏、属性参数和类型分布。
- **合作房间**测试服默认 10 间，正式服默认 5 间，可配置为 1–64 间。两种合作模式共享额度，公开和私有房均计入。调低上限不会关闭已有房间。
- 在线历史图可切换时间范围和曲线。分校记录从新版上线后开始。旧版合作人数只计入全服总数，校园防线与生化大逃亡曲线在旧时段留空。服务端每 30 秒记录玩家数，保留 30 天。未入房的连接、NPC 和怪物不计入玩家数。
- 计划重启前留意游戏内倒计时公告。服务重启后需重新选择合作房间。

备份运行数据时留意 `server/` 下的 `coin_scores.json`、`teams.json`、`room_state.json`、`chat_history.jsonl` 和 `online.sqlite3`。数据库应使用一致性备份。管理员配置、玩家数据和资源映射保留在部署环境，不提交到 Git。
