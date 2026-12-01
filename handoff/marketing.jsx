// 宣传物料组件：App Store 截图、海报、封面模板、传单
function Phone({ s = 0.8, children, style, tilt = 0 }) {
  return <div style={{ width: 402 * s, height: 874 * s, flexShrink: 0, transform: tilt ? `rotate(${tilt}deg)` : undefined, ...style }}>
    <div style={{ transform: `scale(${s})`, transformOrigin: '0 0', width: 402, height: 874 }}><IOSDevice>{children}</IOSDevice></div>
  </div>;
}
// 字标与小问的头部对齐（不按标志整体外框居中，问号钩子会把视觉重心往上带）
function Mark({ dark, size = 15 }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
    <LogoMark h={size * 2} c={dark ? '#fff' : 'var(--ink)'} fill={dark ? 'var(--ink)' : '#fff'} />
    <b style={{ fontWeight: 900, fontSize: size, color: dark ? '#fff' : 'var(--ink)', letterSpacing: .2, display: 'flex', alignItems: 'baseline', marginTop: size * .74 }}><span style={{ fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: size * 1.04 }}>AI</span><span style={{ fontFamily: 'var(--f-cn)', margin: '0 .06em' }}>为什么</span><span style={{ fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: size * 1.04 }}>100</span></b>
  </div>;
}
const HL = ({ children, c = 'var(--sun)' }) => <span style={{ background: `linear-gradient(transparent 58%, ${c} 58%, ${c} 92%, transparent 92%)` }}>{children}</span>;
const MK = { fontFamily: 'var(--f-cn)', color: 'var(--ink)', position: 'relative', overflow: 'hidden', width: '100%', height: '100%' };
const QR = ({ s = 92, label = '扫码下载' }) => <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
  <div style={{ width: s, height: s, borderRadius: 12, background: '#fff', border: '2px dashed var(--ink-3)', display: 'grid', placeItems: 'center', fontSize: 12, color: 'var(--ink-3)', textAlign: 'center', lineHeight: 1.3 }}>二维码<br />占位</div>
  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-2)' }}>{label}</span>
</div>;

// —— App Store 截图（1290×2796 的 1/3） ——
const noopM = () => {};
const SHOTS = [
  { id: 's1', bg: 'var(--sun)', k: '孩子问一句', h: 'AI 画一段动画', sub: '把孩子的「为什么」做成约 100 秒的科普视频', el: <HomeScreen cards={3} />, bot: 'happy' },
  { id: 's2', bg: 'var(--sky)', k: '按住说话', h: '不会打字也能问', sub: '说完就松开，小问会再跟你确认一遍', el: <HomeScreen cards={3} recording transcript="为什么星星会眨" /> },
  { id: 's3', bg: 'var(--sun-wash)', k: '约 100 秒', h: '讲明白一个为什么', sub: '手绘动画 + 配音，孩子听得懂、记得住', el: <PlayerScreen /> },
  { id: 's4', bg: 'var(--leaf)', k: '在家就能试', h: '每段附一个小实验', sub: '看完动手做一做，再接着问下一个', el: <PlayerScreen />, scrollTo: 330 },
  { id: 's5', bg: 'var(--grape)', k: '问过的都在这', h: '随时再看一遍', sub: '孩子自己的「为什么」视频集', el: <VideosScreen cards={3} videos={VIDEOS.slice(1)} /> },
  { id: 's6', bg: 'var(--ink)', dark: true, k: '按次买好奇卡', h: '不订阅 · 不续费', sub: '1 张卡 = 1 个为什么，永久有效', el: <ParentCenter cards={11} firstUsed onBuy={noopM} /> },
];
function ScrollTo({ y, children }) {
  const r = React.useRef();
  React.useEffect(() => { const el = r.current && r.current.querySelector('[style*="overflow-y: auto"]'); if (el) el.scrollTop = y; });
  return <div ref={r} style={{ position: 'absolute', inset: 0 }}>{children}</div>;
}
function StoreShot({ d, i }) {
  const fg = d.dark ? '#fff' : 'var(--ink)';
  return <div style={{ ...MK, background: d.bg }}>
    <div style={{ position: 'absolute', left: 30, right: 30, top: 54, color: fg }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: 15, opacity: .7 }}>0{i + 1}</div>
      <div style={{ fontWeight: 900, fontSize: 40, lineHeight: 1.16, letterSpacing: -1, marginTop: 6 }}>{d.dark ? <span style={{ color: 'var(--sun)' }}>{d.k}</span> : d.k}<br />{d.h}</div>
      <div style={{ fontSize: 16, lineHeight: 1.5, marginTop: 12, color: d.dark ? 'rgba(255,255,255,.78)' : 'var(--ink-2)', fontWeight: 500 }}>{d.sub}</div>
    </div>
    <Phone s={0.84} style={{ position: 'absolute', left: (430 - 338) / 2, top: 268, filter: 'drop-shadow(0 24px 40px rgba(31,41,51,.22))' }}>{d.scrollTo ? <ScrollTo y={d.scrollTo}>{d.el}</ScrollTo> : d.el}</Phone>
    {d.bot && <Bot size={96} mood={d.bot} still style={{ position: 'absolute', right: 8, top: 214, transform: 'rotate(10deg)' }} />}
  </div>;
}

