// 孩子端屏幕：欢迎/注册、提问（含录音、确认）、制作、我的视频、播放
const H1 = { fontWeight: 900, fontSize: 30, lineHeight: 1.2, letterSpacing: -0.6, margin: 0, textWrap: 'pretty' };

function WelcomeScreen({ onStart, onLogin }) {
  return <Screen bg="var(--sun-wash)">
    <div style={{ position: 'absolute', left: -60, right: -60, top: 120, height: 420, borderRadius: '50%', background: 'var(--sun-soft)' }} />
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '150px 28px 0', textAlign: 'center' }}>
      <Bot size={170} mood="happy" />
      <div style={{ marginTop: 26, fontFamily: 'var(--f-num)', fontWeight: 800, fontSize: 20, color: 'var(--sun-deep)', letterSpacing: 1 }}>AI为什么100</div>
      <h1 style={{ ...H1, fontSize: 32, marginTop: 6 }}>你好，我是小问</h1>
      <p style={{ fontSize: 18, lineHeight: 1.6, color: 'var(--ink-2)', margin: '12px 0 0', textWrap: 'pretty' }}>你问我一个「为什么」<br />我画一段约 100 秒的动画讲给你听</p>
    </div>
    <div style={{ position: 'absolute', left: 24, right: 24, bottom: 52, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 10 }}>
        {['按住说话', 'AI 画画配音', '100 秒讲明白'].map((s, i) => <span key={s} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 700, color: 'var(--ink-2)' }}><b style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--ink)', color: '#fff', fontFamily: 'var(--f-num)', fontSize: 13, display: 'grid', placeItems: 'center' }}>{i + 1}</b>{s}</span>)}
      </div>
      <button className="k-btn k-btn-dark" onClick={onStart}>请爸爸妈妈来注册</button>
      <button className="k-btn" onClick={onLogin} style={{ minHeight: 48, background: 'transparent', fontSize: 16, color: 'var(--ink-2)' }}>已有账号，登录</button>
    </div>
  </Screen>;
}

function Field({ label, value, ph, type, hint }) {
  return <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-2)' }}>{label}</span>
    <input defaultValue={value} placeholder={ph} type={type || 'text'} style={{ height: 54, borderRadius: 16, border: '1.5px solid var(--line-2)', background: '#fff', padding: '0 16px', font: '500 17px var(--f-cn)', color: 'var(--ink)', outline: 'none' }} />
    {hint && <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>{hint}</span>}
  </label>;
}
function RegisterScreen({ onBack, onDone }) {
  return <Screen bg="#fff">
    <NavBack title="家长注册" onBack={onBack} />
    <div style={{ padding: '14px 24px 0', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        <Bot size={64} mood="idle" />
        <div><h1 style={{ ...H1, fontSize: 24 }}>家长注册，孩子来问</h1><p style={{ margin: '4px 0 0', fontSize: 15, color: 'var(--ink-2)' }}>孩子不需要单独账号</p></div>
      </div>
      <Field label="家长邮箱" value="mama@example.com" />
      <Field label="密码" value="••••••••" type="password" hint="至少 8 位" />
      <Field label="邀请码（内测期）" ph="填写收到的邀请码" />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderRadius: 18, background: 'var(--sun-wash)' }}>
        <span style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--sun)', display: 'grid', placeItems: 'center' }}><Ic n="card" /></span>
        <div style={{ fontSize: 15, lineHeight: 1.45 }}><b>注册送 1 张好奇卡</b><br /><span style={{ color: 'var(--ink-2)' }}>1 张卡 = 问 1 个为什么</span></div>
      </div>
      <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.5 }}>
        <span style={{ width: 22, height: 22, borderRadius: 7, background: 'var(--ink)', display: 'grid', placeItems: 'center', flexShrink: 0, marginTop: 1 }}><Ic n="check" s={15} c="#fff" w={3} /></span>
        <span>我是家长，已阅读并同意 <a href="#">用户协议</a> 和 <a href="#">隐私政策</a></span>
      </label>
    </div>
    <div style={{ position: 'absolute', left: 24, right: 24, bottom: 48 }}><button className="k-btn k-btn-primary" style={{ width: '100%' }} onClick={onDone}>注册，开始提问</button></div>
  </Screen>;
}

