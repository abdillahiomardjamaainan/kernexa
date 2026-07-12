"use client";

import { useState } from "react";
import {
  ArrowRight, Bot, BrainCircuit, Check, ChevronRight, Database,
  FileSearch, GitBranch, Menu, Network, Play, Plug, ShieldCheck,
  Sparkles, Target, Workflow, X, Zap,
} from "lucide-react";

const modules = [
  { code: "CH", icon: Plug, label: "Connect Hub", title: "Connectez votre écosystème", text: "Reliez CRM, ERP, bases de données, messageries et APIs à une couche IA sécurisée.", features: ["Sources", "Actions", "Synchronisation"], color: "violet" },
  { code: "KH", icon: FileSearch, label: "Knowledge Hub", title: "Activez vos connaissances", text: "Transformez vos documents en une base RAG fiable, permissionnée et toujours accompagnée de ses sources.", features: ["RAG", "Recherche hybride", "Citations"], color: "blue" },
  { code: "NS", icon: BrainCircuit, label: "NLP Studio", title: "Comprenez tous vos textes", text: "Créez des projets de classification, NER, anonymisation et résumé adaptés au vocabulaire de votre métier.", features: ["Classification", "NER", "PII & résumé"], color: "green" },
  { code: "AH", icon: Bot, label: "Agent Hub", title: "Déployez des agents utiles", text: "Donnez à chaque agent un rôle, des connaissances, des outils et des limites clairement définies.", features: ["Outils", "Mémoire", "Validation humaine"], color: "orange" },
  { code: "WS", icon: Workflow, label: "Workflow Studio", title: "Orchestrez sans friction", text: "Composez visuellement des automatisations fiables avec conditions, approbations et gestion des erreurs.", features: ["No-code", "Déclencheurs", "Approbations"], color: "pink" },
  { code: "CC", icon: ShieldCheck, label: "AI Control Center", title: "Pilotez toute votre IA", text: "Suivez la qualité, les coûts, les permissions et chaque décision depuis un cockpit unique.", features: ["Évaluation", "Observabilité", "Gouvernance"], color: "cyan" },
];

const integrations = [
  { name: "Google Cloud", logo: "/brands/googlecloud.svg" },
  { name: "Microsoft", logo: "/brands/microsoft.svg" },
  { name: "Salesforce", logo: "/brands/salesforce.svg" },
  { name: "Snowflake", logo: "/brands/snowflake.svg" },
  { name: "HubSpot", logo: "/brands/hubspot.svg" },
  { name: "Slack", logo: "/brands/slack.svg" },
];

const flow = [
  { icon: Database, name: "HubSpot", sub: "Nouveau lead", color: "#ff7a59" },
  { icon: BrainCircuit, name: "Lead Agent", sub: "Analyse & enrichit", color: "#8b5cf6" },
  { icon: Target, name: "Scoring", sub: "Score : 92/100", color: "#22c55e" },
  { icon: Zap, name: "Action", sub: "Route vers Sales", color: "#f59e0b" },
];

