// 共享：图标、小问机器人（占位形象）、基础组件、演示数据
const KI = {
  mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  play: 'M8 5.5v13l11-6.5z',
  pause: 'M8 5h3v14H8zM13 5h3v14h-3z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  ask: 'M12 21a9 9 0 1 0-8-4.9L3 21l4.9-1A9 9 0 0 0 12 21zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4M12 17h.01',
  keyboard: 'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10',
  redo: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  chev: 'M9 6l6 6-6 6',
  back: 'M15 6l-6 6 6 6',
  close: 'M6 6l12 12M18 6L6 18',
  card: 'M5 4h14v16H5zM12 8.5l1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z',
  flask: 'M9 3h6M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3M7.5 15h9',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',
  gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z',
  shield: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z M8.5 12l2.5 2.5 4.5-5',
  doc: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5',
  restore: 'M20 12a8 8 0 1 1-2.4-5.7M20 4v4h-4',
};
function Ic({ n, s = 22, w = 2, c = 'currentColor', fill = 'none', style }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}><path d={KI[n]} /></svg>;
}

// 小问：占位形象（几何拼成），mood: idle | listen | think | paint | happy
function Bot({ size = 120, mood = 'idle', still = false, style }) {
  const S = size, b = Math.max(2, S * 0.032), ink = '#1F2933';
  const anim = (a) => (still ? 'none' : a);
  const abs = (o) => ({ position: 'absolute', ...o });
  const eye = (side) => {
    const base = { position: 'absolute', top: '30%', [side]: '20%', background: 'var(--sun)', transformOrigin: 'center' };
    if (mood === 'happy' || mood === 'paint') return <div style={{ ...base, top: '30%', width: '22%', height: '22%', background: 'transparent', borderTop: `${S * 0.05}px solid var(--sun)`, borderRadius: '999px 999px 0 0' }} />;
    if (mood === 'listen') return <div style={{ ...base, top: '22%', width: '23%', height: '44%', borderRadius: 999, animation: anim('k-blink 3.4s infinite') }} />;
    if (mood === 'think') return <div style={{ ...base, top: '18%', [side]: side === 'left' ? '26%' : '14%', width: '17%', height: '30%', borderRadius: 999 }} />;
    return <div style={{ ...base, width: '18%', height: '36%', borderRadius: 999, animation: anim('k-blink 4s infinite') }} />;
  };
  return (
    <div style={{ position: 'relative', width: S, height: S * 1.05, flexShrink: 0, animation: anim(mood === 'paint' ? 'k-bob 1.1s ease-in-out infinite' : 'k-bob 3.2s ease-in-out infinite'), ...style }} aria-label="小问">
      <div style={abs({ left: '48.25%', top: '6%', width: '3.5%', height: '18%', background: ink, borderRadius: 4 })} />
      <div style={abs({ left: '42%', top: 0, width: '16%', height: '15.2%', borderRadius: '50%', background: 'var(--sun)', border: `${b}px solid ${ink}`, animation: anim(mood === 'listen' ? 'k-glow 1s infinite' : 'none') })} />
      <div style={abs({ left: '4%', top: '44%', width: '10%', height: '22%', borderRadius: 999, background: 'var(--sun)', border: `${b}px solid ${ink}` })} />
      <div style={abs({ right: '4%', top: '44%', width: '10%', height: '22%', borderRadius: 999, background: 'var(--sun)', border: `${b}px solid ${ink}` })} />
      <div style={abs({ left: '27%', top: '78%', width: '46%', height: '26%', borderRadius: '30% 30% 42% 42%', background: 'var(--sun)', border: `${b}px solid ${ink}` })} />
      <div style={abs({ left: '10%', top: '20%', width: '80%', height: '62%', borderRadius: '36%', background: '#fff', border: `${b}px solid ${ink}` })}>
        <div style={abs({ left: '11%', top: '13%', right: '11%', bottom: '15%', borderRadius: '30%', background: ink, overflow: 'hidden' })}>
          {eye('left')}{eye('right')}
          {mood !== 'listen' && mood !== 'think' && <div style={abs({ left: '40%', top: '70%', width: '20%', height: '12%', borderBottom: `${S * 0.035}px solid var(--sun)`, borderRadius: '0 0 999px 999px' })} />}
          {mood === 'listen' && <div style={abs({ left: '43%', top: '74%', width: '14%', height: '14%', borderRadius: '50%', background: 'var(--sun)' })} />}
          {mood === 'think' && <div style={abs({ left: '36%', top: '74%', width: '26%', height: S * 0.03, borderRadius: 9, background: 'var(--sun)' })} />}
          <div style={abs({ left: '8%', top: '62%', width: '13%', height: '10%', borderRadius: '50%', background: 'oklch(0.72 0.12 30)', opacity: 0.8 })} />
          <div style={abs({ right: '8%', top: '62%', width: '13%', height: '10%', borderRadius: '50%', background: 'oklch(0.72 0.12 30)', opacity: 0.8 })} />
        </div>
      </div>
      {mood === 'paint' && <div style={abs({ right: '-14%', top: '60%', width: '30%', height: '8%', transformOrigin: '0% 50%', animation: anim('k-tilt .9s ease-in-out infinite') })}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: '70%', height: '100%', background: ink, borderRadius: 9 }} />
        <div style={{ position: 'absolute', right: 0, top: '-40%', width: '34%', height: '180%', background: 'var(--sky-ink)', borderRadius: '20% 60% 60% 20%', border: `${b * .7}px solid ${ink}` }} />
      </div>}
    </div>
  );
}

