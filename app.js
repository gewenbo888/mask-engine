// ===== language + theme =====
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

const html = document.documentElement;
const langBtn = $('#lang-btn');
const themeBtn = $('#theme-btn');

const savedLang = localStorage.getItem('mask-lang') || 'en';
const savedTheme = localStorage.getItem('mask-theme') || 'dark';
html.setAttribute('data-lang', savedLang);
html.setAttribute('data-theme', savedTheme);
langBtn.textContent = savedLang === 'en' ? 'EN' : '中';

langBtn.addEventListener('click', () => {
  const next = html.getAttribute('data-lang') === 'en' ? 'zh' : 'en';
  html.setAttribute('data-lang', next);
  localStorage.setItem('mask-lang', next);
  langBtn.textContent = next === 'en' ? 'EN' : '中';
});

themeBtn.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('mask-theme', next);
});

// ===== HERO orbital mask SVG =====
function renderMaskOrbit() {
  const masks = [
    { ang: -90, c: 'var(--mask)', label: 'work' },
    { ang: -30, c: 'var(--charisma)', label: 'romance' },
    { ang: 30, c: 'var(--hidden)', label: 'internet' },
    { ang: 90, c: 'var(--rose)', label: 'family' },
    { ang: 150, c: 'var(--defense)', label: 'public' },
    { ang: 210, c: 'var(--suppress)', label: 'private' },
  ];
  const r = 170;
  const cx = 250, cy = 250;
  const maskNodes = masks.map((m, i) => {
    const rad = m.ang * Math.PI / 180;
    const x = cx + r * Math.cos(rad);
    const y = cy + r * Math.sin(rad);
    return `
      <g class="orb" style="--d:${i*0.5}s">
        <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${m.c}" stroke-opacity="0.25" stroke-width="1"/>
        <circle cx="${x}" cy="${y}" r="34" fill="none" stroke="${m.c}" stroke-width="1.5" opacity="0.8"/>
        <path d="M${x-22} ${y-12} Q${x-22} ${y-22} ${x-10} ${y-22} L${x+10} ${y-22} Q${x+22} ${y-22} ${x+22} ${y-12} L${x+22} ${y+5} Q${x+22} ${y+22} ${x} ${y+27} Q${x-22} ${y+22} ${x-22} ${y+5} Z"
              fill="none" stroke="${m.c}" stroke-width="1.6" stroke-linejoin="round"/>
        <ellipse cx="${x-7}" cy="${y-2}" rx="1.6" ry="2.2" fill="${m.c}"/>
        <ellipse cx="${x+7}" cy="${y-2}" rx="1.6" ry="2.2" fill="${m.c}"/>
        <text x="${x}" y="${y+50}" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="${m.c}" letter-spacing="2">${m.label.toUpperCase()}</text>
      </g>`;
  }).join('');

  $('#mask-orbit').innerHTML = `
    <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="core" cx="50%" cy="50%">
          <stop offset="0%" stop-color="var(--mask)" stop-opacity="0.95"/>
          <stop offset="60%" stop-color="var(--mask)" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="var(--mask)" stop-opacity="0"/>
        </radialGradient>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.2"/>
        </filter>
      </defs>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 4" opacity="0.6"/>
      <circle cx="${cx}" cy="${cy}" r="${r-50}" fill="none" stroke="var(--line)" stroke-width="0.8" stroke-dasharray="1 6" opacity="0.4"/>
      <circle cx="${cx}" cy="${cy}" r="80" fill="url(#core)"/>
      <circle cx="${cx}" cy="${cy}" r="22" fill="none" stroke="var(--text)" stroke-width="1.4"/>
      <text x="${cx}" y="${cy+5}" text-anchor="middle" font-family="Fraunces" font-size="20" fill="var(--text)" font-style="italic">self</text>
      <g filter="url(#soft)">${maskNodes}</g>
    </svg>
  `;
}
renderMaskOrbit();

