// 家长端 + 弹层：家长验证、家长中心（次数包）、好奇卡用完、打字提问、购买成功
// 价格配置（模拟后台下发）：launchPromo 开启特惠价，原价用「特惠结束后 ¥X」小字写在下方（不用划线价）；promoBadge 为特惠标签文案，留空则不显示。页面可在加载前设置 window.PRICING_CONFIG 覆盖。
const PRICING = Object.assign({ launchPromo: window.LAUNCH_PROMO ?? true, promoBadge: '上线特惠' }, window.PRICING_CONFIG);
const LAUNCH_PROMO = PRICING.launchPromo;
const PROMO_BADGE = LAUNCH_PROMO && PRICING.promoBadge ? PRICING.promoBadge : '';
const PACK_BASE = [
  { id: 'first', n: 1, list: 2, tag: '新用户专享', note: '仅限首次，体验一次完整流程' },
  { id: 'one', n: 1, list: 8, promo: 6, note: '临时想问一个' },
  { id: 'p10', n: 10, list: 69, promo: 49 },
  { id: 'p30', n: 30, list: 139, promo: 119, tag: '最多家长选', hot: true },
  { id: 'p50', n: 50, list: 189, promo: 169, tag: '最划算' },
];
const PACKS = PACK_BASE.map(p => { const on = LAUNCH_PROMO && p.promo != null; const price = on ? p.promo : p.list; return { ...p, price, was: on ? p.list : null, per: p.n > 1 ? String(+(price / p.n).toFixed(2)) : null }; });
const Was = ({ v, s = 12, en }) => v ? <span style={{ fontSize: s, fontWeight: 500, color: 'var(--ink-2)', whiteSpace: en ? 'normal' : 'nowrap', lineHeight: 1.3, textWrap: 'pretty' }}>{en ? `¥${v} after the launch offer` : `特惠结束后 ¥${v}`}</span> : null;

