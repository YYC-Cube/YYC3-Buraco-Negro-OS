import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

type Glyph = 'terminal' | 'folder' | 'file' | 'code' | 'download' | 'arrow' | 'activity' | 'upload' | 'close' | 'target'

function Icon({ name, size = 18 }: { name: Glyph; size?: number }) {
  const shapes: Record<Glyph, React.ReactNode> = {
    terminal: <><path d="m5 7 5 5-5 5M13 17h6" /></>,
    folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />,
    file: <><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6m-6 4h6" /></>,
    code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" />,
    download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />,
    upload: <path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4" />,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    activity: <path d="M2 12h5l3-7 4 14 3-7h5" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    target: <><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2" /><path d="M12 2v4m0 12v4M2 12h4m12 0h4" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>
}

function seeded(n: number) {
  const x = Math.sin(n * 87.53 + 4.17) * 43758.5453
  return x - Math.floor(x)
}

const stars = Array.from({ length: 205 }, (_, i) => ({
  x: seeded(i + 21) * 840, y: seeded(i + 430) * 470,
  radius: 0.22 + seeded(i + 91) ** 5 * 1.25, a: 0.13 + seeded(i + 810) ** 2 * 0.65,
}))

const arcs = Array.from({ length: 76 }, (_, i) => {
  const t = i / 75
  const n = seeded(i + 101)
  const rx = 107 + 81 * t ** 1.65 + n * 5
  const h = 109 + t * 80 + n * 4
  return {
    d: `M ${-rx - 45 - t * 56} ${27 + t * 17} C ${-rx * 0.88} ${6 - t * 63}, ${-rx * 0.78} ${-h}, ${-5 - t * 10} ${-h} C ${rx * 0.78} ${-h}, ${rx * 0.88} ${-42 - t * 15}, ${rx + 57 + t * 61} ${10 + t * 17}`,
    alpha: (0.19 + n * 0.63) * (1 - t * 0.88), width: 0.45 + n * 1.45,
  }
})

const filaments = Array.from({ length: 107 }, (_, i) => {
  const t = i / 106
  const n = seeded(i + 601)
  return {
    d: `M ${-215 - t * 220} ${-4 + t * 83 + n * 9} C ${-151 - t * 121} ${10 + t * 68}, ${-89 - t * 54} ${49 + t * 63}, ${5} ${44 + t * 76} C ${103 + t * 35} ${40 + t * 72}, ${157 + t * 94} ${9 + t * 65}, ${224 + t * 240} ${-12 + t * 73}`,
    width: 0.33 + n * 1.4, alpha: (0.22 + n * 0.66) * (1 - t * 0.87),
  }
})

type Mode = 'observacao' | 'singularidade' | 'teleporte'
const modeLabels: Record<Mode, string> = {
  observacao: 'Modo observação',
  singularidade: 'Singularidade ativa',
  teleporte: 'Portal de teleporte aberto',
}

function BlackHole({ mode }: { mode: Mode }) {
  const portal = mode === 'teleporte'
  return <svg viewBox="0 0 840 470" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label={portal ? 'Portal fictício com um túnel luminoso no centro do buraco negro' : 'Ilustração de um buraco negro com um disco de acreção violeta'}>
    <defs>
      <radialGradient id="space"><stop stopColor="#1c0b31" /><stop offset=".57" stopColor="#10091e" /><stop offset="1" stopColor="#07080f" /></radialGradient>
      <radialGradient id="halo"><stop offset=".28" stopColor="#6f1cba" stopOpacity="0" /><stop offset=".57" stopColor="#9031ea" stopOpacity=".45" /><stop offset="1" stopColor="#4c159b" stopOpacity="0" /></radialGradient>
      <radialGradient id="portal-core"><stop stopColor="#b9fcff" /><stop offset=".14" stopColor="#196991" /><stop offset=".5" stopColor="#130c39" /><stop offset=".85" stopColor="#050611" /><stop offset="1" stopColor="#123941" /></radialGradient>
      <linearGradient id="arc" x1="0%" y1="65%" x2="100%" y2="27%"><stop stopColor="#492185" stopOpacity="0" /><stop offset=".24" stopColor="#9a49ff" /><stop offset=".49" stopColor="#f4c9ff" /><stop offset=".69" stopColor="#e77aff" /><stop offset=".9" stopColor="#862ce4" stopOpacity=".54" /><stop offset="1" stopColor="#491980" stopOpacity="0" /></linearGradient>
      <linearGradient id="disk"><stop stopColor="#6c2edd" stopOpacity="0" /><stop offset=".19" stopColor="#9851ff" stopOpacity=".64" /><stop offset=".39" stopColor="#e098ff" /><stop offset=".53" stopColor="#fff0ff" /><stop offset=".68" stopColor="#f1a5ff" /><stop offset=".86" stopColor="#ab51ff" stopOpacity=".72" /><stop offset="1" stopColor="#6c2edd" stopOpacity="0" /></linearGradient>
      <filter id="blur-wide"><feGaussianBlur stdDeviation="23" /></filter>
      <filter id="blur-mid"><feGaussianBlur stdDeviation="8" /></filter>
      <filter id="bloom"><feGaussianBlur stdDeviation="2.5" /></filter>
      <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 3.5h4" stroke="#bab0d8" strokeOpacity=".065" /></pattern>
    </defs>
    <path fill="url(#space)" d="M0 0h840v470H0z" />
    {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.radius} opacity={s.a} fill={i % 5 ? '#d7c4ee' : '#ab76ff'} />)}
    <g transform="translate(416 245) rotate(-11)" className="transition-[filter] duration-500" style={{ filter: portal ? 'hue-rotate(28deg) brightness(1.25)' : mode === 'singularidade' ? 'brightness(1.55) saturate(1.3)' : undefined }}>
      <ellipse rx="298" ry="204" fill="url(#halo)" opacity=".7" />
      <path d="M-390 57Q-150 5 0 36T400 -13" stroke="#7936db" strokeWidth="57" fill="none" opacity=".43" filter="url(#blur-wide)" />
      <path d="M-174 37C-137 18 -135 -140 -9 -143S122 -28 181 25" stroke="#952fff" strokeWidth="55" fill="none" opacity=".47" filter="url(#blur-wide)" />
      <g fill="none" stroke="url(#arc)">
        {arcs.map((a, i) => <path key={i} d={a.d} opacity={a.alpha} strokeWidth={a.width} />)}
        <path d={arcs[11].d} strokeWidth="12" opacity=".87" filter="url(#blur-mid)" />
        <path d={arcs[1].d} strokeWidth="4" opacity=".8" filter="url(#bloom)" />
      </g>
      <ellipse cy="0" rx="102" ry="104" fill="#04030a" />
      {portal && <g fill="none" stroke="#98f6ff">
        <ellipse rx="95" ry="99" fill="url(#portal-core)" strokeWidth="2" />
        <ellipse rx="96" ry="100" opacity=".8" strokeWidth="9" filter="url(#blur-mid)" />
        {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={i * -1.8} cy={i * -2.3} rx={87 - i * 8} ry={91 - i * 8} transform={`rotate(${i * 13})`} opacity={.28 + i * .043} strokeWidth={i % 3 === 0 ? 1.8 : .65} strokeDasharray={i % 2 ? '3 5 21 3' : undefined} />)}
      </g>}
      <path d="M-112 25C-96 109 69 154 111 20" fill="none" stroke="#8e40ed" strokeWidth="8" opacity=".39" filter="url(#blur-mid)" />
      <path d="M-113 20C-96 110 76 136 114 18" fill="none" stroke="url(#arc)" strokeWidth="1.4" opacity=".7" />
      <g fill="none" stroke="url(#disk)">
        <path d={filaments[20].d} strokeWidth="30" opacity=".65" filter="url(#blur-wide)" />
        <path d={filaments[8].d} strokeWidth="17" opacity=".95" filter="url(#blur-mid)" />
        {filaments.map((f, i) => <path key={i} d={f.d} strokeWidth={f.width} opacity={f.alpha} />)}
        <path d={filaments[2].d} opacity=".85" strokeWidth="2.2" />
      </g>
    </g>
    <path fill="url(#scan)" d="M0 0h840v470H0z" />
    <g fill="none" stroke={portal ? '#a2f9ff' : '#c8a6fd'} strokeOpacity={portal ? '.65' : '.37'}>
      <circle cx="416" cy="245" r="177" strokeDasharray="2 7" opacity=".42" />
      <path d="M406 245h7m6 0h7m-10-10v7m0 6v7M33 55V33h22m730 0h22v22M33 415v22h22m730 0h22v-22" />
    </g>
  </svg>
}