// ===== M1 · SIX MASKS =====
const masksData = [
  { tag: 'work', glow: 'mask',
    en_h: 'The Work Persona', zh_h: '职场人格',
    en_p: 'Calibrated for legibility, calibrated for hierarchy. Performs competence, suppresses ambivalence, frontloads agreeableness, deletes most affect.',
    zh_p: '为可读性而校准，为层级而校准。表演胜任，压抑矛盾感，前置友好性，删除大部分情感色彩。',
    en_m: 'high performativity · low affect · agreeable default',
    zh_m: '高表演 · 低情感 · 友好默认' },
  { tag: 'romance', glow: 'rose',
    en_h: 'The Romantic Persona', zh_h: '亲密人格',
    en_p: 'High vulnerability gain. The first context where the suppressed material from the work mask comes back online — often clumsily, because it has been offline for hours.',
    zh_p: '脆弱性增益最高。这是职场面具压抑下来的素材重新上线的第一个语境——通常笨拙，因为它已经离线了几个小时。',
    en_m: 'high vulnerability · regression risk · uneven calibration',
    zh_m: '高脆弱 · 退行风险 · 校准不均' },
  { tag: 'internet', glow: 'hidden',
    en_h: 'The Internet Persona', zh_h: '互联网人格',
    en_p: 'Asynchronous, audience-mediated, performance-amplified. The closest most adults come to fictional self-authorship: edited drafts, optimized angles, and an inbox that arrives on delay.',
    zh_p: '异步的、受观众调节的、表演放大的。这是大多数成年人最接近虚构自我创作的地方：编辑过的草稿、优化过的角度，以及延迟抵达的收件箱。',
    en_m: 'edited self · audience optimization · drafted spontaneity',
    zh_m: '编辑过的自我 · 观众优化 · 草稿化的即兴' },
  { tag: 'family', glow: 'charisma',
    en_h: 'The Family Persona', zh_h: '家庭人格',
    en_p: 'Oldest mask, hardest to update. Carries roles assigned in childhood that persist long past the room they were calibrated for. The person here is often the one your friends would not recognize.',
    zh_p: '最古老的面具，最难更新。它承载着童年指派的角色，远远超过当年校准的那间房间。在这里的人，往往是你的朋友认不出的人。',
    en_m: 'role-locked · slow update · childhood-anchored',
    zh_m: '角色锁定 · 更新缓慢 · 童年锚定' },
  { tag: 'public', glow: 'defense',
    en_h: 'The Public Persona', zh_h: '公开人格',
    en_p: 'Stranger-facing, threat-pre-emptive. Broad smile or flat affect, depending on which read the body considers safer. Highest defensive-pattern density.',
    zh_p: '面向陌生人，威胁预防性。宽笑或平淡情感，取决于身体认为哪种更安全。防御模式密度最高。',
    en_m: 'threat-pre-emptive · cheap signaling · highest defense',
    zh_m: '威胁预防 · 廉价信号 · 防御最重' },
  { tag: 'private', glow: 'suppress',
    en_h: 'The Private Persona', zh_h: '私密人格',
    en_p: 'Alone in the room, no audience. The closest thing to baseline. Often quieter, often messier, often the one the other five masks were built to hide.',
    zh_p: '一个人在房间里，没有观众。最接近基线的东西。通常更安静，通常更凌乱，通常正是其余五重面具被建立起来去隐藏的那一重。',
    en_m: 'unobserved · low calibration · closest to baseline',
    zh_m: '未被观察 · 低校准 · 最接近基线' },
];

function renderMasks() {
  $('#masks-grid').innerHTML = masksData.map(m => `
    <div class="card glow-${m.glow}">
      <div class="card-tag">${m.tag}</div>
      <h3><span lang="en">${m.en_h}</span><span lang="zh">${m.zh_h}</span></h3>
      <p><span lang="en">${m.en_p}</span><span lang="zh">${m.zh_p}</span></p>
      <div class="meta"><span lang="en">${m.en_m}</span><span lang="zh">${m.zh_m}</span></div>
    </div>
  `).join('');
}
renderMasks();

// ===== M2 · HEATMAP =====
const traits = [
  { en: 'Extraversion', zh: '外向性',     row: [7, 6, 8, 5, 6, 3] },
  { en: 'Openness',     zh: '开放性',     row: [4, 7, 8, 4, 5, 8] },
  { en: 'Agreeableness',zh: '宜人性',     row: [8, 8, 6, 5, 9, 6] },
  { en: 'Neuroticism',  zh: '神经质',     row: [3, 6, 4, 7, 2, 7] },
  { en: 'Conscientious',zh: '尽责性',     row: [9, 5, 4, 7, 6, 5] },
  { en: 'Dominance',    zh: '支配性',     row: [6, 4, 7, 6, 4, 5] },
  { en: 'Vulnerability',zh: '脆弱性',     row: [1, 8, 5, 4, 1, 7] },
  { en: 'Performativity',zh: '表演性',    row: [9, 7, 9, 4, 8, 1] },
  { en: 'Suppression',  zh: '压抑',       row: [8, 4, 3, 7, 8, 1] },
  { en: 'Projection',   zh: '投射',       row: [5, 6, 7, 7, 4, 4] },
  { en: 'Mirroring',    zh: '镜映',       row: [7, 7, 8, 6, 8, 2] },
  { en: 'Dissonance',   zh: '失调',       row: [6, 5, 4, 7, 6, 2] },
];
const ctxLabels = [
  { en: 'Work', zh: '职场' },
  { en: 'Romance', zh: '亲密' },
  { en: 'Internet', zh: '互联网' },
  { en: 'Family', zh: '家庭' },
  { en: 'Public', zh: '公开' },
  { en: 'Private', zh: '私密' },
];

function cellColor(v) {
  // 0 -> dim, 9 -> mask intensity
  const t = v / 9;
  const r = Math.round(40 + (157-40) * t);
  const g = Math.round(36 + (111-36) * t);
  const b = Math.round(58 + (255-58) * t);
  const alpha = 0.25 + 0.65 * t;
  return `background: rgba(${r}, ${g}, ${b}, ${alpha}); color: ${t > 0.55 ? '#fff' : 'rgba(255,255,255,0.85)'}`;
}

function renderHeatmap() {
  const head = `
    <tr>
      <th><span lang="en">Trait</span><span lang="zh">特质</span></th>
      ${ctxLabels.map(c => `<th><span lang="en">${c.en}</span><span lang="zh">${c.zh}</span></th>`).join('')}
    </tr>`;
  const body = traits.map(t => `
    <tr>
      <td><span lang="en">${t.en}</span><span lang="zh">${t.zh}</span></td>
      ${t.row.map(v => `<td><span class="cell" style="${cellColor(v)}">${v}</span></td>`).join('')}
    </tr>
  `).join('');
  $('#heatmap-table').innerHTML = `<table><thead>${head}</thead><tbody>${body}</tbody></table>`;
}
renderHeatmap();