function Logo() {
  return <a href="#" className="logo" aria-label="Kernexa AI, accueil"><span className="logo-mark"><img src="/brand/kernexa-symbol.png" alt="" /></span><span>Kernexa<span>.ai</span></span></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <main className="site-shell">
      <nav className="nav-wrap">
        <Logo />
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#platform" onClick={() => setMenuOpen(false)}>Plateforme</a>
          <a href="#solutions" onClick={() => setMenuOpen(false)}>Solutions</a>
          <a href="#vision" onClick={() => setMenuOpen(false)}>Notre vision</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="mobile-cta" href="#contact">Demander un accès</a>
        </div>
        <div className="nav-actions"><a href="#platform" className="login-link">Découvrir</a><a href="#contact" className="button small">Demander un accès <ArrowRight size={15}/></a></div>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">{menuOpen ? <X/> : <Menu/>}</button>
      </nav>

      <section className="hero" id="vision">
        <div className="orb orb-one"/><div className="orb orb-two"/>
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot"/> AI OPERATIONS HUB · PARIS</div>
          <h1>L’IA qui fait<br/><span>avancer vos opérations.</span></h1>
          <p>Unifiez vos données. Déployez des agents. Automatisez le travail. Kernexa AI transforme l’intelligence artificielle en impact métier réel.</p>
          <div className="hero-actions">
            <a href="#contact" className="button primary">Construire avec Kernexa <ArrowRight size={17}/></a>
            <button className="button ghost" onClick={() => setDemoOpen(true)}><span className="play"><Play size={13} fill="currentColor"/></span> Voir la plateforme</button>
          </div>
          <div className="trust-line"><div className="avatars"><span>AM</span><span>SK</span><span>JL</span><span>+</span></div><p><b>Conçu avec des équipes métier</b><br/>pour résoudre des problèmes réels</p></div>
          <div className="scroll-cue"><span>01</span><i/><b>DÉCOUVRIR</b></div>
        </div>

        <div className="product-visual" aria-label="Aperçu de la plateforme Kernexa AI">
          <div className="visual-glow"/>
          <div className="app-window">
            <div className="window-bar"><div className="window-dots"><i/><i/><i/></div><span>kernexa.ai / workspace</span><div className="live"><i/> LIVE</div></div>
            <div className="app-body">
              <aside className="mini-sidebar"><div className="mini-logo"><img src="/brand/kernexa-symbol.png" alt="" /></div>{[Network, Workflow, Bot, Database].map((Icon,i)=><div className={`mini-icon ${i===1?"active":""}`} key={i}><Icon size={16}/></div>)}</aside>
              <div className="canvas">
                <div className="canvas-head"><div><small>WORKSPACE / AUTOMATIONS</small><h3>Lead qualification</h3></div><button><Play size={12} fill="currentColor"/> Run flow</button></div>
                <div className="flow-canvas">
                  {flow.map((step, i) => <div className="flow-group" key={step.name}>
                    <div className="flow-card"><span style={{background: `${step.color}18`, color: step.color}}><step.icon size={17}/></span><div><b>{step.name}</b><small>{step.sub}</small></div><i className="status-dot"/></div>
                    {i < flow.length-1 && <div className="connector"><i/><ChevronRight size={12}/></div>}
                  </div>)}
                </div>
                <div className="run-log"><div><span className="pulse-dot"/><b>Run completed successfully</b></div><span>1.8 sec · 4 steps</span></div>
              </div>
            </div>
          </div>
          <div className="floating-card fc-one"><span><BrainCircuit size={17}/></span><div><small>AGENT ACCURACY</small><b>98.4% <em>↑ 4.2%</em></b></div></div>
          <div className="floating-card fc-two"><Check size={16}/><div><b>Workflow déployé</b><small>Production · il y a 2 min</small></div></div>
        </div>
      </section>

      <section className="logo-strip"><span>Une infrastructure pensée pour s’intégrer à</span><div>{integrations.map(item => <span className="integration-brand" key={item.name}>{item.logo && <img src={item.logo} alt=""/>}<b>{item.name}</b></span>)}</div></section>

      <section className="manifesto">
        <span className="manifesto-index">01 — NOTRE CONVICTION</span>
        <p>L’IA ne doit pas être une expérimentation de plus.</p>
        <h2>Elle doit devenir une <em>capacité opérationnelle</em>, utile à chaque équipe et mesurable à chaque étape.</h2>
        <div className="manifesto-mark"><img src="/brand/kernexa-symbol.png" alt="" /></div>
      </section>

      <section className="section modules-section" id="platform">
        <div className="section-heading"><div><span className="section-kicker">UNE PLATEFORME, SIX SUPER-POUVOIRS</span><h2>Tout ce qu’il faut pour<br/>industrialiser votre IA.</h2></div><p>Assemblez les briques dont vous avez besoin aujourd’hui. Ajoutez les autres demain. Une architecture modulaire qui grandit avec vos ambitions.</p></div>
        <div className="module-grid">{modules.map((m, index) => <article className={`module-card ${m.color}`} key={m.label}><div className="card-number">0{index + 1}</div><div className="product-emblem"><div className="module-icon"><m.icon size={24}/></div><b>{m.code}</b></div><span>{m.label}</span><h3>{m.title}</h3><p>{m.text}</p><div className="feature-chips">{m.features.map(feature => <i key={feature}>{feature}</i>)}</div><a href="#contact"><span>Explorer le produit</span><ArrowRight size={14}/></a></article>)}</div>
      </section>

      <section className="section split-section" id="solutions">
        <div className="split-copy"><span className="section-kicker">DE L’IDÉE À LA VALEUR</span><h2>Commencez petit.<br/>Pensez grand.</h2><p>Pas besoin de tout construire le premier jour. Lancez un premier cas d’usage à forte valeur, mesurez son impact, puis déployez progressivement.</p><div className="steps">{[
          ["01", "Connectez", "Vos données et outils existants, en toute sécurité."],
          ["02", "Construisez", "Un agent ou workflow adapté à votre métier."],
          ["03", "Pilotez", "La qualité, les coûts et l’impact depuis un seul cockpit."],
        ].map(s=><div className="step" key={s[0]}><span>{s[0]}</span><div><b>{s[1]}</b><p>{s[2]}</p></div></div>)}</div></div>
        <div className="metric-panel"><div className="metric-top"><span>Impact opérationnel</span><span className="period">30 derniers jours</span></div><div className="big-metric"><b>+42%</b><span>de productivité équipe</span></div><div className="chart"><div className="grid-lines"/><svg viewBox="0 0 500 160" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b5cf6" stopOpacity=".35"/><stop offset="1" stopColor="#8b5cf6" stopOpacity="0"/></linearGradient></defs><path d="M0,140 C55,130 62,112 115,119 S185,105 220,92 S280,110 320,70 S380,82 420,43 S470,37 500,18 L500,160 L0,160Z" fill="url(#area)"/><path d="M0,140 C55,130 62,112 115,119 S185,105 220,92 S280,110 320,70 S380,82 420,43 S470,37 500,18" fill="none" stroke="#9f7aea" strokeWidth="3"/></svg></div><div className="mini-metrics"><div><span>Heures économisées</span><b>184 h</b></div><div><span>Workflows actifs</span><b>27</b></div><div><span>Tâches automatisées</span><b>12.8k</b></div></div></div>
      </section>

      <section className="cta-section" id="contact"><div className="cta-glow"/><span className="section-kicker">PRÊTS À PASSER À L’ACTION ?</span><h2>Construisons votre premier<br/><em>cas d’usage IA.</em></h2><p>Rejoignez les entreprises qui transforment déjà leurs opérations avec une IA utile, maîtrisée et mesurable.</p><div className="hero-actions center"><a className="button primary light" href="mailto:hello@kernexa.ai">Parler à un expert <ArrowRight size={17}/></a><a className="button ghost" href="#platform">Explorer la plateforme</a></div></section>

      <footer><Logo/><p>© 2026 Kernexa AI. Construit en France, pensé pour le monde.</p><div><a href="#">Confidentialité</a><a href="#">Sécurité</a><a href="mailto:hello@kernexa.ai">Contact</a></div></footer>

      {demoOpen && <div className="modal-backdrop" onClick={()=>setDemoOpen(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button onClick={()=>setDemoOpen(false)}><X/></button><div className="demo-icon"><Sparkles/></div><span className="section-kicker">APERÇU PRODUIT</span><h2>Votre cockpit IA, bientôt en mouvement.</h2><p>Cette première version pose l’univers visuel de Kernexa AI. La prochaine étape sera un prototype interactif du workspace, connecté à un premier cas d’usage réel.</p><a href="#contact" onClick={()=>setDemoOpen(false)} className="button primary">Construire le pilote <ArrowRight size={16}/></a></div></div>}
    </main>
  );
}
