import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Bell, CalendarDays, ChevronDown, Facebook, Headphones, Heart, Instagram, Menu, Pause, Play, Search, Send, Smartphone, Volume1, Volume2, X, Youtube } from 'lucide-react'
import { alerts, leadStories, navItems, publicServices, videos } from './data'

function Brand({ light = false }) {
  return <a className={`brand ${light ? 'brand--light' : ''}`} href="#inicio" aria-label="Japan Gospel - início">
    <span className="brand-mark"><span>J</span><i /></span>
    <span><strong>JAPAN <em>GOSPEL</em></strong><small>NOTÍCIAS • INFORMAÇÃO • FÉ</small></span>
  </a>
}

function Socials() { return <div className="socials"><a href="#redes" aria-label="Instagram"><Instagram /></a><a href="#redes" aria-label="YouTube"><Youtube /></a><a href="#redes" aria-label="Facebook"><Facebook /></a></div> }

function Header({ onLive }) {
  const [open, setOpen] = useState(false)
  return <>
    <div className="topline"><div className="container"><span>QUARTA-FEIRA, 12 DE AGOSTO DE 2026</span><span className="top-message">O PORTAL DA COMUNIDADE BRASILEIRA NO JAPÃO</span><Socials /></div></div>
    <header className="header" id="inicio">
      <div className="container header-main"><Brand /><div className="header-tools"><span className="header-label">ACOMPANHE A JAPAN GOSPEL</span><Socials /><button className="language" aria-label="Selecionar idioma">🇧🇷 PT <ChevronDown /></button><button className="live-btn" onClick={onLive}><span className="live-dot" /><Headphones /> OUÇA AO VIVO</button></div><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Abrir menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button></div>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Menu principal"><div className="container"><div className="nav-links">{navItems.map((item, i) => <a key={item} className={i === 0 ? 'active' : ''} href={`#${['inicio','japao','radio','noticias','videos','utilidade','oracao'][i]}`} onClick={() => setOpen(false)}>{item}</a>)}</div><button className="search" aria-label="Pesquisar"><Search /></button></div></nav>
    </header>
  </>
}

function Latest() { return <div className="latest"><div className="container"><strong><span /> ÚLTIMAS NOTÍCIAS</strong><div className="ticker"><p><b>JAPÃO</b> Governo anuncia novo suporte multilíngue</p><p><b>COMUNIDADE</b> Consulado atualiza calendário itinerante</p></div><a href="#noticias">VER TODAS <ArrowRight /></a></div></div> }

function Hero() {
  const main = leadStories[0]
  return <main><Latest /><section className="hero container" aria-label="Notícias em destaque"><div className="hero-grid">
    <article className="lead-story"><img src={main.image} alt="Comunidade brasileira reunida no Japão" /><div className="lead-overlay"><span className="tag">{main.category}</span><h1>{main.title}</h1><p>{main.summary}</p><a className="orange-btn" href="#noticias">LER MATÉRIA COMPLETA <ArrowRight /></a><div className="dots" aria-label="Slide 1 de 3"><i className="active" /><i /><i /></div></div></article>
    <div className="side-news">{leadStories.slice(1).map(story => <article key={story.id}><img src={story.image} alt="" /><div><span>{story.category}</span><h3>{story.title}</h3><small><CalendarDays /> {story.date}</small></div></article>)}</div>
    <aside className="alerts"><div className="alerts-title"><span><Bell /> ALERTA JAPÃO</span><small>INFORMAÇÃO EM TEMPO REAL</small></div>{alerts.map(a => <article key={a.type}><span className={`alert-icon ${a.level}`}><a.icon /></span><div><b>{a.type}</b><h3>{a.title}</h3><small>{a.date}</small></div></article>)}<a href="#alertas">VER TODOS OS ALERTAS <ArrowRight /></a></aside>
  </div></section></main>
}

function SectionTitle({ title, action }) { return <div className="section-head"><h2>{title}</h2>{action && <a href="#noticias">{action} <ArrowRight /></a>}</div> }

function Videos() { return <section className="videos" id="videos"><div className="container"><SectionTitle title="VÍDEOS EM DESTAQUE" action="VER TODOS OS VÍDEOS" /><div className="video-grid">{videos.map(v => <article key={v.title}><div className="video-image"><img src={v.image} alt="" /><button aria-label={`Reproduzir ${v.title}`}><Play fill="currentColor" /></button><span>{v.time}</span></div><small>{v.category}</small><h3>{v.title}</h3><time>{v.date}</time></article>)}</div></div></section> }