// ===== M3 · SWITCHING GRAPH =====
const switchEdges = [
  { from: 0, to: 1, freq: 8, cost: 'high',   en: 'work → romance', zh: '职场 → 亲密' },
  { from: 0, to: 3, freq: 7, cost: 'high',   en: 'work → family',  zh: '职场 → 家庭' },
  { from: 1, to: 3, freq: 9, cost: 'high',   en: 'romance ↔ family', zh: '亲密 ↔ 家庭' },
  { from: 0, to: 2, freq: 9, cost: 'medium', en: 'work → internet', zh: '职场 → 互联网' },
  { from: 2, to: 5, freq: 9, cost: 'low',    en: 'internet → private', zh: '互联网 → 私密' },
  { from: 4, to: 0, freq: 6, cost: 'medium', en: 'public → work',   zh: '公开 → 职场' },
  { from: 4, to: 5, freq: 5, cost: 'low',    en: 'public → private', zh: '公开 → 私密' },
  { from: 5, to: 1, freq: 4, cost: 'low',    en: 'private → romance', zh: '私密 → 亲密' },
];

function renderSwitchSvg() {
  const cx = 250, cy = 250, r = 180;
  const nodes = ctxLabels.map((c, i) => {
    const ang = (-90 + i * 60) * Math.PI / 180;
    return { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang), label: c.en, zh: c.zh, ang };
  });

  const costColor = { high: 'var(--suppress)', medium: 'var(--charisma)', low: '#7ed492' };

  const edges = switchEdges.map(e => {
    const a = nodes[e.from], b = nodes[e.to];
    const w = 0.6 + (e.freq / 9) * 4;
    return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${costColor[e.cost]}" stroke-width="${w}" stroke-opacity="0.7"/>`;
  }).join('');

  const nodeSvg = nodes.map(n => `
    <g>
      <circle cx="${n.x}" cy="${n.y}" r="20" fill="var(--surface-2)" stroke="var(--mask)" stroke-width="1.5"/>
      <text x="${n.x}" y="${n.y+4}" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="var(--text)" letter-spacing="1">${n.label.toUpperCase()}</text>
    </g>`).join('');

  $('#switch-svg').innerHTML = `
    <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--line)" stroke-dasharray="2 4" opacity="0.5"/>
      ${edges}
      ${nodeSvg}
      <text x="${cx}" y="${cy-5}" text-anchor="middle" font-family="Fraunces" font-size="14" fill="var(--muted)">switching</text>
      <text x="${cx}" y="${cy+12}" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="var(--dim)" letter-spacing="2">EVERY 8 HOURS</text>
    </svg>`;

  $('#context-list').innerHTML = switchEdges.map(e => `
    <div class="context-row">
      <span class="dot" style="background: ${costColor[e.cost]}"></span>
      <span class="label"><span lang="en">${e.en}</span><span lang="zh">${e.zh}</span></span>
      <span class="cost">${e.cost} · ${e.freq}/9</span>
    </div>`).join('');
}
renderSwitchSvg();

// ===== M4 · DESIRES =====
const desires = [
  { en_h: 'Validation',  zh_h: '认可',
    en_s: 'reposting praise · receipts of being chosen', zh_s: '转发赞美 · 被选中的收据',
    en_l: 'asks the question already knowing the answer', zh_l: '提问时已经知道答案',
    glow: 'charisma' },
  { en_h: 'Escape',      zh_h: '逃离',
    en_s: 'fantasies of disappearing · long drives', zh_s: '消失的幻想 · 长途驾驶',
    en_l: 'keeps a passport renewed for no plan',  zh_l: '没有计划却让护照保持有效',
    glow: 'hidden' },
  { en_h: 'Dominance',   zh_h: '支配',
    en_s: 'small power tests · who-decides games', zh_s: '小型权力测试 · 谁决定的游戏',
    en_l: 'reorganizes the table before sitting', zh_l: '坐下前先重新摆好桌子',
    glow: 'mask' },
  { en_h: 'Intimacy',    zh_h: '亲密',
    en_s: 'long late conversations · disclosure spirals', zh_s: '深夜的长谈 · 自我揭露的螺旋',
    en_l: 'tests the listener with one too-vulnerable line', zh_l: '用一句过于脆弱的话测试倾听者',
    glow: 'rose' },
  { en_h: 'Recognition', zh_h: '识别',
    en_s: 'public credit-claiming · timestamped first-mover posts', zh_s: '公开主张功劳 · 带时间戳的"首次"贴文',
    en_l: 'silently grieves work that was never named', zh_l: '默默哀悼那些从未被命名的工作',
    glow: 'charisma' },
  { en_h: 'Safety',      zh_h: '安全',
    en_s: 'redundant savings · over-explained plans', zh_s: '冗余的储蓄 · 解释过度的计划',
    en_l: 'rehearses bad-news conversations alone', zh_l: '独自排练坏消息对话',
    glow: 'hidden' },
  { en_h: 'Transgression', zh_h: '越界',
    en_s: 'small rule-breaks · contrarian reads', zh_s: '小规则的违反 · 反向阅读',
    en_l: 'admires the version of self that would burn it down', zh_l: '欣赏那个会烧毁一切的自我版本',
    glow: 'suppress' },
  { en_h: 'Vanishing',   zh_h: '消隐',
    en_s: 'going camera-off · "no thoughts" days', zh_s: '关闭摄像头 · "无念头"的日子',
    en_l: 'researches off-grid towns recreationally',  zh_l: '把研究无网络小镇当作消遣',
    glow: 'defense' },
];