// —— 小红书 3:4 ——
function XhsHook() {
  return <div style={{ ...MK, background: 'var(--paper)' }}>
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(var(--line-2) 1.2px, transparent 1.2px)', backgroundSize: '22px 22px', opacity: .7 }} />
    <div style={{ position: 'absolute', left: 36, top: 40, right: 36 }}>
      <Mark size={14} />
      <div style={{ fontWeight: 900, fontSize: 46, lineHeight: 1.14, letterSpacing: -1.2, marginTop: 22 }}>娃一天问<br /><HL>100 个为什么</HL><br />我终于接得住了</div>
      <div style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--ink-2)', marginTop: 14, maxWidth: 250 }}>孩子按住说话提问，AI 画一段约 100 秒的手绘动画讲给他听。</div>
    </div>
    <Phone s={0.58} tilt={6} style={{ position: 'absolute', right: 26, bottom: -120, filter: 'drop-shadow(0 20px 30px rgba(31,41,51,.2))' }}><PlayerScreen /></Phone>
    <div style={{ position: 'absolute', left: 36, bottom: 44, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {['为什么冰会浮在水上？', '为什么恐龙会灭绝？', '为什么月亮跟着我走？'].map((q, i) => <span key={q} style={{ alignSelf: 'flex-start', background: ['var(--sky)', 'var(--sun-soft)', 'var(--grape)'][i], borderRadius: 18, padding: '9px 14px', fontWeight: 700, fontSize: 15, transform: `rotate(${[-2, 1.5, -1][i]}deg)` }}>{q}</span>)}
    </div>
    <div style={{ position: 'absolute', left: 170, bottom: 168, transform: 'rotate(-8deg)', background: 'var(--ink)', color: '#fff', borderRadius: 16, padding: '8px 14px', fontWeight: 900, fontSize: 16, textAlign: 'center', lineHeight: 1.25 }}>首次体验<br /><span style={{ fontFamily: 'var(--f-num)', fontSize: 30, color: 'var(--sun)' }}>¥2</span></div>
  </div>;
}
function XhsGrid() {
  const vs = VIDEOS.slice(1, 5);
  return <div style={{ ...MK, background: 'var(--sun-wash)', padding: '36px 30px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Mark size={14} /><span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)' }}>真实提问 · 真实成片</span></div>
    <div style={{ fontWeight: 900, fontSize: 38, lineHeight: 1.18, letterSpacing: -1, marginTop: 18 }}>我家 5 岁娃<br />这周问的 <HL>4 个为什么</HL></div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 14, width: 304, margin: '22px auto 0' }}>
      {vs.map((v, i) => <div key={i} style={{ position: 'relative' }}><Cover v={v} scale={0.9} style={{ boxShadow: '0 0 0 1.5px var(--ink)' }} /><span style={{ position: 'absolute', left: 6, bottom: 6, background: 'var(--ink)', color: '#fff', borderRadius: 7, fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: 12, padding: '1px 6px' }}>{v.dur || '1:40'}</span></div>)}
    </div>
    <div style={{ position: 'absolute', left: 30, right: 30, bottom: 30, display: 'flex', alignItems: 'center', gap: 12 }}>
      <Bot size={58} mood="happy" still />
      <div style={{ fontSize: 15, lineHeight: 1.5, fontWeight: 700 }}>App Store 搜「AI为什么100」<br /><span style={{ fontWeight: 500, color: 'var(--ink-2)' }}>首次体验 ¥2 · 按次购买不订阅</span></div>
    </div>
  </div>;
}

