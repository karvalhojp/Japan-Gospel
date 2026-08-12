import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, ChevronDown, Facebook, FileText, Headphones, Heart, Instagram, Mail, Map, Menu, MessageCircleHeart, Music2, Pause, Play, Search, Send, Sparkles, Sun, Train, TriangleAlert, Volume1, Volume2, X, Youtube } from 'lucide-react'
import { gospelContent, japanNews, leadStories, navItems, publicServices } from './data'

const iconMap = { sun: Sun, book: BookOpen, heart: Heart, sparkles: Sparkles, triangle: TriangleAlert, file: FileText, map: Map, train: Train }

function Brand({ light = false }) {
  return <a className={`brand ${light ? 'brand--light' : ''}`} href="#inicio" aria-label="Japan Gospel - início">
    <span className="brand-mark"><span>J</span><i /></span>
    <span><strong>JAPAN <em>GOSPEL</em></strong><small>NOTÍCIAS • INFORMAÇÃO • FÉ</small></span>
  </a>
}

function Header({ onLive }) {
  const [open, setOpen] = useState(false)
  return <>
    <div className="topline"><div className="container"><span>Quarta-feira, 12 de agosto de 2026</span><span className="top-message">Conectando brasileiros no Japão através da informação e da fé</span><div className="socials"><a href="#redes" aria-label="Instagram"><Instagram /></a><a href="#redes" aria-label="YouTube"><Youtube /></a><a href="#redes" aria-label="Facebook"><Facebook /></a></div></div></div>
    <header className="header" id="inicio"><div className="container header-main"><Brand /><div className="header-tools"><button className="language" aria-label="Selecionar idioma">🇧🇷 PT <ChevronDown /></button><button className="search" aria-label="Pesquisar"><Search /></button><button className="live-btn" onClick={onLive}><span className="live-dot" /> <Headphones /> OUÇA AO VIVO</button></div><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Abrir menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button></div>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Menu principal"><div className="container">{navItems.map((item, i) => <a key={item} className={i === 0 ? 'active' : ''} href={`#${['inicio','japao','radio','noticias','videos','utilidade','oracao'][i]}`} onClick={() => setOpen(false)}>{item}</a>)}</div></nav>
    </header>
  </>
}

function SectionTitle({ eyebrow, title, action }) {
  return <div className="section-head"><div><span>{eyebrow}</span><h2>{title}</h2></div>{action && <a href="#noticias">{action} <ArrowRight /></a>}</div>
}

function Hero() {
  return <main>
    <div className="breaking"><div className="container"><strong><span /> AGORA</strong><p>Consulado divulga novo calendário de atendimento itinerante à comunidade brasileira</p><a href="#noticias">SAIBA MAIS <ArrowRight /></a></div></div>
    <section className="hero container" aria-label="Notícias em destaque"><div className="hero-grid">
      <article className="story story-main"><img src={leadStories[0].image} alt="Comunidade brasileira reunida no Japão" /><div className="story-overlay"><span className="tag">{leadStories[0].category}</span><h1>{leadStories[0].title}</h1><p>{leadStories[0].summary}</p><a href="#noticias">LER NOTÍCIA <ArrowRight /></a></div></article>
      <div className="story-side">{leadStories.slice(1).map(s => <article className="story small" key={s.id}><img src={s.image} alt="" /><div className="story-overlay"><span className="tag">{s.category}</span><h3>{s.title}</h3></div></article>)}</div>
    </div></section>
  </main>
}