function renderDesires() {
  $('#desires-grid').innerHTML = desires.map(d => `
    <div class="card glow-${d.glow}">
      <h3><span lang="en">${d.en_h}</span><span lang="zh">${d.zh_h}</span></h3>
      <p><span lang="en"><strong>Surface:</strong> ${d.en_s}</span><span lang="zh"><strong>表层：</strong>${d.zh_s}</span></p>
      <p><span lang="en"><strong>Latent:</strong> ${d.en_l}</span><span lang="zh"><strong>潜在：</strong>${d.zh_l}</span></p>
    </div>
  `).join('');
}
renderDesires();

// ===== M5 · DEFENSE =====
const defenses = [
  { en_h: 'Deflection', zh_h: '偏转',
    en_p: 'Redirects affect away from self. Cheap, fast, lossy. Buys distance, charges intimacy.',
    zh_p: '把情感从自我上转移开。便宜、快速、有损。买来距离，收取亲密度。', glow: 'mask' },
  { en_h: 'Sarcasm', zh_h: '反讽',
    en_p: 'Two-layered speech: signal one thing, mean another, deniable on either layer. Buys safety, charges sincerity.',
    zh_p: '双层言语：信号一个意思，意指另一个意思，两层都可否认。买来安全，收取真诚。', glow: 'charisma' },
  { en_h: 'Withdrawal', zh_h: '退缩',
    en_p: 'Reduces social surface area. Recovers a little capacity, but the longer it lasts, the harder the return.',
    zh_p: '减少社交表面积。恢复一点容量，但持续越久，回归越难。', glow: 'hidden' },
  { en_h: 'Performance Overdrive', zh_h: '过度表演',
    en_p: 'Doubles down on the role to outrun the doubt. Buys present, charges future — usually as exhaustion.',
    zh_p: '把角色加倍以跑赢自我怀疑。买来当下，向未来收费——通常以疲惫的形式。', glow: 'defense' },
  { en_h: 'Intellectualization', zh_h: '理智化',
    en_p: 'Lifts a feeling into a framework. Useful for analysis, ruinous if it becomes the only register you can use.',
    zh_p: '把感受抬进一个框架里。对分析有用，但如果它变成你唯一能使用的语域，就会毁掉一切。', glow: 'mask' },
  { en_h: 'Sublimation', zh_h: '升华',
    en_p: 'Reroutes drive into work or art. The most expensive defense to set up — and the only one that occasionally produces durable surplus.',
    zh_p: '把驱力重新导向工作或艺术。最难建立的防御——也是唯一一种偶尔会产生持久剩余的防御。', glow: 'rose' },
  { en_h: 'Mirroring', zh_h: '镜映',
    en_p: 'Becomes the room. Buys belonging, charges identity. The most invisible cost of all six.',
    zh_p: '变成所处的房间。买来归属，收取身份。六种里最不可见的代价。', glow: 'suppress' },
];

function renderDefenses() {
  $('#defense-grid').innerHTML = defenses.map(d => `
    <div class="card glow-${d.glow}">
      <h3><span lang="en">${d.en_h}</span><span lang="zh">${d.zh_h}</span></h3>
      <p><span lang="en">${d.en_p}</span><span lang="zh">${d.zh_p}</span></p>
    </div>
  `).join('');
}
renderDefenses();