type RepoFile = { name: string; kind: Glyph; content: string }
const manifest = JSON.stringify({ projeto: 'A Pior Realidade', versao: '1.0.0', formato: 'bitv1000', setor: 'BH-001', modo: 'simulação' }, null, 2)
const initialFiles: RepoFile[] = [
  { name: 'realidade.bitv1000', kind: 'file', content: manifest },
  { name: 'kernel.bh', kind: 'code', content: '# BURACO NEGRO OS · configuração virtual\nsetor = BH-001\nmodo = observacao\nclasse = singularidade' },
  { name: 'README.md', kind: 'file', content: '# A Pior Realidade\n\nInterface de observação fictícia. Digite ajuda no terminal para ver os comandos. Arquivos importados são exibidos como texto, nunca executados.' },
]
const portalCommand = 'arma do caos buraco negro de teleporte'
const commands = ['ajuda', 'status', 'repo', 'singularidade', 'teleporte', 'reset', 'limpar', 'eco', 'meu-comando']
const initialLog = [
  { kind: 'muted', text: '[boot] Iniciando Black Hole Kernel v1.0.0...' },
  { kind: 'ok', text: '[ ok ] Horizonte de eventos detectado.' },
  { kind: 'ok', text: '[ ok ] Repositório .bitv1000 montado.' },
  { kind: 'muted', text: 'Digite ajuda para listar os comandos.' },
]