function MicButton({ recording, onDown, onUp }) {
  return <div style={{ position: 'relative', width: 184, height: 184, display: 'grid', placeItems: 'center' }}>
    {recording && [0, .6].map(d => <span key={d} style={{ position: 'absolute', inset: 6, borderRadius: '50%', border: '3px solid var(--sun)', animation: `k-ring 1.2s ${d}s ease-out infinite` }} />)}
    <button onPointerDown={onDown} onPointerUp={onUp} onPointerLeave={recording ? onUp : undefined} aria-label={recording ? '松开结束' : '按住说话'}
      style={{ width: 172, height: 172, borderRadius: '50%', border: '4px solid var(--ink)', background: 'var(--sun)', boxShadow: recording ? '0 2px 0 var(--ink)' : '0 8px 0 var(--ink)', transform: recording ? 'translateY(6px) scale(.97)' : 'none', transition: 'all .12s', display: 'grid', placeItems: 'center', cursor: 'pointer', touchAction: 'none', userSelect: 'none' }}>
      {recording ? <div style={{ display: 'flex', gap: 6, alignItems: 'center', height: 56 }}>{[0, .15, .3, .45, .2].map((d, i) => <span key={i} style={{ width: 9, height: 56, borderRadius: 9, background: 'var(--ink)', animation: `k-wave .7s ${d}s ease-in-out infinite` }} />)}</div> : <Ic n="mic" s={64} w={2.4} />}
    </button>
  </div>;
}

function HomeScreen({ cards = 3, recording, transcript = '', confirmQ, onParent, onCards, onDown, onUp, onPick, onType, tab = 'home', onTab, onAsk, onRedo }) {
  return <Screen bg={recording ? 'var(--sun-wash)' : 'var(--paper)'} style={{ transition: 'background .2s' }}>
    <div style={{ opacity: recording ? 0 : 1, transition: 'opacity .15s' }}><TopBar cards={cards} onParent={onParent} onCards={onCards} /></div>
    {!recording ? <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '18px 22px 0' }}>
      <Bot size={78} mood="idle" />
      <div style={{ position: 'relative', background: '#fff', borderRadius: 22, padding: '12px 16px', boxShadow: 'inset 0 0 0 1.5px var(--line)' }}>
        <span style={{ position: 'absolute', left: -7, top: 24, width: 14, height: 14, background: '#fff', transform: 'rotate(45deg)', boxShadow: '-1.5px 1.5px 0 0 var(--line)' }} />
        <div style={{ fontWeight: 900, fontSize: 24, lineHeight: 1.25, position: 'relative' }}>今天，你想问<br />什么为什么？</div>
      </div>
    </div> : <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '6px 26px 0', textAlign: 'center', minHeight: 300 }}>
      <Bot size={104} mood="listen" />
      <div style={{ marginTop: 14, fontSize: 15, fontWeight: 700, color: 'var(--sun-deep)' }}>小问在听…</div>
      <div style={{ marginTop: 8, fontWeight: 900, fontSize: 30, lineHeight: 1.3, minHeight: 80, textWrap: 'pretty' }}>{transcript || '说吧，我在听'}<span style={{ display: 'inline-block', width: 3, height: 30, background: 'var(--ink)', marginLeft: 3, verticalAlign: -4, animation: 'k-caret 1s infinite' }} /></div>
    </div>}
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: recording ? 6 : 22 }}>
      <MicButton recording={recording} onDown={onDown} onUp={onUp} />
      <div style={{ marginTop: 10, fontWeight: 900, fontSize: 20 }}>{recording ? '说完就松开' : '按住说话'}</div>
      {!recording && <button className="k-btn" onClick={onType} style={{ marginTop: 8, height: 44, padding: '0 16px', background: 'transparent', color: 'var(--ink-2)', fontSize: 15, gap: 6 }}><Ic n="keyboard" s={19} />打字提问</button>}
    </div>
    {!recording && <div style={{ padding: '10px 18px 0' }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-2)', margin: '0 4px 10px' }}>不知道问什么？点一个试试</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {EXAMPLES.map(e => { const tp = TOPICS[e.t]; return <button key={e.q} onClick={() => onPick && onPick(e.q)} style={{ border: 0, textAlign: 'left', cursor: 'pointer', background: tp.bg, borderRadius: 20, padding: '12px 14px', minHeight: 86, display: 'flex', flexDirection: 'column', gap: 6, font: 'inherit', color: 'var(--ink)' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: tp.fg }}>{tp.name}</span>
          <span style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.35 }}>{e.q}</span>
        </button>; })}
      </div>
    </div>}
    {!recording && <TabBar tab={tab} onTab={onTab} />}
    {confirmQ && <ConfirmSheet q={confirmQ} cards={cards} onAsk={onAsk} onRedo={onRedo} />}
  </Screen>;
}