// ===== M6 · SUPPRESSION LAB =====
function runSuppress() {
  const load = +$('#s-load').value;
  const rec = +$('#s-rec').value;
  const out = +$('#s-out').value;
  $('#v-load').textContent = load;
  $('#v-rec').textContent = rec;
  $('#v-out').textContent = out;

  // toy model: net = max(0, load - 0.4*rec - 0.3*outlet)
  const net = Math.max(0, load - 0.4 * rec - 0.3 * out);
  // accumulate over 90 days, saturating exponential
  const cap = 100;
  const k = 0.018 * net;
  const day90 = cap * (1 - Math.exp(-k * 90));
  const breachDay = (k > 0) ? Math.round(-Math.log(0.4) / k) : null;

  let band, banner_en, banner_zh;
  if (net < 1) {
    band = 'sustainable';
    banner_en = 'Sustainable load. Mask switching is a tax you can pay.';
    banner_zh = '可持续的负荷。面具切换是你能交得起的税。';
  } else if (net < 3) {
    band = 'taxing';
    banner_en = 'Taxing but bounded. Watch for first signs of fatigue or numbing.';
    banner_zh = '有税但有界。留意疲劳或麻木的最初信号。';
  } else if (net < 5) {
    band = 'compounding';
    banner_en = 'Compounding cost. The accumulation curve is bending up — recovery alone will not catch up.';
    banner_zh = '复利型代价。累积曲线开始上扬——单靠恢复已追不上。';
  } else {
    band = 'breach-near';
    banner_en = 'Breach territory. Most adults in this regime cycle through illness, conflict bursts, or sudden withdrawals.';
    banner_zh = '逼近破裂区。处于该区间的多数成年人会经历疾病、冲突爆发或突然撤离的循环。';
  }

  const breach_en = breachDay ? `Predicted breach window: <strong>~day ${breachDay}</strong>.` : 'No breach predicted at this load.';
  const breach_zh = breachDay ? `预测破裂窗口：<strong>约第 ${breachDay} 天</strong>。` : '此负荷下未预测到破裂。';

  $('#suppress-out').innerHTML = `
    <span lang="en"><strong>${band.toUpperCase()}.</strong> ${banner_en} ${breach_en} 90-day suppression integral ≈ <strong>${day90.toFixed(0)}</strong> / 100. Net load coefficient: ${net.toFixed(2)}.</span>
    <span lang="zh"><strong>${band.toUpperCase()}。</strong>${banner_zh} ${breach_zh} 90 天压抑积分 ≈ <strong>${day90.toFixed(0)}</strong> / 100。净负荷系数：${net.toFixed(2)}。</span>
  `;
}
['s-load','s-rec','s-out'].forEach(id => $('#'+id).addEventListener('input', runSuppress));
runSuppress();