function Radio({ externalPlay, consumeExternal }) {
  const [playing, setPlaying] = useState(false), [volume, setVolume] = useState(65)
  const ref = useRef(null)
  useEffect(() => { if (externalPlay) { setPlaying(true); ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }); consumeExternal() } }, [externalPlay, consumeExternal])
  return <section className="radio-section" id="radio" ref={ref}><div className="radio-glow" /><div className="container radio-wrap"><div className="radio-copy"><span className="kicker"><span className="live-dot" /> TRANSMISSÃO AO VIVO</span><h2>RÁDIO <b>GOSPEL</b></h2><p>A RÁDIO QUE EDIFICA E INFORMA</p><a className="outline-btn" href="#programacao">VER PROGRAMAÇÃO <ArrowRight /></a></div><div className="player"><div className="now"><button className="play" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pausar rádio' : 'Tocar rádio'}>{playing ? <Pause /> : <Play fill="currentColor" />}</button><div><span>{playing ? 'TOCANDO AGORA' : 'PRONTO PARA OUVIR'}</span><strong>{playing ? 'Manhã de Esperança' : 'Japan Gospel Rádio'}</strong><small>{playing ? 'com Pr. Lucas Martins' : 'Clique no play para iniciar'}</small></div><Music2 className="music-note" /></div><div className={`wave ${playing ? 'is-playing' : ''}`} aria-hidden="true">{Array.from({ length: 35 }, (_, i) => <i key={i} style={{ '--h': `${18 + ((i * 17) % 62)}%`, '--d': `${(i % 7) * .08}s` }} />)}</div><div className="volume"><Volume1 /><input aria-label="Volume" type="range" min="0" max="100" value={volume} onChange={e => setVolume(e.target.value)} /><Volume2 /><span>{volume}%</span></div></div></div></section>
}

function News() {
  return <section className="section container" id="japao"><SectionTitle eyebrow="ACONTECE NO PAÍS" title="Notícias do Japão" action="VER TODAS" /><div className="news-grid">{japanNews.map((n, i) => <article className="news-card" key={n.title}><a href="#noticias" className="card-image"><img src={n.image} alt="" /><span>{n.category}</span></a><div className="card-body"><small>{n.date} <i /> {i + 3} MIN DE LEITURA</small><h3><a href="#noticias">{n.title}</a></h3><p>{n.summary}</p><a className="read" href="#noticias" aria-label={`Leia: ${n.title}`}>LEIA MAIS <ArrowRight /></a></div></article>)}</div></section>
}

function Videos() {
  const videos = [{ title: 'Histórias que inspiram: brasileiros construindo sonhos no Japão', image: '/images/city.svg', time: '12:48' }, { title: 'Louvor Session: uma noite de adoração e comunhão', image: '/images/hope.svg', time: '08:24' }]
  return <section className="videos" id="videos"><div className="container"><SectionTitle eyebrow="ASSISTA E COMPARTILHE" title="Vídeos em destaque" action="MAIS VÍDEOS" /><div className="video-grid">{videos.map(v => <article key={v.title}><div className="video-image"><img src={v.image} alt="" /><button aria-label={`Reproduzir ${v.title}`}><Play fill="currentColor" /></button><span>{v.time}</span></div><small>JAPAN GOSPEL TV</small><h3>{v.title}</h3></article>)}</div></div></section>
}

function Content() {
  return <section className="section container" id="noticias"><SectionTitle eyebrow="PALAVRAS QUE TRANSFORMAM" title="Conteúdo Gospel" action="VER CONTEÚDOS" /><div className="gospel-grid">{gospelContent.map(c => { const Icon = iconMap[c.icon]; return <article className="gospel-card" key={c.label}><div className="iconbox"><Icon /></div><span>{c.label}</span><h3>{c.title}</h3><p>{c.text}</p><a href="#noticias" aria-label={`Abrir ${c.title}`}><ArrowRight /></a></article> })}</div></section>
}