function Radio({ externalPlay }) {
  const [playing, setPlaying] = useState(false), [volume, setVolume] = useState(65); const ref = useRef(null)
  const isPlaying = playing || externalPlay
  useEffect(() => { if (externalPlay) ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }, [externalPlay])
  return <section className="radio-section" id="radio" ref={ref}><div className="container radio-wrap"><div className="radio-brand"><span>JAPAN</span><b>GOSPEL</b><small>A RÁDIO QUE EDIFICA E INFORMA</small></div><div className="player"><div className="now"><button className="play" onClick={() => setPlaying(!isPlaying)} aria-label={isPlaying ? 'Pausar rádio' : 'Tocar rádio'}>{isPlaying ? <Pause /> : <Play fill="currentColor" />}</button><div><span><i className="live-dot" /> AO VIVO</span><strong>{isPlaying ? 'Manhã de Esperança' : 'Japan Gospel Rádio'}</strong><small>{isPlaying ? 'com Pr. Lucas Martins' : 'Sua companhia no Japão'}</small></div></div><div className={`wave ${isPlaying ? 'is-playing' : ''}`} aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <i key={i} style={{ '--h': `${18 + ((i * 17) % 62)}%`, '--d': `${(i % 7) * .08}s` }} />)}</div><div className="volume"><Volume1 /><input aria-label="Volume" type="range" min="0" max="100" value={volume} onChange={e => setVolume(e.target.value)} /><Volume2 /></div></div><a className="outline-btn" href="#programacao">VER PROGRAMAÇÃO <ArrowRight /></a></div></section>
}

function Utility() { return <section className="utility" id="utilidade"><div className="container"><SectionTitle title="UTILIDADE PÚBLICA" /><div className="utility-layout"><div><span>INFORMAÇÃO PARA FACILITAR<br />A SUA VIDA NO JAPÃO.</span><p>Guias práticos e informação segura para a comunidade brasileira.</p></div><div className="services">{publicServices.map((s, i) => <a href="#servicos" key={s}><b>0{i + 1}</b><span>{s}</span><ArrowRight /></a>)}<a className="more" href="#servicos">VER MAIS <ArrowRight /></a></div></div></div></section> }

function Prayer() { return <section className="prayer" id="oracao"><div className="container prayer-inner"><div><span>UM ESPAÇO DE FÉ E ACOLHIMENTO</span><h2>PRECISA DE ORAÇÃO?</h2><p>Você não está sozinho. Compartilhe seu pedido com nossa equipe. Vamos orar por você e por sua família.</p><button className="orange-btn" onClick={() => alert('Em breve, o formulário de pedidos estará disponível.')}><Heart /> ENVIAR PEDIDO DE ORAÇÃO</button></div><blockquote>“Não andem ansiosos por coisa alguma, mas em tudo, pela oração e súplicas, apresentem seus pedidos a Deus.”<b>FILIPENSES 4:6</b></blockquote></div></section> }

function Footer() {
  const [email, setEmail] = useState(''); const [sent, setSent] = useState(false)
  return <footer id="redes"><div className="container footer-grid"><div className="footer-about"><Brand light /><p>Notícias, informação, fé e serviço para conectar e fortalecer a comunidade brasileira que vive no Japão.</p><Socials /></div><div><h3>NAVEGAÇÃO</h3><a href="#inicio">Início</a><a href="#japao">Japão</a><a href="#radio">Rádio Gospel</a><a href="#videos">Vídeos</a><a href="#utilidade">Utilidade Pública</a></div><div><h3>INSTITUCIONAL</h3><a href="#sobre">Sobre nós</a><a href="#contato">Fale conosco</a><a href="#termos">Política de privacidade</a><a href="#termos">Termos de uso</a></div><div className="footer-news"><h3>RECEBA NOSSAS NOTÍCIAS</h3><p>Informação importante direto no seu e-mail.</p><form onSubmit={e => { e.preventDefault(); setSent(true) }}>{sent ? <strong>Cadastro realizado!</strong> : <><label className="sr-only" htmlFor="email">Seu e-mail</label><input id="email" type="email" required placeholder="Seu melhor e-mail" value={email} onChange={e => setEmail(e.target.value)} /><button aria-label="Cadastrar"><Send /></button></>}</form><div className="app"><Smartphone /><span><small>EM BREVE</small><b>APLICATIVO<br />JAPAN GOSPEL</b></span></div></div></div><div className="copyright"><div className="container"><span>© 2026 JAPAN GOSPEL. TODOS OS DIREITOS RESERVADOS.</span><span>NOTÍCIAS • INFORMAÇÃO • FÉ</span></div></div></footer>
}

export default function App() { const [playRadio, setPlayRadio] = useState(false); return <><Header onLive={() => setPlayRadio(true)} /><Hero /><Videos /><Radio externalPlay={playRadio} /><Utility /><Prayer /><Footer /></> }