// ===== M7 · MIRROR ENGINE =====
const probes = [
  { id: 'work-romance',
    en_t: 'Work–Romance Mismatch',
    zh_t: '职场—亲密的不匹配',
    en_h: 'Why am I performant at work and shut down at home?',
    zh_h: '为何我在职场胜任、回家却关机？',
    en_a: `This is the most common multi-mask interaction the engine sees, so be patient with the answer — it has parts.

The work persona is calibrated for legibility and hierarchy. It runs on suppression: of ambivalence, of fatigue, of most affect. That's not a bug. The room rewards it. The price is that the suppression doesn't end when you walk out — it has a half-life. By the time you're home, the system that produced the work mask is still depleted, and the system that would normally show up for the romantic mask is being asked to carry the deficit.

What you experience as "shutting down at home" is rarely apathy. It's usually one of three things: (1) the recovery interval needed to refill the social-affect tank, which the relationship is — fairly or unfairly — being asked to absorb; (2) a misfire, where the suppression habit from the work mask leaks into the wrong context, because the body has not finished switching networks; (3) accumulated suppression that has crossed into the breach band — see the suppression slider for the shape of that cost.

Three diagnostic moves: First, check the heatmap row for "Vulnerability" — if it stripes flat across all six contexts, this is identity-level avoidance, not just commute fatigue. Second, look at "Performativity" in work vs private — if the gap is large, the issue is mask-magnitude, not partner-specific. Third, audit the work day: is the suppression load roughly constant, or is it spiking on specific days? If it spikes, the home shutdown is a downstream symptom, not a primary signal.

What this engine will not tell you: whether to leave the job, the relationship, or both. It will tell you that the cost is real, the integral is rising, and the model that says "I just need to push through" is the model that produces the breach.`,
    zh_a: `这是引擎看到最频繁的多面具互动，所以请耐心读完——它有几个部分。

职场人格为可读性与层级而校准。它依靠压抑运行：压抑矛盾感、疲惫、大部分情感。这不是 bug，房间奖励它。代价是：压抑不会在你走出公司大门的那一刻结束——它有半衰期。当你回到家时，制造职场面具的系统仍处于亏空，而本来应当出现来支撑亲密面具的系统，正被要求承担这份赤字。

你体验到的"回家就关机"很少是真正的冷漠，通常是三件事之一：(1) 重新填充社交—情感储能罐所需的恢复间隔，而这段间隔正被关系——公平或不公平地——要求吸收；(2) 一次错射，职场面具的压抑习惯泄漏进了错误的语境，因为身体还没完成网络切换；(3) 累积的压抑已跨入破裂区间——其代价的形状见上方滑块。

三种诊断手势：第一，检查"脆弱性"在六种语境上的横向分布——如果它整行平直为低，这是身份级回避，不只是通勤疲惫。第二，比较"表演性"在职场与私密之间——如果落差很大，问题是面具量级，而非伴侣特异性。第三，审计工作日：压抑负荷大致恒定，还是在特定日子飙升？若飙升，回家关机是下游症状，不是主信号。

本引擎不会告诉你的：是否该辞职、分手或两者皆然。它只会告诉你：代价是真实的，积分在上升，"我只要再撑一下"的模型，正是那个会制造破裂的模型。` },

  { id: 'internet-divergence',
    en_t: 'Internet vs Real Divergence',
    zh_t: '互联网与现实的分叉',
    en_h: 'My internet self is funnier and more confident than my real self. Why?',
    zh_h: '为何我的互联网自我比现实自我更幽默、更自信？',
    en_a: `Three structural differences are doing most of the work — and almost none of them are about you specifically.

First: the internet persona is asynchronous. You get to draft, delete, optimize, and post. Your real-life persona has to ship in real time, with no rollback. The "more confident" version online is also a more edited version. It is not lying — it is benefiting from a feature your face does not have.

Second: it is audience-mediated. Online you choose, with high resolution, who sees what. Offline the audience is whoever is in the room, and they bring receipts from a decade earlier. Family in particular calibrates against a self you no longer are; the internet calibrates against the self you are right now.

Third: it has a feedback loop your offline life does not. Likes, retweets, replies — micro-rewards that arrive within minutes. The brain happily reinforces whatever produced them, including, sometimes, traits you'd otherwise be too tired to maintain. The internet self isn't a different person; it's a person being trained at a much higher rate.

The risk is that the gap calcifies. If the only place your wit and confidence get reinforced is online, the offline persona starts to feel — to you — like a worse version of someone you mostly meet through a screen. That is a real cost, even if no one else can see it. The intervention isn't "post less"; it's importing one or two muscles back into a low-stakes offline room and letting them get reinforced there too.`,
    zh_a: `三个结构性差异承担了大部分原因——其中几乎没有一项是你特异的。

第一：互联网人格是异步的。你可以起草、删除、优化、再发布。你的现实人格必须实时发货，无回滚。线上"更自信"的版本，同时也是更被编辑过的版本。这不是说谎——它在享受你的脸所没有的特性。

第二：它由受众调节。在线上你以高分辨率选择谁能看到什么。线下，观众是房间里现成的人，他们还会带着十年前的存根。家庭尤其会拿一个你早已不是的自我来校准你；互联网则按你现在所是的自我来校准你。

第三：它拥有一种你的线下生活所没有的反馈回路。点赞、转发、回复——分钟级到达的微奖励。大脑乐于强化任何产生这些奖励的东西，包括有时——那些你疲惫时本来无法维持的特质。互联网自我不是另一个人，它是一个被以高得多的速率训练着的人。

风险在于：这道差距会钙化。如果你的机智与自信只在线上被强化，线下人格就会让你自己觉得——是某个你主要透过屏幕才会遇见的人的劣化版本。这是真实的代价，哪怕外人看不见。介入不是"少发"——而是把一两块肌肉搬回某个低风险的线下房间，让它们也在那里得到强化。` },

  { id: 'defense-premortem',
    en_t: 'Defensive-Pattern Pre-Mortem',
    zh_t: '防御模式预死复盘',
    en_h: 'Which of my defenses is going to break first?',
    zh_h: '我的哪种防御会先崩溃？',
    en_a: `The honest answer: probably the one you're proudest of. Defenses break when their cost stays unpriced. The cheapest ones to use are usually the ones whose price is paid by other people you can no longer see clearly.

Three high-risk patterns the engine watches for:

(1) Performance overdrive that has been running for more than 18 months without a discharge channel. The role expands until everything else gets quietly cut to feed it. When it breaks, the breakage looks like sudden disinterest in the very thing you spent years performing competence at — and the disinterest is real, not a phase.

(2) Intellectualization that has eaten the only register you can use to talk about your own state. Friends notice this before you do; they will say things like "but how do you actually feel" and you'll route the answer back through the framework. The cost is paid in the relationships that go quietly sparse around you.

(3) Mirroring that has become so total you no longer have a stable taste between rooms. This one breaks not in a crisis but in slow-motion: at some point in your thirties or forties, a question you've avoided — "what do I actually want" — arrives unbidden, and the engine that should answer it has been turned over to whichever room you're currently in.

What this engine will not say: which one is yours. The diagnostic is honest only if you self-report; the patterns above are the ones the literature flags. Pre-mortem rules apply: assume the breakage has already happened, and work backwards from the first symptom you would notice from the outside.`,
    zh_a: `坦诚的答案：很可能是你最引以为傲的那一种。防御在其代价仍未被定价时崩溃。使用成本最低的那些，往往代价由那些你已无法看清的人在替你支付。

三种引擎重点监控的高危模式：

(1) 持续超过 18 个月、且没有泄洪通道的过度表演。角色不断扩张，直到其余一切被悄悄削减以喂养它。当它崩溃时，崩溃的样子是：你突然对自己花了多年表演胜任的那件事失去兴趣——而那兴趣丧失是真实的，不是阶段。

(2) 已经吃掉了你谈论自身状态唯一可用语域的理智化。朋友会比你先注意到；他们会说"但你真正的感受是什么"，而你会把答案再次绕回框架里。代价由那些悄悄稀疏下来的关系支付。

(3) 已彻底到使你不再有稳定的、跨房间的偏好的镜映。这种不会在危机中崩溃，而会以慢镜头方式崩溃：在你三十或四十几岁的某一刻，一个你一直回避的问题——"我究竟想要什么"——不请自来，而本应回答它的引擎，早已交给了你当下身处的那个房间。

本引擎不会说的是：哪一种是你的。诊断只在你自陈时才诚实；上面这些是文献标记的模式。预死规则成立：假设崩溃已经发生，从外人最先能注意到的第一个症状反推回来。` },

  { id: 'suppression-fatigue',
    en_t: 'Suppression Fatigue Curve',
    zh_t: '压抑—疲劳曲线',
    en_h: 'Why do I crash on Saturday after a normal week?',
    zh_h: '为何在普通的一周后，我会在周六崩溃？',
    en_a: `Two clean models, both probably partly correct.

Model one — saturating exponential. Each weekday adds a small fixed quantity of suppression load. Recovery time is finite. The integral grows in a saturating curve: the first few days don't move it much, the back half of the week does. By Friday evening the system is sitting near the upper plateau of the curve, and the moment you remove the structural constraint that kept the mask in place — Saturday morning — what bleeds out is everything that was held there. You're not crashing; you're discharging.

Model two — context-switch shock. The work mask is held in place not just by your effort but by external scaffolding: meetings, deadlines, identifiable colleagues, a known shape of day. On Saturday all of that drops at once. The personality system has to find a new equilibrium with no external support, and the lowest-energy state — the private persona — is also the one that has been least exercised that week. The "crash" is the ramp-down of the mask network competing with the spin-up of a different one. There's no continuous self stitching them together; there's a transient.

What to look for next: the crash should be proportional to the suppression integral, not to the work hours. Two equally exhausting weeks with very different suppression loads will produce very different Saturdays. If yours is consistently bad, the load coefficient is high — see the slider for the shape.

What this engine won't pretend: that the fix is sleep. Sleep is necessary, not sufficient. The discharge has to go somewhere, and a person whose only Saturday outlet is recovery will rebuild the same week.`,
    zh_a: `两个干净的模型，可能都部分正确。

模型一——饱和指数。每个工作日累加一份小额、固定的压抑负荷。恢复时间是有限的。积分以饱和曲线增长：前几天几乎不动，后半周快速攀升。到周五傍晚，系统已坐落在曲线的上沿，而当你移除那个把面具固定在原位的结构性约束——周六早上——溢出来的就是被一直按住的全部。你不是在崩溃，你在放电。

模型二——语境切换冲击。职场面具不仅靠你的努力维持，也靠外部脚手架支撑：会议、截止日期、可辨识的同事、已知形状的一天。周六这一切同时撤去。人格系统必须在没有外部支撑下找到新平衡，而能量最低态——私密人格——恰好又是你这一周训练得最少的那一个。"崩溃"是面具网络的减速与另一个网络启动期间的瞬态。没有一个连续的"我"把它们缝合起来——有的只是过渡。

下一步可以观察：崩溃应当与压抑积分成比例，而非与工作小时数成比例。两个同样疲惫但压抑负荷迥异的星期，会产生非常不同的星期六。如果你的星期六持续糟糕，负荷系数偏高——形状见上方滑块。

本引擎不会假装的：解决方案不是睡觉。睡是必要的，不是充分的。放电必须有去处。一个周六唯一出口是恢复的人，会把下一个完全相同的星期再造一遍。` },

  { id: 'mask-shedding',
    en_t: 'Mask-Shedding Disclaimer',
    zh_t: '卸下面具的免责声明',
    en_h: 'How do I take the masks off and find the real me?',
    zh_h: '我怎样卸下面具、找到真实的我？',
    en_a: `This is the question the engine refuses to answer cleanly, because the question itself encodes a model that's wrong.

There is no mask-free state for a social mammal. The masks are the personality. What you can do — and what this engine actually helps with — is move from masks you wear without knowing to masks you wear with awareness; from masks that cost more than you can pay to masks whose price you've audited; from masks built for rooms you don't live in anymore to masks calibrated to the rooms you actually inhabit.

Three honest reframes:

First — instead of "find the real me," look for the trait that is stable across all six contexts in your heatmap. That stripe is the closest empirical signal of identity-core. If no trait stripes, that is itself a finding: you may have spent the last decade calibrating to rooms rather than to yourself, and the way back is one trait at a time.

Second — instead of "take the masks off," reduce the cost of the most expensive one. Most adults don't need fewer masks; they need a less ruinously priced version of the one or two that are bleeding them.

Third — accept that the answer is not symmetric. The work persona will probably never become the private one. The internet persona was never going to be the family one. Coherence isn't sameness; it's the absence of contradiction at the level of values.

What this engine refuses to do: hand you a four-letter code, a "true self" portrait, or a guide to peeling layers. Anyone selling those is selling you a story. The work is to live more clearly inside the masks you have, and let the ones you've outgrown fall off without ceremony.`,
    zh_a: `这是引擎拒绝直接回答的问题，因为问题本身已经编码了一个错误的模型。

社会化哺乳动物没有"无面具"状态。面具就是人格本身。你能做的——也是引擎真正能帮上忙的——是：从无意识佩戴的面具，走向有觉知地佩戴的面具；从代价超出你能支付的面具，走向已审计过价格的面具；从为你已不再居住的房间而造的面具，走向为你实际所居住的房间校准的面具。

三种诚实的重构：

第一——不是"寻找真实的我"，而是寻找你的热力图中六种语境下都稳定的那一项特质。那条横向条纹是身份核心最接近的经验信号。若无任何特质成条纹，这本身就是一个发现：你可能过去十年都在向房间校准而不是向自己校准，回归的方式是一次一种特质。

第二——不是"摘下面具"，而是降低最贵那一具的代价。多数成年人不需要更少的面具，他们需要那一两具正在让他们流血的面具的、价格更可控的版本。

第三——接受答案是不对称的。职场人格大概永远不会变成私密人格。互联网人格本就不该成为家庭人格。融贯不是同一，融贯是价值层面无矛盾。

本引擎拒绝做的事：给你一个四字母代码、一张"真实自我"的肖像，或一份剥离层数的指南。任何兜售这些的人都是在卖故事。真正的工作是在你已有的面具内更清醒地生活，让那些你已超出尺寸的面具不带仪式地脱落。` },
];