function ConfirmSheet({ q, cards, onAsk, onRedo }) {
  return <div style={{ position: 'absolute', inset: 0, zIndex: 40, background: 'rgba(31,41,51,.38)', display: 'flex', alignItems: 'flex-end' }}>
    <div style={{ width: '100%', background: '#fff', borderRadius: '32px 32px 0 0', padding: '14px 22px 44px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ width: 44, height: 5, borderRadius: 9, background: 'var(--line-2)', alignSelf: 'center' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Bot size={52} mood="happy" /><span style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink-2)' }}>你想问的是：</span></div>
      <div style={{ background: 'var(--sun-wash)', borderRadius: 22, padding: '18px 18px', fontWeight: 900, fontSize: 26, lineHeight: 1.3, textWrap: 'pretty' }}>{q}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--ink-2)' }}><Ic n="card" s={17} />用掉 1 张好奇卡，还剩 {Math.max(0, cards - 1)} 张</div>
      <button className="k-btn k-btn-primary" onClick={onAsk}>就问这个！</button>
      <button className="k-btn k-btn-ghost" onClick={onRedo}><Ic n="redo" s={19} />重新说</button>
    </div>
  </div>;
}

const ACTIVITIES = ['小问在想怎么讲…', '正在核对书里的说法…', '正在一笔一笔画画面…', '正在配声音…'];
function MakingScreen({ q = '为什么星星会眨眼睛？', stage = 1, act = 2, eta = 12, onBack, onWatch, onCancel }) {
  const done = stage >= 2;
  const steps = ['排队', '画画配音', '做好啦'];
  return <Screen>
    <NavBack title={done ? '做好啦' : '正在制作'} onBack={onBack} />
    <div style={{ padding: '8px 20px 0', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ height: 270, borderRadius: 32, background: done ? 'var(--sky)' : 'var(--sun-wash)', display: 'grid', placeItems: 'center', position: 'relative', overflow: 'hidden' }}>
        {done ? <div style={{ position: 'relative', width: 168 }}>
          <FauxCover q={q} t="grape" scale={0.95} />
          <span style={{ position: 'absolute', left: '50%', top: '58%', transform: 'translate(-50%,-50%)', width: 64, height: 64, borderRadius: '50%', background: 'var(--sun)', border: '3px solid var(--ink)', display: 'grid', placeItems: 'center' }}><Ic n="play" s={28} fill="var(--ink)" /></span>
        </div> : <><Bot size={150} mood={stage === 0 ? 'think' : 'paint'} />
          <div style={{ position: 'absolute', bottom: 16, left: 0, right: 0, textAlign: 'center', fontSize: 15, fontWeight: 700, color: 'var(--ink-2)' }}>{stage === 0 ? '前面还有 2 个小朋友的问题' : ACTIVITIES[act % 4]}</div></>}
      </div>
      <h1 style={{ ...H1, fontSize: 26 }}>{q}</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6 }}>
        {steps.map((s, i) => <div key={s} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ height: 10, borderRadius: 9, background: i < stage || done ? 'var(--ink)' : i === stage ? 'repeating-linear-gradient(-45deg,var(--sun) 0 7px,var(--sun-deep) 7px 14px)' : 'var(--line)', backgroundSize: '28px 10px', animation: i === stage && !done ? 'k-stripe .8s linear infinite' : 'none' }} />
          <span style={{ fontSize: 14, fontWeight: i === stage ? 900 : 500, color: i <= stage ? 'var(--ink)' : 'var(--ink-3)' }}>{s}</span>
        </div>)}
      </div>
      {done ? <>
        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: 'var(--ink-2)' }}>小问画好了一段约 100 秒的动画，最后还有一个你可以在家试试的小实验。</p>
        <button className="k-btn k-btn-primary" onClick={onWatch}><Ic n="play" s={20} fill="var(--ink)" />看视频</button>
      </> : <>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, fontSize: 16, color: 'var(--ink-2)' }}>大约还要<b style={{ fontFamily: 'var(--f-num)', fontSize: 30, color: 'var(--ink)', lineHeight: 1 }}>{eta}</b>分钟</div>
        <div style={{ background: 'var(--leaf)', borderRadius: 20, padding: '14px 16px', display: 'flex', gap: 12 }}>
          <Ic n="spark" c="var(--leaf-ink)" />
          <div style={{ fontSize: 16, lineHeight: 1.5 }}><b style={{ color: 'var(--leaf-ink)' }}>等一等的时候：</b>章鱼有三颗心脏哦。</div>
        </div>
        <div style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>可以先去玩一会儿，做好了会出现在「我的视频」里。</div>
        <button onClick={onCancel} style={{ alignSelf: 'flex-start', border: 0, background: 'none', padding: 0, font: '500 14px var(--f-cn)', color: 'var(--ink-3)', textDecoration: 'underline', cursor: 'pointer' }}>不问这个了（好奇卡会退回）</button>
      </>}
    </div>
  </Screen>;
}

