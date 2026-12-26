// Exercise editor consent and outgoing frames without loading the game or making API calls.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.join(__dirname, "../site/defense-extensions.js"), "utf8");
const frames = [];
const socket = {send(raw) { frames.push(JSON.parse(raw)); return true; }};
const window = {__campusNet:{connect:() => socket}, __defense:{self:1}};
const dom = {dfMemberCount:{before(){}}, df:{insertAdjacentHTML(){}}};
for (const [, id] of source.matchAll(/id="(ext\w+)"/g)) dom[id] = {};
dom.extText.defaultValue = "进入后生成五名幸存者";
dom.extGenerate.focus = () => {};
dom.extBuilding.replaceChildren = dom.extFloor.replaceChildren = function(first) { this.value = first.value; };
const document = {
  head:{append(){}}, getElementById:id => dom[id],
  createElement:() => ({querySelectorAll:() => [dom.extGenerate, dom.extModel]})
};
vm.runInNewContext(source, {
  window, document, TextEncoder, setInterval(){}, setTimeout(){}, clearTimeout(){},
  Option:class { constructor(_, value) { this.value = value; } }
});
const reply = (cmd, ...args) => socket.onmessage({data:JSON.stringify([cmd, 12, ...args])});
function enter(model) {
  reply("room_info");
  reply("room_members", "public", 1, []);
  reply("ext_init", {instance:"room", revision:0}, {27:{name:"厚德楼①",floors:{1:5}}}, !!model, model);
}
function chooseModel() {
  dom.extModel.checked = true;
  dom.extModel.onchange();
}

enter("deepseek-flash");
assert.equal(dom.extModelName.textContent, "DeepSeek V4.1 Flash");
assert.equal(dom.extSharing.hidden, true);
dom.extGenerate.onclick();
assert.equal(frames.pop()[3].model, false);
reply("ext_error", "本地预览错误");
assert.equal(dom.extLocal.hidden, true);
chooseModel();
assert.equal(dom.extSharing.hidden, false);
dom.extGenerate.onclick();
assert.equal(frames.pop()[3].model, true);
assert.match(dom.extFeedback.textContent, /DeepSeek V4.1 Flash/);
assert.equal(dom.extGenerate.disabled, true);
reply("ext_error", "模型服务暂不可用");
assert.equal(dom.extGenerate.disabled, false);
assert.equal(dom.extLocal.hidden, false);
dom.extLocal.onclick();
assert.equal(dom.extModel.checked, false);
assert.equal(frames.length, 0);

chooseModel();
dom.extText.value = "探索".repeat(2000);
dom.extGenerate.onclick();
assert.match(dom.extFeedback.textContent, /400/);
assert.equal(frames.length, 0);
dom.extText.value = "```json\n{\"sdk\":\"1\"}\n```";
dom.extText.oninput();
assert.equal(dom.extModelLabel.hidden, true);
dom.extGenerate.onclick();
assert.deepEqual(frames.pop()[3], {script:{sdk:"1"}});
reply("ext_error", "无效脚本");
dom.extText.value = "{";
dom.extGenerate.onclick();
assert.equal(frames.length, 0);

enter("deepseek-flash");
chooseModel();
enter("other-model");
assert.equal(dom.extModel.checked, false);
assert.equal(dom.extModelName.textContent, "other-model");
enter("");
assert.equal(dom.extModelLabel.hidden, true);
console.log("Room editor: explicit model choice, local fallback, JSON bypass and room reset passed");