function renderProbes() {
  $('#prompt-grid').innerHTML = probes.map(p => `
    <button class="prompt-btn" data-id="${p.id}">
      <span class="pt-tag">probe</span>
      <strong><span lang="en">${p.en_t}</span><span lang="zh">${p.zh_t}</span></strong>
      <div style="margin-top:4px; color: var(--muted); font-size: 12px;"><span lang="en">${p.en_h}</span><span lang="zh">${p.zh_h}</span></div>
    </button>
  `).join('');
  $$('.prompt-btn').forEach(b => b.addEventListener('click', () => {
    const p = probes.find(x => x.id === b.dataset.id);
    const lang = html.getAttribute('data-lang');
    $('#mirror-out').textContent = lang === 'en' ? p.en_a : p.zh_a;
  }));
}
renderProbes();

function heuristicReflect(text) {
  const lang = html.getAttribute('data-lang');
  const t = text.toLowerCase();
  const hits = [];
  if (/work|boss|colleague|office|career|job|职场|工作|老板|同事|事业/.test(t)) hits.push('work');
  if (/love|partner|romance|date|sex|crush|husband|wife|亲密|爱|伴侣|恋|约会/.test(t)) hits.push('romance');
  if (/online|internet|twitter|post|tweet|instagram|互联网|网上|发帖|微博/.test(t)) hits.push('internet');
  if (/parent|family|mom|dad|sibling|home|父母|家|爸|妈|兄弟|姐妹/.test(t)) hits.push('family');
  if (/stranger|public|crowd|street|公共|陌生|街上|人群/.test(t)) hits.push('public');
  if (/alone|silence|私密|独处|安静|沉默/.test(t)) hits.push('private');

  let suppressionFlag = /tired|exhaust|numb|empty|drained|crash|疲|累|麻木|空|崩/.test(t);
  let defenseFlag = /sarcas|withdraw|joke|fine|whatever|讽刺|退缩|没事|随便/.test(t);
  let desireFlag = /want|wish|long|miss|need|想|渴望|希望|需要/.test(t);

  const ctx = hits.length ? hits.join(' · ') : (lang === 'en' ? 'unspecified context' : '语境未指定');
  const flags = [
    suppressionFlag ? (lang === 'en' ? 'suppression' : '压抑') : null,
    defenseFlag ? (lang === 'en' ? 'defensive layer' : '防御层') : null,
    desireFlag ? (lang === 'en' ? 'latent desire' : '潜在欲望') : null,
  ].filter(Boolean);

  if (lang === 'en') {
    return `Heuristic read · contexts detected: ${ctx}. Signal flags: ${flags.length ? flags.join(', ') : 'none strong enough to call out'}.

The engine's free-text mode runs a pattern-matcher, not a frontier model. Three things to consider:

(1) ${hits.length > 1 ? `You named ${hits.length} contexts in one breath. The friction lives in the transition between them — see the switching graph for which transitions cost the most.` : `You named one context. Either the others are stable (worth verifying with the heatmap) or you're not surfacing them right now.`}

(2) ${suppressionFlag ? `Suppression vocabulary is present. Run the slider — the integral is what produces the symptoms, not the daily load.` : `No strong suppression vocabulary detected. If symptoms are present anyway, the load is being routed through a defense rather than landing as affect.`}

(3) ${defenseFlag ? `Defensive language is on the surface. The defense in your text reads as the cheapest one in the moment; it is not necessarily the most expensive one over time.` : `No clear defensive language. Either your defenses are deeper than this sample reaches, or what you wrote is closer to baseline than you think.`}

Probes above are cleaner than this fallback. Pick the one closest to your situation for a fully written response.`;
  } else {
    return `启发式阅读 · 检测到的语境：${ctx}。信号标记：${flags.length ? flags.join('、') : '无足够强的标记'}。

引擎的自由文本模式运行的是模式匹配器，不是前沿模型。三点可考虑的：

(1) ${hits.length > 1 ? `你在一口气里命名了 ${hits.length} 个语境。摩擦活在它们之间的切换里——参见切换图，看看哪条边代价最高。` : `你只命名了一个语境。要么其他语境稳定（值得用热力图核验），要么此刻你没把它们浮上来。`}

(2) ${suppressionFlag ? `压抑词汇出现了。运行滑块——产生症状的是积分，不是单日负荷。` : `未检测到强烈的压抑词汇。如果症状仍然存在，负荷可能正被某种防御路由，而不是以情感形式落地。`}

(3) ${defenseFlag ? `防御语言浮在表面。你文中那种防御读起来像当下最便宜的一种；未必是长期最贵的一种。` : `未见明显的防御语言。要么你的防御比这段样本能触及的更深，要么你写下的内容比你以为的更接近基线。`}

上方的探针比这个回退更干净。选一个最贴近你处境的，会得到完整的成型回答。`;
  }
}

$('#mirror-go').addEventListener('click', () => {
  const text = $('#mirror-input').value.trim();
  if (!text) return;
  $('#mirror-out').textContent = heuristicReflect(text);
});