function ParentGate({ onBack, onPass }) {
  const [v, setV] = React.useState('');
  const [bad, setBad] = React.useState(false);
  const press = (k) => {
    if (k === 'del') { setV(v.slice(0, -1)); setBad(false); return; }
    const nv = (v + k).slice(0, 2); setV(nv);
    if (nv.length === 2) { if (nv === '42') setTimeout(onPass, 180); else { setBad(true); setTimeout(() => { setV(''); setBad(false); }, 650); } }
  };
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];
  return <Screen bg="#fff">
    <NavBack title="" onBack={onBack} />
    <div style={{ padding: '6px 28px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <span style={{ width: 56, height: 56, borderRadius: 18, background: 'var(--ink)', display: 'grid', placeItems: 'center' }}><Ic n="lock" s={28} c="#fff" /></span>
      <h1 style={{ ...H1, fontSize: 24, marginTop: 16 }}>请爸爸妈妈来回答</h1>
      <p style={{ margin: '6px 0 0', fontSize: 15, color: 'var(--ink-2)' }}>家长中心可以购买好奇卡和管理账号</p>
      <div style={{ marginTop: 26, fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: 44, lineHeight: 1 }}>6 × 7 = ?</div>
      <div style={{ display: 'flex', gap: 12, marginTop: 22, animation: bad ? 'k-shake .4s' : 'none' }}>
        {[0, 1].map(i => <div key={i} style={{ width: 64, height: 72, borderRadius: 18, border: `2px solid ${bad ? 'var(--coral-ink)' : v[i] ? 'var(--ink)' : 'var(--line-2)'}`, display: 'grid', placeItems: 'center', fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: 36, background: v[i] ? 'var(--sun-wash)' : '#fff' }}>{v[i] || ''}</div>)}
      </div>
      <div style={{ height: 22, marginTop: 10, fontSize: 14, fontWeight: 700, color: 'var(--coral-ink)' }}>{bad ? '不对哦，再想想' : ''}</div>
    </div>
    <div style={{ position: 'absolute', left: 28, right: 28, bottom: 44, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
      {keys.map((k, i) => k === '' ? <span key={i} /> : <button key={i} onClick={() => press(k)} className="k-btn" style={{ height: 60, borderRadius: 18, background: k === 'del' ? 'transparent' : 'var(--paper)', boxShadow: k === 'del' ? 'none' : 'inset 0 0 0 1.5px var(--line)', fontFamily: 'var(--f-num)', fontWeight: 700, fontSize: 26 }}>{k === 'del' ? <Ic n="back" /> : k}</button>)}
    </div>
  </Screen>;
}

function PackRow({ p, used, onBuy, busy, locked }) {
  if (p.id === 'first' && used) return null;
  const first = p.id === 'first';
  return <button disabled={locked} onClick={() => onBuy(p)} style={{ border: 0, cursor: locked ? 'default' : 'pointer', opacity: locked && !busy ? .45 : 1, transition: 'opacity .2s', font: 'inherit', color: 'var(--ink)', textAlign: 'left', display: 'grid', gridTemplateColumns: '52px 1fr auto', alignItems: 'center', gap: 12, padding: '14px 14px', borderRadius: 22, background: first ? 'var(--sun-wash)' : '#fff', boxShadow: p.hot ? 'inset 0 0 0 2.5px var(--ink)' : 'inset 0 0 0 1.5px var(--line)', position: 'relative' }}>
    {p.tag && <span style={{ position: 'absolute', top: -9, left: 14, fontSize: 11, fontWeight: 900, padding: '2px 8px', borderRadius: 99, background: p.hot ? 'var(--ink)' : first ? 'var(--coral-ink)' : 'var(--leaf-ink)', color: '#fff' }}>{p.tag}</span>}
    <span style={{ width: 52, height: 52, borderRadius: 16, background: 'var(--sun)', display: 'grid', placeItems: 'center', fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: 22, boxShadow: 'inset 0 -3px 0 var(--sun-deep)' }}>{p.n}</span>
    <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <b style={{ fontSize: 17 }}>{first ? '首次体验 · 1 张' : `${p.n} 张好奇卡`}</b>
      <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>{p.per ? `每张 ¥${p.per}` : p.note}</span>
    </span>
    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}><span style={{ minWidth: 72, height: 40, borderRadius: 99, padding: '0 14px', background: p.hot || first ? 'var(--sun)' : 'var(--paper)', boxShadow: p.hot || first ? '0 3px 0 var(--sun-deep)' : 'inset 0 0 0 1.5px var(--line-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: 18 }}>{busy ? <span style={{ width: 18, height: 18, borderRadius: 99, border: '2.5px solid var(--ink)', borderTopColor: 'transparent', animation: 'k-spin .8s linear infinite' }} /> : '¥' + p.price}</span><Was v={p.was} s={11} /></span>
  </button>;
}

// 购买：点套餐行即发起购买（没有"先选中再确认"这一步）→ 该行价格变 loading、其它行置灰锁定 → Apple 支付弹窗（系统 UI）→ 成功出 BoughtSheet；取消静默还原；失败 toast。原型里用 1.2s 模拟支付成功。
function ParentCenter({ cards = 3, firstUsed = false, onBack, onBuy, recent = VIDEOS.slice(1, 4) }) {
  const [pending, setPending] = React.useState(null);
  const tap = (p) => { if (pending) return; setPending(p.id); setTimeout(() => { setPending(null); onBuy(p); }, 1200); };
  const row = (n, t, d) => <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 52, padding: '0 16px', borderTop: '1px solid var(--line)' }}><Ic n={n} s={20} c="var(--ink-2)" /><span style={{ flex: 1, fontSize: 16 }}>{t}</span>{d && <span style={{ fontSize: 14, color: 'var(--ink-3)' }}>{d}</span>}<Ic n="chev" s={18} c="var(--ink-3)" /></div>;
  return <Screen>
    <style>{'@keyframes k-spin{to{transform:rotate(360deg)}}'}</style>
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <NavBack title="家长中心" onBack={onBack} />
      <div style={{ padding: '10px 18px 0', display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ borderRadius: 28, background: 'var(--ink)', color: '#fff', padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14, overflow: 'hidden', position: 'relative' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,.72)' }}>还剩好奇卡</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 2 }}><b style={{ fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: 52, lineHeight: 1, color: 'var(--sun)' }}>{cards}</b><span style={{ fontSize: 16 }}>张</span></div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,.72)', marginTop: 6 }}>1 张 = 1 个为什么 · 永久有效</div>
          </div>
          <Bot size={84} mood="happy" still />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '0 4px' }}><span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><b style={{ fontSize: 19 }}>添加好奇卡</b>{PROMO_BADGE && <span style={{ fontSize: 12, fontWeight: 900, padding: '2px 8px', borderRadius: 99, background: 'var(--coral-ink)', color: '#fff' }}>{PROMO_BADGE}</span>}</span><span style={{ fontSize: 13, color: 'var(--ink-2)' }}>不订阅 · 不自动续费</span></div>
          {PACKS.map(p => <PackRow key={p.id} p={p} used={firstUsed} onBuy={tap} busy={pending === p.id} locked={!!pending} />)}
          <div style={{ display: 'flex', gap: 8, fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.55, padding: '0 4px' }}><Ic n="shield" s={18} c="var(--leaf-ink)" /><span>视频没做出来，好奇卡自动退回。好奇卡跟随账号，换手机登录即可继续使用。购买由 Apple 账户支付。</span></div>
        </div>
        <div>
          <b style={{ fontSize: 19, padding: '0 4px' }}>孩子最近问了</b>
          <div style={{ marginTop: 12, borderRadius: 22, background: '#fff', boxShadow: 'inset 0 0 0 1.5px var(--line)', overflow: 'hidden' }}>
            {recent.map((v, i) => <div key={v.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderTop: i ? '1px solid var(--line)' : 0 }}>
              <div style={{ width: 42 }}><Cover v={v} scale={0.3} style={{ borderRadius: 8 }} /></div>
              <div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 700 }}>{v.q}</div><div style={{ fontSize: 13, color: 'var(--ink-3)' }}>{v.when} · 看了 3 遍</div></div>
            </div>)}
          </div>
        </div>
        <div style={{ borderRadius: 22, background: '#fff', boxShadow: 'inset 0 0 0 1.5px var(--line)', overflow: 'hidden' }}>
          <div style={{ marginTop: -1 }}>{row('gear', '账号与安全', 'mama@…')}{row('doc', '用户协议与隐私政策')}</div>
        </div>
        <button className="k-btn" style={{ minHeight: 44, background: 'transparent', color: 'var(--ink-3)', fontSize: 15 }}>退出登录</button>
      </div>
    </div>
  </Screen>;
}