function VideosScreen({ cards = 3, videos = VIDEOS, onOpen, onParent, tab = 'videos', onTab }) {
  return <Screen>
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 120 }}>
      <TopBar cards={cards} onParent={onParent} />
      <div style={{ padding: '20px 20px 6px' }}>
        <h1 style={H1}>我的视频</h1>
        <div style={{ marginTop: 4, fontSize: 15, color: 'var(--ink-2)' }}>已经问了 <b style={{ fontFamily: 'var(--f-num)', fontSize: 18, color: 'var(--ink)' }}>12</b> 个为什么</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px 14px', padding: '12px 18px' }}>
        {videos.map(v => <button key={v.id} onClick={() => onOpen && onOpen(v)} style={{ border: 0, background: 'none', padding: 0, textAlign: 'left', cursor: 'pointer', font: 'inherit', color: 'inherit', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ position: 'relative', borderRadius: 18, boxShadow: '0 0 0 1.5px var(--line)' }}>
            <Cover v={v} scale={0.92} />
            {v.status === 'making' && <div style={{ position: 'absolute', inset: 0, borderRadius: 18, background: 'rgba(255,245,214,.82)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Bot size={64} mood="paint" /><span style={{ fontSize: 14, fontWeight: 900, background: 'var(--sun)', padding: '4px 10px', borderRadius: 99 }}>小问在画…</span></div>}
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.35 }}>{v.q}</span>
          <span style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: -4 }}>{v.status === 'making' ? '大约 12 分钟' : `${v.dur} · ${v.when}`}</span>
        </button>)}
      </div>
    </div>
    <TabBar tab={tab} onTab={onTab} />
  </Screen>;
}

