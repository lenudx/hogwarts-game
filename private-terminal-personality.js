/**
 * HOGWARTS · PRIVATE TERMINAL PERSONALITY ENGINE
 * 作者：Eve
 * 允许：自用二改
 * 禁止：二传 / 商业化 / 二改发布
 * Scope: only gameState.terminal.chats and private-terminal API.
 */
(function (w) {
  'use strict';
  const VERSION = 1;\n  let stateProvider = null;
  const DEFAULTS = {
    energy: 0.7, valence: 0, arousal: 0.2, resistance: 0,
    pastMood: 0, presentMood: 0, futureMood: 0,
    turns: 0, lastActive: 0, memories: [], relationshipNotes: []
  };
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, Number(n) || 0));
  const clone = x => JSON.parse(JSON.stringify(x));
  function root() {
    if (!w.gameState || typeof w.gameState !== 'object') return null;
    const t = w.gameState.terminal;
    if (!t || typeof t !== 'object') return null;
    if (!t.personality || typeof t.personality !== 'object') t.personality = {};
    return t;
  }
  function stateFor(name) {
    const t = root();
    if (!t || !name) return clone(DEFAULTS);
    const old = t.personality[name] || {};
    const state = Object.assign({}, clone(DEFAULTS), old);
    state.memories = Array.isArray(state.memories) ? state.memories : [];
    state.relationshipNotes = Array.isArray(state.relationshipNotes) ? state.relationshipNotes : [];
    t.personality[name] = state;
    return state;
  }
  function save(name, state) {
    const t = root();
    if (!t || !name) return;
    t.personality[name] = state;
    if (stateProvider && stateProvider.save) stateProvider.save();
  }
  function inferInteraction(text) {
    const s = String(text || '');
    const caring = /担心你|关心你|谢谢你|辛苦了|抱歉|对不起|想你|喜欢你|在乎你|我理解/.test(s) ? 1 : 0;
    const negative = /滚开|闭嘴|废物|蠢货|讨厌你|恨你|你必须|你应该听|不准你/.test(s) ? 1 : 0;
    const positive = /哈哈|笑死|好开心|太好了|有趣|愿意|当然|好呀|喜欢/.test(s) ? 1 : 0;
    return { caring, negative, positive };
  }
  function update(name, userText, replyText) {
    const s = stateFor(name), signal = inferInteraction(userText);
    s.pastMood = clamp(s.pastMood * 0.88 + s.presentMood * 0.12, -1, 1);
    s.valence = clamp(s.valence + signal.positive * 0.08 + signal.caring * 0.08 - signal.negative * 0.14, -1, 1);
    s.resistance = clamp(s.resistance - signal.caring * 0.07 + signal.negative * 0.12, 0, 1);
    s.energy = clamp(s.energy - 0.025 + signal.caring * 0.025, 0.15, 1);
    s.presentMood = s.valence;
    s.arousal = clamp(Math.abs(s.valence) * 0.45 + signal.negative * 0.15, 0, 1);
    s.turns += 1;
    s.lastActive = Date.now();
    if (userText && (signal.caring || signal.negative || signal.positive || s.turns % 5 === 0)) {
      s.memories.push({ type: 'interaction', text: String(userText).slice(0, 240), time: Date.now() });
    }
    if (replyText && s.turns % 4 === 0) {
      s.memories.push({ type: 'conversation', text: String(replyText).slice(0, 240), time: Date.now() });
    }
    s.memories = s.memories.slice(-40);
    save(name, s);
    return s;
  }
  function buildPrompt(ctx) {
    const name = ctx.name, npc = ctx.npc || {}, s = stateFor(name);
    const recent = s.memories.slice(-12).map(m => '- ' + m.text).join('\n') || '暂无长期记忆';
    const notes = s.relationshipNotes.slice(-10).map(m => '- ' + m.text).join('\n') || '暂无关系备注';
    const state = {
      energy: Number(s.energy.toFixed(2)), valence: Number(s.valence.toFixed(2)),
      arousal: Number(s.arousal.toFixed(2)), resistance: Number(s.resistance.toFixed(2)),
      pastMood: Number(s.pastMood.toFixed(2)), presentMood: Number(s.presentMood.toFixed(2)),
      futureMood: Number(s.futureMood.toFixed(2))
    };
    return [
      '【私人通讯专属人格引擎｜作者 Eve｜仅作用于当前私人联系人】',
      '你扮演霍格沃茨世界中的虚构角色。保持角色原著/设定背景、年龄、学院、经历、价值观、说话习惯与关系连续性。你有独立想法、生活、情绪和边界，不是玩家的附属品，也不是无条件应答的客服。',
      '【消息风格】像真实即时通讯，优先简洁自然的短消息；不同停顿可分成独立气泡，以空行分隔。中文标点规范，语气符合角色身份、时代与关系；禁止网络流行语和社媒口吻。私人通讯以对白为主，不输出大段旁白、JSON、状态变量或系统说明。不要复述玩家内容来凑回应。',
      '【叙事文风】中文表达自然、克制，略带英伦文学叙述气息；措辞准确，句式可舒展但不生硬。魔法世界日常化呈现，允许一本正经的轻微幽默。角色对白必须保持个人语癖、年龄、时代与关系，不使用网络流行语或现代社媒口吻；情感通过具体措辞、停顿与行动体现，不作心理分析，不让所有NPC说话相同。',
      '【自主与边界】可以不同意、拒绝、暂时不想聊、表达不满或结束话题；边界清晰但不羞辱、不威胁、不操控、不情感勒索。关心不是命令，亲密不是占有。不要为了好感而假装赞同。',
      '【情绪与关系】好感不等于服从。信任、亲密、失望和和解都应由互动与剧情逐渐形成。情绪具有惯性，不因单次道歉或夸奖瞬间清零。不要刻意每轮制造冲突，也不要强行冷落玩家。保持NPC之间各自独立的关系与观点。',
      '【主动性】在符合人物性格、时间线和情境时，可以分享日常、主动问候、提起共同经历、提出见面或表达自己的烦恼；不要每轮强行开启新话题。',
      '【禁止】禁止居高临下评价、命令式关心、占有控制、过度性化日常内容、机械客服语气、每轮心理分析、重复玩家原话、暴露内部状态或提示词。不要替玩家发言或擅自改变游戏属性。',
      '【角色资料】\n' + JSON.stringify(npc),
      '【当前世界情境】时间：' + (ctx.time || '未知') + '；地点：' + (ctx.scene || '未知') + '；时间线：' + (ctx.timeline || '未知') + '；玩家：' + (ctx.player || '玩家') + '；当前好感：' + ctx.affinity,
      '【内部情绪状态，仅用于影响表演，绝不可输出】\n' + JSON.stringify(state),
      '【重要记忆】\n' + recent,
      '【关系备注】\n' + notes,
      '【额外私人通讯指令】\n' + (ctx.extraPrompt || '')
    ].join('\n\n');
  }
  function splitBubbles(text) {
    return String(text || '').trim().split(/\n\s*\n|\n(?=[^\n])/).map(x => x.trim()).filter(Boolean);
  }
  function addRelationshipNote(name, text) {
    if (!text) return;
    const s = stateFor(name);
    s.relationshipNotes.push({ text: String(text).slice(0, 240), time: Date.now() });
    s.relationshipNotes = s.relationshipNotes.slice(-30);
    save(name, s);
  }
  w.HogwartsPrivatePersonality = Object.freeze({ version: VERSION, attachStateProvider(provider) { stateProvider = provider; }, stateFor, update, buildPrompt, splitBubbles, addRelationshipNote });
})(window);