function CardPill({ n, onClick }) {
  return <button onClick={onClick} className="k-btn" style={{ height: 40, padding: '0 14px 0 8px', background: 'var(--card)', boxShadow: 'inset 0 0 0 1.5px var(--line)', fontSize: 15, gap: 6 }}>
    <span style={{ width: 26, height: 26, borderRadius: 8, background: 'var(--sun)', display: 'grid', placeItems: 'center' }}><Ic n="card" s={16} w={2} /></span>
    <span><b style={{ fontFamily: 'var(--f-num)', fontSize: 18, fontWeight: 800 }}>{n}</b> 张好奇卡</span>
  </button>;
}
function ParentPill({ onClick }) {
  return <button onClick={onClick} className="k-btn" style={{ height: 40, padding: '0 14px', background: 'var(--card)', boxShadow: 'inset 0 0 0 1.5px var(--line)', fontSize: 15, gap: 5, color: 'var(--ink-2)' }}><Ic n="lock" s={17} />家长</button>;
}
function TopBar({ cards, onParent, onCards }) {
  return <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '58px 18px 0' }}><CardPill n={cards} onClick={onCards} /><ParentPill onClick={onParent} /></div>;
}
function NavBack({ title, onBack, right }) {
  return <div style={{ display: 'grid', gridTemplateColumns: '44px 1fr 44px', alignItems: 'center', padding: '56px 14px 6px' }}>
    <button onClick={onBack} className="k-btn" style={{ width: 44, height: 44, background: 'var(--card)', boxShadow: 'inset 0 0 0 1.5px var(--line)' }}><Ic n="back" /></button>
    <div style={{ textAlign: 'center', fontWeight: 700, fontSize: 17 }}>{title}</div>
    <div>{right}</div>
  </div>;
}
function TabBar({ tab, onTab }) {
  const item = (id, n, label) => <button onClick={() => onTab && onTab(id)} className="k-btn" style={{ flex: 1, height: 52, gap: 6, fontSize: 15, background: tab === id ? 'var(--ink)' : 'transparent', color: tab === id ? '#fff' : 'var(--ink-2)' }}><Ic n={n} s={20} />{label}</button>;
  return <div style={{ position: 'absolute', left: 50, right: 50, bottom: 30, height: 62, padding: 5, borderRadius: 999, background: 'rgba(255,255,255,.92)', boxShadow: '0 8px 24px rgba(31,41,51,.12), inset 0 0 0 1.5px var(--line)', display: 'flex', gap: 4, zIndex: 30 }}>{item('home', 'ask', '提问')}{item('videos', 'grid', '我的视频')}</div>;
}
function Screen({ children, bg = 'var(--paper)', style }) {
  return <div style={{ position: 'absolute', inset: 0, background: bg, fontFamily: 'var(--f-cn)', color: 'var(--ink)', overflow: 'hidden', ...style }}>{children}</div>;
}