function PlayerScreen({ v = VIDEOS[1], playing = false, pos = 42, onToggle, onBack, onAskNext, onAgain }) {
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  return <Screen>
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <NavBack title="看视频" onBack={onBack} />
      <div style={{ margin: '6px 16px 0', height: 420, borderRadius: 30, background: '#FAF6EE', position: 'relative', overflow: 'hidden', boxShadow: 'inset 0 0 0 1.5px var(--line)' }} onClick={onToggle}>
        {v.img ? <img src={v.img} alt="" style={{ position: 'absolute', inset: '0 0 56px', width: '100%', height: 'calc(100% - 56px)', objectFit: 'contain', transform: playing ? 'scale(1.04)' : 'none', transition: 'transform 8s linear' }} /> : <FauxCover q={v.q} t={v.t} style={{ height: 'calc(100% - 56px)', margin: '0 auto' }} />}
        {!playing && <span style={{ position: 'absolute', left: '50%', top: '44%', transform: 'translate(-50%,-50%)', width: 76, height: 76, borderRadius: '50%', background: 'var(--sun)', border: '3px solid var(--ink)', display: 'grid', placeItems: 'center', boxShadow: '0 5px 0 var(--ink)' }}><Ic n="play" s={32} fill="var(--ink)" /></span>}
        <div style={{ position: 'absolute', left: 16, right: 16, bottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
          <Ic n={playing ? 'pause' : 'play'} s={20} fill="var(--ink)" />
          <div style={{ flex: 1, height: 8, borderRadius: 9, background: 'var(--line-2)', position: 'relative' }}><div style={{ width: `${pos / (v.sec || 100) * 100}%`, height: '100%', borderRadius: 9, background: 'var(--sun-deep)' }} /><span style={{ position: 'absolute', left: `${pos / (v.sec || 100) * 100}%`, top: '50%', width: 18, height: 18, borderRadius: '50%', background: '#fff', border: '3px solid var(--ink)', transform: 'translate(-50%,-50%)' }} /></div>
          <span style={{ fontFamily: 'var(--f-num)', fontWeight: 700, fontSize: 14 }}>{fmt(pos)} / {v.dur || '1:40'}</span>
        </div>
      </div>
      <div style={{ padding: '18px 20px 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <h1 style={{ ...H1, fontSize: 25 }}>{v.q}</h1>
        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: 'var(--ink-2)' }}>{v.sum}</p>
        <div style={{ background: 'var(--coral)', borderRadius: 22, padding: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 900, fontSize: 15, color: 'var(--coral-ink)' }}><Ic n="flask" s={19} />你可以试试</span>
          <span style={{ fontSize: 16, lineHeight: 1.6 }}>{v.exp}</span>
        </div>
        <div style={{ background: 'var(--sky)', borderRadius: 22, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Bot size={54} mood="think" still /><div><div style={{ fontSize: 13, fontWeight: 700, color: 'var(--sky-ink)' }}>小问想问你</div><div style={{ fontSize: 18, fontWeight: 900, lineHeight: 1.35 }}>{v.next}</div></div></div>
          <button className="k-btn k-btn-primary" style={{ minHeight: 50, fontSize: 16 }} onClick={onAskNext}>我也想知道，问这个</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button className="k-btn k-btn-ghost" onClick={onToggle}><Ic n="redo" s={19} />再看一遍</button>
          <button className="k-btn k-btn-ghost" onClick={onAgain}><Ic n="mic" s={19} />问别的</button>
        </div>
      </div>
    </div>
  </Screen>;
}

Object.assign(window, { WelcomeScreen, RegisterScreen, HomeScreen, ConfirmSheet, MakingScreen, VideosScreen, PlayerScreen, MicButton, ACTIVITIES, H1 });