const panel = 'min-w-0 overflow-hidden rounded-[9px] border border-[#28243a] bg-[#10101a]'
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#37304a] px-3 text-sm text-[#e1d8f3] transition-colors hover:border-[#ab76ff] hover:bg-[#211633]'
const kicker = 'font-mono text-[12px] font-medium tracking-[.18em] uppercase'

function PanelTitle({ icon, title, children }: { icon: Glyph; title: string; children?: React.ReactNode }) {
  return <div className="flex min-h-[54px] items-center justify-between gap-3 border-b border-[#28243a] px-4 sm:px-5">
    <h2 className="flex items-center gap-2.5 text-sm font-semibold tracking-[.08em] uppercase"><span className="text-[#bc91ff]"><Icon name={icon} size={16} /></span>{title}</h2>
    {children}
  </div>
}

function App() {
  const [mode, setMode] = useState<Mode>('observacao')
  const [files, setFiles] = useState(initialFiles)
  const [log, setLog] = useState(initialLog)
  const [input, setInput] = useState('')
  const [alias, setAlias] = useState('meu-comando')
  const [aliasDraft, setAliasDraft] = useState('')
  const [modal, setModal] = useState<RepoFile | 'command' | null>(null)
  const [notice, setNotice] = useState('')
  const [now, setNow] = useState(() => new Date())
  const dialog = useRef<HTMLDialogElement>(null)
  const consoleLog = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const upload = useRef<HTMLInputElement>(null)
  const aliasError = aliasDraft && (!/^[a-z][a-z0-9-]{0,23}$/.test(aliasDraft) || (commands.includes(aliasDraft) && aliasDraft !== 'meu-comando'))

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (consoleLog.current) consoleLog.current.scrollTop = consoleLog.current.scrollHeight
  }, [log])

  function openModal(value: RepoFile | 'command') {
    setAliasDraft(alias)
    setModal(value)
    dialog.current?.showModal()
  }

  function execute(raw: string) {
    const cmd = raw.trim()
    if (!cmd) return
    setInput('')
    const [verb, ...args] = cmd.split(/\s+/)
    const phrase = [verb, ...args].join(' ').toLowerCase()
    const key = verb.toLowerCase()
    if (key === 'limpar') { setLog([]); return }
    let response: string
    if (phrase === portalCommand || phrase === `a pior realidade ${portalCommand}` || phrase === 'teleporte') {
      setMode('teleporte')
      response = '[ simulação ] Portal aberto. Destino: A Pior Realidade. Digite reset para fechar.'
    } else if (key === alias || key === 'singularidade') {
      setMode('singularidade')
      response = '[ alerta ] Singularidade intensificada.'
    } else if (key === 'reset') {
      setMode('observacao')
      response = '[ ok ] Modo de observação restaurado.'
    } else if (key === 'ajuda') {
      response = `ajuda · status · repo · singularidade · reset · limpar · eco <texto> · ${alias}\nPortal: ${portalCommand} (atalho: teleporte)`
    } else if (key === 'status') {
      response = `BH-001 · ${modeLabels[mode]} · kernel v1.0.0`
    } else if (key === 'repo') {
      response = files.map(file => file.name).join(' · ')
      document.getElementById('repositorio')?.scrollIntoView({ block: 'nearest' })
    } else if (key === 'eco') {
      response = args.join(' ') || 'Uso: eco <texto>'
    } else {
      response = `Comando desconhecido: ${verb}. Digite ajuda.`
    }
    setLog(prev => [...prev, { kind: 'cmd', text: `operador@bh:~$ ${cmd}` }, { kind: 'output', text: response }])
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    execute(input)
  }

  async function importFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.name.toLowerCase().endsWith('.bitv1000') || file.size > 1024 * 1024) {
      setNotice('Use um arquivo .bitv1000 de até 1 MB.')
      return
    }
    try {
      const content = await file.text()
      setFiles(prev => [...prev.filter(item => item.name !== file.name), { name: file.name, kind: 'file', content }])
      setNotice(`${file.name} importado nesta sessão.`)
    } catch {
      setNotice('Não foi possível ler o arquivo.')
    }
  }

  function download(file: RepoFile) {
    const url = URL.createObjectURL(new Blob([file.content], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = file.name
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return <div className="min-h-screen bg-[#0a0a12] text-[#f3effb]">
    <header className="border-b border-[#252135] bg-[#0d0d16]">
      <div className="mx-auto flex min-h-[68px] max-w-[1512px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
        <a href="#inicio" className="flex items-center gap-3 rounded">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#513877] bg-[#211536] text-[#c59aff]"><svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="8.5" stroke="currentColor" strokeWidth="1.4" /><ellipse cx="16" cy="16" rx="13" ry="4.6" transform="rotate(-26 16 16)" stroke="currentColor" strokeWidth="1.4" /><circle cx="16" cy="16" r="2.5" fill="currentColor" /></svg></span>
          <span className="text-[15px] font-bold tracking-[.07em] sm:text-base">BURACO NEGRO <span className="text-[#c598ff]">OS</span></span>
          <span className="hidden rounded border border-[#3b2e53] bg-[#20172e] px-1.5 py-0.5 font-mono text-[12px] text-[#d0aaff] sm:inline">V1.0.0</span>
        </a>
        <div className="flex items-center gap-5 font-mono text-[12px] tracking-wider text-[#c2b7d1]">
          <span className="flex items-center gap-2 text-[#86e5b7]"><span className="size-1.5 rounded-full bg-[#74e3ac] shadow-[0_0_9px_#74e3ac80]" /> <span className="hidden sm:inline">SISTEMA</span> ONLINE</span>
          <time className="hidden min-w-[105px] border-l border-[#312840] pl-5 text-right md:block">{now.toISOString().slice(11, 19)} UTC</time>
        </div>
      </div>
    </header>

    <main id="inicio" className="mx-auto max-w-[1512px] px-4 pt-7 pb-8 sm:px-8 sm:pt-9 lg:px-12">
      <div className="mb-7 flex items-end justify-between gap-6">
        <div className="min-w-0">
          <p className={`${kicker} mb-3 flex items-center gap-3 text-[#c29aff]`}><span className="h-px w-6 bg-[#ba88ff]" /> CENTRAL DE OPERAÇÕES / BH-001</p>
          <div className="text-[clamp(2.45rem,6.4vw,6.2rem)] font-bold tracking-[-.075em]">
            <h1 className="leading-[.93]">A PIOR REALIDADE<span className="text-[#b883ff]">.</span></h1>
            <p className="mt-4 leading-[1.02] text-balance text-[#c5bad4]">Buraco negro arma do caos de teleporte</p>
          </div>
        </div>
        <div className="hidden shrink-0 border-l border-[#3d2a56] ps-4 pb-1 font-mono text-[12px] leading-6 tracking-wider text-[#c6b8d7] lg:block">
          <div className="text-[#c79aff]">ESTAÇÃO 01</div>
          <div>PROTOCOLO .BITV1000</div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <section className={panel}>
          <PanelTitle icon="target" title="Horizonte de eventos"><span className={`${kicker} rounded border border-[#4b3269] bg-[#231631] px-2 py-1 text-[#d6aaff]`}>SIMULAÇÃO</span></PanelTitle>
          <div className="relative isolate h-[300px] overflow-hidden bg-[#080811] sm:h-[365px] lg:h-[390px]">
            <BlackHole mode={mode} />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#090812c9_0%,transparent_22%,transparent_73%,#080710e6_100%)]" />
            <div className="absolute top-4 left-5 flex items-center gap-2 font-mono text-[12px] tracking-wider text-[#ddc9f9]"><span className="size-1.5 rounded-full bg-[#cb9aff] shadow-[0_0_9px_#ba85ff]" /> OBJETO BH-001</div>
            <div className="absolute right-5 bottom-4 left-5 flex items-end justify-between gap-2 font-mono text-[12px] tracking-wider text-[#d0c2e7]"><span>{mode === 'teleporte' ? 'DESTINO: A PIOR REALIDADE' : 'DISCO DE ACREÇÃO'}</span><span className={mode === 'teleporte' ? 'text-right text-[#aaf6ff] uppercase' : 'text-right text-[#e4bdff] uppercase'}>{modeLabels[mode]}</span></div>
          </div>
        </section>

        <section className={`${panel} flex flex-col`}>
          <PanelTitle icon="terminal" title="Terminal"><span className={`${kicker} text-[#c4b7d3]`}>BH-SHELL</span></PanelTitle>
          <div className="flex min-h-[390px] flex-1 flex-col bg-[#0c0c15] px-4 pt-5 sm:px-5">
            <div className="mb-4 flex items-center gap-2 font-mono text-[12px] tracking-wider text-[#c1aed8]"><span className="size-1.5 rounded-full bg-[#ba83ff]" /> SESSÃO LOCAL <span className="ms-auto text-[#9de9bf]">CONECTADO</span></div>
            <div ref={consoleLog} role="log" aria-label="Saída do terminal" className="h-[158px] min-h-[158px] grow basis-0 overflow-auto font-mono text-sm leading-[1.75] whitespace-pre-line break-words">
              {log.map((line, i) => <div key={i} className={line.kind === 'ok' ? 'text-[#92e6b5]' : line.kind === 'cmd' ? 'mt-1 text-[#d2a9ff]' : line.kind === 'output' ? 'text-[#e1d7ee]' : 'text-[#bdb2cd]'}>{line.text}</div>)}
            </div>
            <form onSubmit={submit} className="mt-4 flex min-h-12 items-center gap-2 rounded-md border border-[#382853] bg-[#130f20] pl-3 font-mono text-sm focus-within:border-[#ac7ff1]">
              <span className="text-[#c998ff]" aria-hidden="true">$</span>
              <input ref={inputRef} aria-label="Comando do terminal" placeholder="Digite um comando..." spellCheck={false} autoComplete="off" value={input} onChange={event => setInput(event.target.value)} className="min-h-11 min-w-0 flex-1 bg-transparent text-[#f3e9ff] outline-none placeholder:text-[#ad9cbe] focus-visible:outline-none" />
              <button type="submit" aria-label="Executar comando" className="grid min-h-11 min-w-11 place-items-center rounded-r-md text-[#c998ff] hover:bg-[#291841]"><Icon name="arrow" size={18} /></button>
            </form>
            <div className="mt-3 flex flex-wrap gap-1.5 pb-3">
              {['ajuda', 'status', 'repo', 'limpar'].map(cmd => <button key={cmd} className="min-h-11 rounded-md border border-[#30263e] bg-[#141020] px-2.5 font-mono text-sm text-[#d7c5ed] hover:border-[#a674ee] hover:bg-[#27163e]" type="button" onClick={() => execute(cmd)}>{cmd}</button>)}
              <button type="button" aria-label="Inserir comando de teleporte" className="min-h-11 rounded-md border border-[#365462] bg-[#101c28] px-2.5 font-mono text-sm text-[#aaf6ff] hover:border-[#84d8e4]" onClick={() => { setInput(portalCommand); inputRef.current?.focus() }}>teleporte</button>
            </div>
            <button onClick={() => openModal('command')} className="flex min-h-11 items-center gap-2 border-t border-[#272036] text-left text-sm text-[#caa0ff] hover:text-[#ead9ff]"><Icon name="code" size={15} /> Personalizar meu comando <Icon name="arrow" size={14} /></button>
          </div>
        </section>

        <section id="repositorio" className={panel}>
          <PanelTitle icon="folder" title="Repositório"><span className={`${kicker} text-[#c6a2f0]`}>.BITV1000 / V1</span></PanelTitle>
          <div className="px-4 pt-1 pb-3 sm:px-5">
            {files.map(file => <div key={file.name} className="flex items-center justify-between gap-2 border-b border-[#262235]">
              <button onClick={() => openModal(file)} className="flex min-h-11 min-w-0 flex-1 items-center gap-3 text-left font-mono text-sm text-[#e5daf3] hover:text-[#d09fff]"><span className="shrink-0 text-[#b98cf5]"><Icon name={file.kind} size={16} /></span><span className="break-all">{file.name}</span></button>
              <button onClick={() => download(file)} aria-label={`Baixar ${file.name}`} className="grid size-11 shrink-0 place-items-center rounded text-[#bdaacd] hover:bg-[#261b37] hover:text-[#f3eaff]"><Icon name="download" size={16} /></button>
            </div>)}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span className="font-mono text-sm text-[#c0b0cf]" role="status">{notice || `${files.length} ${files.length === 1 ? 'arquivo' : 'arquivos'} · sessão local`}</span>
              <button onClick={() => upload.current?.click()} className={button}><Icon name="upload" size={15} /> Importar arquivo</button>
              <input ref={upload} type="file" accept=".bitv1000" hidden onChange={importFile} />
            </div>
          </div>
        </section>

        <section className={panel}>
          <PanelTitle icon="activity" title="Estado do sistema"><span className={`${kicker} text-[#96e6b9]`}>● ONLINE</span></PanelTitle>
          <dl className="px-4 pt-1 pb-3 font-mono text-sm sm:px-5">
            {[['Kernel', 'Black Hole v1.0.0'], ['Objeto', 'BH-001'], ['Modo', modeLabels[mode]], ['Comando pessoal', alias]].map(([label, value]) => <div key={label} className="flex min-h-11 items-center justify-between gap-3 border-b border-[#262235] py-2 last:border-b-0"><dt className="text-[#c2b6d0]">{label}</dt><dd className="min-w-0 text-right break-words text-[#dfc0ff]">{value}</dd></div>)}
          </dl>
        </section>
      </div>
      <footer className="mt-6 flex flex-wrap justify-between gap-2 border-t border-[#282239] pt-4 font-mono text-[12px] tracking-wider text-[#bbadcc]"><span>BURACO NEGRO OS / V1.0.0</span><span>SIMULAÇÃO LOCAL · SEM ACESSO AO SISTEMA</span></footer>
    </main>

    <dialog ref={dialog} onClose={() => setModal(null)} aria-labelledby="modal-title" className="fixed inset-0 m-auto w-[min(92vw,34rem)] max-h-[85dvh] rounded-xl border border-[#51406a] bg-[#11101d] p-5 text-[#f3edfb] backdrop:bg-[#06040bdc] sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="modal-title" className="min-w-0 text-xl font-semibold break-all">{modal === 'command' ? 'Meu comando' : modal?.name}</h2>
        <button type="button" aria-label="Fechar" onClick={() => dialog.current?.close()} className={`${button} min-w-11 shrink-0 px-0`}><Icon name="close" /></button>
      </div>
      {modal === 'command' ? <form onSubmit={event => {
        event.preventDefault()
        if (!aliasDraft || aliasError) return
        setAlias(aliasDraft)
        setLog(prev => [...prev, { kind: 'ok', text: `[ ok ] Comando pessoal definido: ${aliasDraft}` }])
        dialog.current?.close()
      }}>
        <label htmlFor="alias" className="text-sm text-[#e0cfea]">Nome do comando</label>
        <input id="alias" required aria-describedby="alias-hint" aria-invalid={Boolean(aliasError)} autoComplete="off" value={aliasDraft} onChange={event => setAliasDraft(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-[#483762] bg-[#0b0913] px-3 font-mono text-sm" />
        <p id="alias-hint" className="mt-3 text-sm text-[#cbbbd9]">{aliasError ? 'Escolha um nome que comece com uma letra minúscula, sem espaços e que não seja um comando existente.' : 'Use até 24 caracteres: letras minúsculas, números e hífens. Seu comando intensifica a singularidade nesta sessão.'}</p>
        <button type="submit" className={`${button} mt-5 border-[#b98afa] bg-[#c598ff] font-semibold !text-[#190e29] hover:bg-[#d5b2ff]`} disabled={Boolean(aliasError) || !aliasDraft}>Salvar comando</button>
      </form> : modal && <><pre className="max-h-[50dvh] overflow-auto rounded-md border border-[#382d4c] bg-[#090811] p-4 font-mono text-sm whitespace-pre-wrap break-all text-[#ded0ee]">{modal.content || '(Arquivo vazio)'}</pre><button className={`${button} mt-4`} onClick={() => download(modal)}><Icon name="download" size={16} /> Baixar arquivo</button></>}
    </dialog>
  </div>
}

export default App