const TOPICS = {
  sky: { name: '天空', bg: 'var(--sky)', fg: 'var(--sky-ink)' },
  leaf: { name: '动物', bg: 'var(--leaf)', fg: 'var(--leaf-ink)' },
  coral: { name: '身体', bg: 'var(--coral)', fg: 'var(--coral-ink)' },
  grape: { name: '宇宙', bg: 'var(--grape)', fg: 'var(--grape-ink)' },
};
const EXAMPLES = [
  { t: 'sky', q: '为什么会打雷？' },
  { t: 'leaf', q: '为什么猫咪的眼睛晚上会发光？' },
  { t: 'coral', q: '为什么吃饱了会想睡觉？' },
  { t: 'grape', q: '为什么月亮会跟着我走？' },
];
const VIDEOS = [
  // v0 = 制作中示例（无封面）；v1–v4 = 频道真实成片（封面取自 videos/issue-*/out）
  { id: 'v0', q: '为什么猫咪的眼睛晚上会发光？', t: 'leaf', status: 'making' },
  { id: 'v1', q: '为什么会打雷？', t: 'sky', img: 'assets/cover-thunder.jpg', sec: 105, when: '今天', sum: '云里的冰粒撞来撞去带上了电，憋不住就变成闪电；空气被猛地推开，就发出「轰隆隆」。', exp: '把气球在头发上蹭一蹭，再靠近耳朵，听听有没有噼啪声。', next: '闪电为什么总是弯弯曲曲的呢？' },
  { id: 'v2', q: '为什么冰会浮在水上？', t: 'sky', img: 'assets/cover-ice.jpg', sec: 83, when: '昨天', sum: '水结冰时，小水分子手拉手搭成有空隙的架子，同样大的冰比水轻，就浮起来了。', exp: '在塑料杯里装半杯水，沿水面画一条线，请大人放进冷冻室；冻好后看看，冰面是不是比线高了。', next: '冬天的窗户上，为什么会结出冰花？' },
  { id: 'v3', q: '为什么恐龙会灭绝？', t: 'leaf', img: 'assets/cover-dino.jpg', sec: 104, when: '10月12日', sum: '一颗小行星撞上地球，尘土挡住阳光，食物链断了；长羽毛的小恐龙活了下来，变成了小鸟。', exp: '在盆里铺一层面粉，撒一点可可粉，扔下一颗小石子，看看「陨石坑」长什么样。', next: '小鸟的祖先又是怎么学会飞的？' },
  { id: 'v4', q: '手指泡水为什么会起皱？', t: 'coral', img: 'assets/cover-fingers.jpg', sec: 105, when: '10月10日', sum: '泡久了，神经让指尖的小血管变细，里面变瘪，外皮只好挤出皱纹。', exp: '洗澡时请大人调好温水，泡一会儿后比一比手指和手背。', next: '指纹又是从哪儿来的呢？' },
].map(v => v.sec ? { ...v, dur: `${Math.floor(v.sec / 60)}:${String(v.sec % 60).padStart(2, '0')}` } : v);

// 仿成片封面（无封面图时用排版代替：米色底 + 大字 + 第二行高亮）
function FauxCover({ q, t = 'sky', scale = 1, style }) {
  const tp = TOPICS[t]; const s = scale;
  const m = q.replace(/[？?]$/, '').match(/^(为什么)(.*)$/) || ['', '', q];
  return <div style={{ aspectRatio: '3/4', background: '#FAF6EE', borderRadius: 18 * s, padding: 14 * s, display: 'flex', flexDirection: 'column', gap: 8 * s, overflow: 'hidden', position: 'relative', ...style }}>
    <span style={{ alignSelf: 'flex-start', background: 'var(--ink)', color: '#fff', fontSize: 9 * s, fontWeight: 700, padding: `${2 * s}px ${6 * s}px`, borderRadius: 4 * s }}>AI为什么100</span>
    <div style={{ fontWeight: 900, fontSize: 19 * s, lineHeight: 1.18, letterSpacing: -0.5 * s }}>{m[1]}<br /><span style={{ background: `linear-gradient(transparent 55%, var(--sun-soft) 55%)` }}>{m[2]}？</span></div>
    <div style={{ flex: 1, borderRadius: 10 * s, background: tp.bg, border: `${1.5 * s}px solid var(--ink)`, display: 'grid', placeItems: 'center', color: tp.fg, fontSize: 11 * s, fontWeight: 700 }}>关键画面</div>
  </div>;
}
function Cover({ v, scale = 1, style }) {
  if (v.img) return <img src={v.img} alt={v.q} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: 18 * scale, display: 'block', ...style }} />;
  return <FauxCover q={v.q} t={v.t} scale={scale} style={style} />;
}

// 品牌标志（方案 A：小问的头 = 问号的点）；源文件见 brand/
function LogoMark({ h = 40, c = '#1F2933', fill = '#fff', eye = '#FFB300', mono }) {
  return <svg height={h} viewBox="4 6 92 92" style={{ display: 'block', flexShrink: 0 }} aria-label="AI为什么100">
    <path d="M38 22a12 12 0 1 1 18 10.4c-3.6 2-6 4.6-6 8.6v2" fill="none" stroke={c} strokeWidth="6.5" strokeLinecap="round" />
    <rect x="12" y="44" width="76" height="50" rx="22" fill={mono ? 'none' : fill} stroke={c} strokeWidth="6.5" />
    {!mono && <rect x="22" y="53" width="56" height="32" rx="12" fill={c} />}
    <rect x="34" y="60" width="8" height="13" rx="4" fill={mono ? c : eye} /><rect x="58" y="60" width="8" height="13" rx="4" fill={mono ? c : eye} />
    <path d="M45 77.5q5 4 10 0" fill="none" stroke={mono ? c : eye} strokeWidth="3.6" strokeLinecap="round" />
  </svg>;
}

Object.assign(window, { LogoMark, Ic, Bot, CardPill, ParentPill, TopBar, NavBack, TabBar, Screen, TOPICS, EXAMPLES, VIDEOS, FauxCover, Cover });