function Utility() {
  return <section className="utility" id="utilidade"><div className="container utility-grid"><div className="utility-copy"><span className="eyebrow-light">INFORMAÇÃO QUE PROTEGE</span><h2>Utilidade<br /><b>Pública</b></h2><p>Conteúdo essencial para viver no Japão com mais segurança, clareza e tranquilidade.</p><a className="orange-btn" href="#servicos">ACESSAR SERVIÇOS <ArrowRight /></a></div><div className="services" id="servicos">{publicServices.map(s => { const Icon = iconMap[s.icon]; return <article key={s.title}><div><Icon /></div><span><strong>{s.title}</strong><small>{s.text}</small></span><ArrowRight /></article> })}</div></div></section>
}

function Prayer() {
  return <section className="prayer" id="oracao"><div className="prayer-shape" /><div className="container prayer-inner"><div className="prayer-icon"><MessageCircleHeart /></div><span>ESTAMOS COM VOCÊ</span><h2>Podemos orar por você?</h2><p>Compartilhe seu pedido de oração. Nossa equipe está pronta para acolher sua história com carinho, respeito e confidencialidade.</p><button className="orange-btn" onClick={() => alert('Obrigado por confiar em nós. Em breve, o formulário de pedidos estará disponível.')}><Heart /> ENVIAR PEDIDO DE ORAÇÃO</button><small>“A oração de um justo é poderosa e eficaz.” — Tiago 5:16</small></div></section>
}

function Newsletter() {
  const [email, setEmail] = useState(''), [sent, setSent] = useState(false)
  const submit = e => { e.preventDefault(); if (email) setSent(true) }
  return <section className="newsletter" id="redes"><div className="container newsletter-inner"><div><Mail /><span><strong>Fique por dentro</strong><small>Notícias e mensagens que fazem diferença, direto no seu e-mail.</small></span></div><form onSubmit={submit}>{sent ? <p className="success">Cadastro realizado. Obrigado!</p> : <><label className="sr-only" htmlFor="email">Seu melhor e-mail</label><input id="email" type="email" required placeholder="Seu melhor e-mail" value={email} onChange={e => setEmail(e.target.value)} /><button aria-label="Inscrever-se"><Send /> INSCREVER-SE</button></>}</form><div className="follow"><span>SIGA-NOS</span><a href="#redes" aria-label="Instagram"><Instagram /></a><a href="#redes" aria-label="Youtube"><Youtube /></a><a href="#redes" aria-label="Facebook"><Facebook /></a></div></div></section>
}

function Footer() {
  return <footer><div className="container footer-grid"><div><Brand light /><p>Informação confiável, conteúdo que edifica e uma rádio feita para conectar a comunidade brasileira no Japão.</p><div className="footer-social"><a href="#redes" aria-label="Instagram"><Instagram /></a><a href="#redes" aria-label="Youtube"><Youtube /></a><a href="#redes" aria-label="Facebook"><Facebook /></a></div></div><div><h3>PORTAL</h3><a href="#inicio">Início</a><a href="#japao">Japão</a><a href="#noticias">Notícias</a><a href="#videos">Vídeos</a></div><div><h3>JAPAN GOSPEL</h3><a href="#radio">Rádio Gospel</a><a href="#utilidade">Utilidade Pública</a><a href="#oracao">Pedido de Oração</a><a href="#redes">Fale Conosco</a></div><div><h3>INSTITUCIONAL</h3><a href="#sobre">Sobre nós</a><a href="#termos">Política de privacidade</a><a href="#termos">Termos de uso</a><a href="mailto:contato@japangospel.jp">contato@japangospel.jp</a></div></div><div className="copyright"><div className="container"><span>© 2026 JAPAN GOSPEL. Todos os direitos reservados.</span><span>FEITO COM <Heart fill="currentColor" /> PARA BRASILEIROS NO JAPÃO</span></div></div></footer>
}

export default function App() {
  const [playRadio, setPlayRadio] = useState(false)
  return <><Header onLive={() => setPlayRadio(true)} /><Hero /><Radio externalPlay={playRadio} consumeExternal={() => setPlayRadio(false)} /><News /><Videos /><Content /><Utility /><Prayer /><Newsletter /><Footer /></>
}