// —— 朋友圈 9:16 ——
function MomentsPoster() {
  const qs = [['为什么会打雷？', 'var(--sky)', 40, 230, -6], ['为什么猫咪眼睛会发光？', 'var(--leaf)', 230, 196, 5], ['为什么吃饱了想睡觉？', 'var(--coral)', 28, 520, 4], ['为什么月亮跟着我走？', 'var(--grape)', 262, 556, -5]];
  return <div style={{ ...MK, background: 'var(--sun)' }}>
    <div style={{ position: 'absolute', left: -80, right: -80, top: 260, height: 420, borderRadius: '50%', background: 'var(--sun-soft)' }} />
    <div style={{ position: 'absolute', left: 36, top: 50 }}><Mark size={15} /></div>
    <div style={{ position: 'absolute', left: 36, right: 36, top: 100, fontWeight: 900, fontSize: 46, lineHeight: 1.14, letterSpacing: -1.2 }}>孩子的为什么<br />小问画给他看</div>
    {qs.map(([q, bg, x, y, r]) => <span key={q} style={{ position: 'absolute', left: x, top: y, background: bg, border: '2px solid var(--ink)', borderRadius: 20, padding: '9px 14px', fontWeight: 700, fontSize: 16, transform: `rotate(${r}deg)` }}>{q}</span>)}
    <Bot size={200} mood="listen" still style={{ position: 'absolute', left: 170, top: 300 }} />
    <div style={{ position: 'absolute', left: 24, right: 24, bottom: 28, background: '#fff', borderRadius: 28, padding: 20, display: 'flex', gap: 16, alignItems: 'center', border: '2px solid var(--ink)' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {['按住说话提问', 'AI 手绘 + 配音', '100 秒讲明白'].map((s, i) => <span key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 16, fontWeight: 700 }}><b style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--ink)', color: '#fff', fontFamily: 'var(--f-num)', fontSize: 13, display: 'grid', placeItems: 'center' }}>{i + 1}</b>{s}</span>)}
        <span style={{ marginTop: 6, fontSize: 14, color: 'var(--ink-2)' }}>首次体验 <b style={{ fontFamily: 'var(--f-num)', fontSize: 20, color: 'var(--ink)' }}>¥2</b> · 不订阅</span>
      </div>
      <QR s={100} label="长按识别下载" />
    </div>
  </div>;
}

// —— 抖音 / 视频号封面模板 ——
function CoverTpl({ ratio = '3:4', no = '05', a = '为什么', b = '冰会浮在水上', t = 'sky' }) {
  const tall = ratio === '9:16'; const tp = TOPICS[t];
  return <div style={{ ...MK, background: '#FAF6EE', padding: tall ? '64px 34px 40px' : '34px 30px 28px', display: 'flex', flexDirection: 'column', gap: tall ? 22 : 16 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ background: 'var(--ink)', color: '#fff', fontWeight: 900, fontSize: 15, padding: '5px 10px', borderRadius: 8 }}>AI为什么100</span>
      <span style={{ fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: 18 }}>第 {no} 问</span>
    </div>
    <div style={{ fontWeight: 900, fontSize: tall ? 66 : 60, lineHeight: 1.1, letterSpacing: -2 }}>{a}<br /><HL c="var(--sun-soft)">{b}？</HL></div>
    <div style={{ flex: 1, borderRadius: 22, background: tp.bg, border: '3px solid var(--ink)', display: 'grid', placeItems: 'center', color: tp.fg, fontWeight: 700, fontSize: 16, position: 'relative' }}>
      关键画面（从成片截一帧）
      <Bot size={tall ? 92 : 74} mood="happy" still style={{ position: 'absolute', right: -10, bottom: -18, transform: 'rotate(8deg)' }} />
    </div>
    <div style={{ display: 'flex', gap: 8, fontSize: 15, fontWeight: 700, color: 'var(--ink-2)' }}>{['孩子问的', 'AI 画的', '100 秒讲完'].map(s => <span key={s} style={{ padding: '4px 10px', borderRadius: 99, boxShadow: 'inset 0 0 0 1.5px var(--line-2)' }}>{s}</span>)}</div>
  </div>;
}

// —— 线下传单 A5 ——
function FlierFront() {
  return <div style={{ ...MK, background: 'var(--sun)', padding: '40px 40px 36px', display: 'flex', flexDirection: 'column' }}>
    <Mark size={16} />
    <div style={{ fontWeight: 900, fontSize: 52, lineHeight: 1.12, letterSpacing: -1.5, marginTop: 30 }}>孩子的<br />「为什么」<br />小问画给他看</div>
    <div style={{ fontSize: 18, lineHeight: 1.6, marginTop: 14, maxWidth: 300, fontWeight: 500 }}>按住说话提问，AI 画一段约 100 秒的手绘科普动画，配音讲解，附一个在家小实验。</div>
    <Bot size={190} mood="happy" still style={{ position: 'absolute', right: 30, top: 300 }} />
    <div style={{ marginTop: 'auto', background: '#fff', border: '2.5px solid var(--ink)', borderRadius: 28, padding: '20px 22px', display: 'flex', alignItems: 'center', gap: 18 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink-2)' }}>新用户首次体验</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}><b style={{ fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: 64, lineHeight: 1 }}>¥2</b><span style={{ fontSize: 16, fontWeight: 700 }}>问 1 个为什么</span></div>
        <div style={{ fontSize: 14, color: 'var(--ink-2)', marginTop: 6 }}>App Store 搜「AI为什么100」</div>
      </div>
      <QR s={110} label="扫码下载" />
    </div>
  </div>;
}
function FlierBack() {
  const pts = [['shield', '讲解内容经过核对', '每段视频都会对照资料核对说法，不讲含糊的知识。'], ['lock', '家长注册，孩子来问', '购买和设置都在家长验证之后，孩子碰不到。'], ['card', '按次购买，不订阅', '好奇卡永久有效；视频没做出来自动退回。']];
  return <div style={{ ...MK, background: 'var(--paper)', padding: '40px 40px 36px', display: 'flex', flexDirection: 'column', gap: 22 }}>
    <div style={{ fontWeight: 900, fontSize: 32, lineHeight: 1.2, letterSpacing: -.8 }}>写给爸爸妈妈</div>
    {pts.map(([n, t, d]) => <div key={t} style={{ display: 'flex', gap: 14 }}>
      <span style={{ width: 44, height: 44, borderRadius: 14, background: 'var(--sun)', display: 'grid', placeItems: 'center', flexShrink: 0 }}><Ic n={n} s={22} /></span>
      <div><b style={{ fontSize: 18 }}>{t}</b><div style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--ink-2)', marginTop: 3 }}>{d}</div></div>
    </div>)}
    <div style={{ background: '#fff', borderRadius: 22, boxShadow: 'inset 0 0 0 1.5px var(--line-2)', padding: '6px 18px' }}>
      {PACKS.map((p, i) => <div key={p.id} style={{ display: 'flex', alignItems: 'center', minHeight: 44, borderTop: i ? '1px solid var(--line)' : 0, fontSize: 16 }}>
        <span style={{ flex: 1, fontWeight: 700 }}>{p.id === 'first' ? '首次体验 1 张' : p.id === 'one' ? '单张' : `${p.n} 张`}</span>
        <span style={{ color: 'var(--ink-2)', fontSize: 14, marginRight: 14 }}>{p.per ? `¥${p.per}/张` : ''}</span>
        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', padding: '4px 0' }}><b style={{ fontFamily: 'var(--f-num)', fontSize: 20, lineHeight: 1.1 }}>¥{p.price}</b><Was v={p.was} s={11} /></span>
      </div>)}
    </div>
    <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}><Mark size={15} /><span style={{ flex: 1 }} /><QR s={84} label="扫码下载" /></div>
  </div>;
}

Object.assign(window, { Phone, Mark, HL, QR, SHOTS, StoreShot, XhsHook, XhsGrid, MomentsPoster, CoverTpl, FlierFront, FlierBack });