function Sheet({ children, onClose }) {
  return <div onClick={onClose} style={{ position: 'absolute', inset: 0, zIndex: 40, background: 'rgba(31,41,51,.38)', display: 'flex', alignItems: 'flex-end' }}>
    <div onClick={e => e.stopPropagation()} style={{ width: '100%', background: '#fff', borderRadius: '32px 32px 0 0', padding: '14px 22px 44px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ width: 44, height: 5, borderRadius: 9, background: 'var(--line-2)', alignSelf: 'center' }} />{children}
    </div>
  </div>;
}

function OutOfCardsSheet({ onParent, onClose }) {
  return <Sheet onClose={onClose}>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 8, padding: '8px 0 4px' }}>
      <Bot size={96} mood="think" />
      <h2 style={{ ...H1, fontSize: 26, marginTop: 8 }}>好奇卡用完啦</h2>
      <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: 'var(--ink-2)' }}>把你的问题记在心里<br />请爸爸妈妈帮你添加好奇卡</p>
    </div>
    <button className="k-btn k-btn-dark" onClick={onParent}><Ic n="lock" s={19} c="#fff" />请爸爸妈妈来</button>
    <button className="k-btn k-btn-ghost" onClick={onClose}>先看看我的视频</button>
  </Sheet>;
}

function TypeSheet({ onAsk, onClose }) {
  const [t, setT] = React.useState('为什么下雨前蚂蚁要搬家？');
  return <Sheet onClose={onClose}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Bot size={48} mood="listen" still /><b style={{ fontSize: 18 }}>写下你的为什么</b></div>
    <textarea value={t} onChange={e => setT(e.target.value)} rows={3} style={{ resize: 'none', borderRadius: 20, border: '2px solid var(--ink)', background: 'var(--sun-wash)', padding: '14px 16px', font: '900 22px/1.4 var(--f-cn)', color: 'var(--ink)', outline: 'none' }} />
    <button className="k-btn k-btn-primary" onClick={() => onAsk(t)}>好了，问小问</button>
  </Sheet>;
}

function BoughtSheet({ n, onClose }) {
  return <Sheet onClose={onClose}>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 6, padding: '10px 0 4px' }}>
      <div style={{ position: 'relative' }}><Bot size={100} mood="happy" /><span style={{ position: 'absolute', right: -26, top: 6, background: 'var(--sun)', border: '2.5px solid var(--ink)', borderRadius: 14, padding: '2px 10px', fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: 22, transform: 'rotate(8deg)' }}>+{n}</span></div>
      <h2 style={{ ...H1, fontSize: 26, marginTop: 10 }}>已添加 {n} 张好奇卡</h2>
      <p style={{ margin: 0, fontSize: 16, color: 'var(--ink-2)' }}>可以把手机交给孩子了</p>
    </div>
    <button className="k-btn k-btn-primary" onClick={onClose}>好的</button>
  </Sheet>;
}

Object.assign(window, { PRICING, PROMO_BADGE, LAUNCH_PROMO, PACK_BASE, Was, PACKS, ParentGate, ParentCenter, PackRow, Sheet, OutOfCardsSheet, TypeSheet, BoughtSheet });
