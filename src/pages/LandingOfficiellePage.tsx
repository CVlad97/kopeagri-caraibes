import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const WA = 'https://wa.me/596696653589?text=Bonjour%2C%20je%20souhaite%20rejoindre%20Kop%C3%A9Agri'

const styles = `

  .hub { min-height: 100vh; background: #f7faf7; color: #173b2d; font-family: Inter, ui-sans-serif, system-ui, sans-serif; }
  .hub * { box-sizing: border-box; }
  .hub a { color: inherit; text-decoration: none; }
  .hub-shell { width: min(1180px, calc(100% - 32px)); margin: 0 auto; }
  .hub-nav { display:flex; align-items:center; justify-content:space-between; gap:18px; padding:18px 0; }
  .brand { display:flex; align-items:center; gap:10px; font-weight:900; letter-spacing:-.03em; font-size:1.05rem; }
  .brand-mark { display:grid; place-items:center; width:40px; height:40px; border-radius:14px; background:#1d6b46; color:white; font-size:1.3rem; box-shadow:0 8px 20px #1d6b4630; }
  .nav-links { display:flex; align-items:center; gap:20px; font-size:.9rem; color:#547062; }
  .nav-links a:hover { color:#1d6b46; }
  .button { display:inline-flex; align-items:center; justify-content:center; gap:8px; border:0; border-radius:12px; padding:12px 17px; font-weight:800; cursor:pointer; transition:transform .2s, box-shadow .2s; }
  .button:hover { transform:translateY(-2px); box-shadow:0 10px 24px #173b2d20; }
  .hub a.button-primary { color:#fff; background:#1d6b46; }
  .hub a.button-primary:hover { color:#fff; background:#124c35; }
  .hub a.button:focus-visible { outline:3px solid #f4c95d; outline-offset:3px; }
  .hub .hero-actions { justify-content:flex-start; }
  .button-gold { color:#173b2d; background:#f4c95d; }
  .button-light { background:white; color:#1d6b46; border:1px solid #dce9df; }
  .hub .hero { display:grid; grid-template-columns:1.1fr .9fr; gap:32px; align-items:center; padding:38px 34px; margin-top:12px; border-radius:24px; background:linear-gradient(90deg,rgba(8,34,25,.86) 0%,rgba(8,34,25,.5) 58%,rgba(8,34,25,.12) 100%),url('${import.meta.env.BASE_URL}visuals/le-vauclin-market.jpg') center/cover; box-shadow:0 12px 35px #183b2820; }
  .eyebrow { color:#b87516; text-transform:uppercase; font-size:.75rem; letter-spacing:.13em; font-weight:900; }
  .hub .hero h1 { max-width:700px; margin:14px 0 18px; font-size:clamp(2.3rem, 5vw, 4.3rem); line-height:1.05; letter-spacing:-.05em; color:#fffdf6 !important; text-shadow:0 2px 14px #061c1580; }
  .hub .hero h1 span { color:#f8d16d !important; }
  .hub .hero-copy { max-width:620px; font-size:1.12rem; line-height:1.65; color:#fff9ec !important; text-shadow:0 1px 8px #061c1580; }
  .hero-actions { display:flex; flex-wrap:wrap; gap:12px; margin:26px 0 18px; }
  .hub .hero .micro-proof { display:flex; flex-wrap:wrap; gap:14px; color:#fff9e8 !important; font-size:.84rem; }
  .hub .hero .micro-proof strong { color:#f4c95d; }
  .hub .hero-card { position:relative; overflow:hidden; padding:18px; border-radius:20px; color:white; background:rgba(11,50,36,.88); box-shadow:0 15px 35px #09251855; }
  .hero-card:before { content:''; position:absolute; width:230px; height:230px; border-radius:50%; right:-80px; top:-80px; background:#f4c95d30; }
  .hero-photo-grid { position:relative; display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:16px; }
  .hero-photo-grid img { width:100%; height:220px; object-fit:cover; border-radius:14px; border:1px solid #ffffff2d; }
  .hero-photo-grid img:first-child { object-position:center; }
  .photo-credits {font-size:.65rem;color:#d5e6df;line-height:1.4;margin:3px 0 18px}
  .photo-credits a {text-decoration:underline;color:#f9d875}
  .live { position:relative; display:flex; justify-content:space-between; align-items:center; margin-bottom:22px; font-size:.8rem; }
  .live-dot { display:inline-block; width:8px; height:8px; margin-right:7px; border-radius:50%; background:#75e29c; box-shadow:0 0 0 5px #75e29c25; }
  .snapshot { position:relative; display:grid; grid-template-columns:1fr 1fr; gap:10px; }
  .snapshot-item { padding:15px; border:1px solid #ffffff22; border-radius:16px; background:#ffffff0e; }
  .snapshot-item b { display:block; font-size:1.55rem; color:#f9d875; }
  .snapshot-item small { color:#d4e7da; }
  .alert { position:relative; margin-top:12px; padding:13px 15px; border-radius:14px; background:#ffffff12; font-size:.85rem; line-height:1.45; }
  .section { padding:54px 0; }
  .section-heading { display:flex; align-items:end; justify-content:space-between; gap:20px; margin-bottom:22px; }
  .section-heading h2 { margin:0; font-size:clamp(1.6rem, 3vw, 2.3rem); letter-spacing:-.045em; color:#123a2a; }
  .section-heading p { max-width:480px; margin:0; color:#688073; line-height:1.55; }
  .role-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; }
  .role { text-align:left; padding:20px; border:1px solid #dce9df; border-radius:18px; background:white; cursor:pointer; transition:all .2s; }
  .role:hover, .role.active { border-color:#1d6b46; box-shadow:0 12px 28px #1d6b4618; transform:translateY(-3px); }
  .role-icon { font-size:1.55rem; }
  .role h3 { margin:12px 0 5px; font-size:1rem; }
  .role p { margin:0; color:#71877a; font-size:.86rem; line-height:1.45; }
  .role-link { display:block; margin-top:15px; color:#1d6b46; font-weight:800; font-size:.82rem; }
  .workflow { display:grid; grid-template-columns:repeat(4,1fr); gap:0; overflow:hidden; border:1px solid #dce9df; border-radius:22px; background:white; }
  .step { position:relative; padding:24px 20px; border-right:1px solid #e4eee7; }
  .step:last-child { border-right:0; }
  .step-number { display:grid; place-items:center; width:30px; height:30px; border-radius:50%; color:white; background:#1d6b46; font-weight:900; }
  .step h3 { margin:15px 0 7px; font-size:1rem; }
  .step p { margin:0; color:#71877a; font-size:.88rem; line-height:1.5; }
  .market { display:grid; grid-template-columns:1.1fr .9fr; gap:16px; }
  .market-card { padding:24px; border-radius:22px; background:white; border:1px solid #dce9df; }
  .market-card.dark { color:white; background:#1d6b46; border:0; }
  .market-card h3 { margin:0 0 8px; font-size:1.25rem; }
  .market-card p { color:#71877a; line-height:1.55; }
  .dark p { color:#d1e6d8; }
  .listing { display:flex; justify-content:space-between; gap:15px; align-items:center; padding:15px 0; border-top:1px solid #ffffff26; }
  .listing b { display:block; }
  .listing small { color:#c4dfcd; }
  .price { color:#f9d875; font-weight:900; white-space:nowrap; }
  .cta { display:flex; align-items:center; justify-content:space-between; gap:22px; padding:30px; border-radius:24px; background:linear-gradient(100deg,#f4c95d,#f8dfa0); }
  .cta h2 { margin:0 0 7px; color:#173b2d; letter-spacing:-.04em; }
  .cta p { margin:0; color:#566d5e; }
  .fresco { margin-top:16px; border-radius:28px; overflow:hidden; padding:36px; color:#fffbea; background:radial-gradient(ellipse at 85% 10%,#cfaa5b55,transparent 40%),linear-gradient(110deg,#143d31 0%,#12505a 57%,#0d374c 100%); }
  .fresco h2 { margin:8px 0; font-size:clamp(1.7rem,3vw,2.8rem); letter-spacing:-.04em; color:#fff8e7; }
  .fresco p { color:#e1ede7; line-height:1.6; max-width:750px; }
  .fresco-art { display:flex; justify-content:space-around; align-items:center; flex-wrap:wrap; gap:18px; margin:26px 0 12px; font-size:clamp(2.5rem,6vw,5.4rem); }
  .fresco-art span { display:grid; place-items:center; min-width:92px; min-height:100px; border-radius:50%; background:#ffffff14; border:1px solid #ffffff22; }
  .fresco .button { background:#f0c66b; color:#16392e; }
  .hub-footer { display:flex; justify-content:space-between; gap:20px; padding:28px 0 42px; color:#71877a; font-size:.85rem; }
  .hub-footer div { display:flex; gap:16px; flex-wrap:wrap; }
  @media (max-width: 800px) { .hub .hero {padding:26px 18px;background-position:58% center} .hero,.market { grid-template-columns:1fr; } .hero { padding-top:30px; } .role-grid { grid-template-columns:1fr 1fr; } .workflow { grid-template-columns:1fr 1fr; } .step:nth-child(2) { border-right:0; } .step:nth-child(-n+2) { border-bottom:1px solid #e4eee7; } .hub-nav {flex-wrap:wrap} .nav-links {display:flex;order:3;width:100%;overflow-x:auto;gap:15px;padding:9px 0;white-space:nowrap;font-size:.8rem} .section-heading,.cta,.hub-footer { align-items:flex-start; flex-direction:column; } }
  @media (max-width: 480px) { .hub-shell { width:min(100% - 24px, 1180px); } .role-grid,.workflow { grid-template-columns:1fr; } .step { border-right:0; border-bottom:1px solid #e4eee7; } .step:last-child { border-bottom:0; } .hero h1 { font-size:2.75rem; } .hero-actions .button { width:100%; } }
  .hub {background:#fafbf8;overflow-x:clip}
  .hub-shell {width:min(1180px,calc(100% - 40px))}
  .hub-nav {position:sticky;top:0;z-index:20;background:#fafbf8f5;backdrop-filter:blur(12px)}
  .hub .hero {grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);padding:clamp(24px,4vw,48px)}
  .hub .hero h1 {font-size:clamp(2.2rem,5vw,4rem)}
  .hub .hero-card {box-shadow:none}
  .hub .section {padding:32px 0}
  .hub .fresco {padding:24px}
  .hub .button,.hub button,.hub-mobile-nav a {min-height:44px}
  .hub a:focus-visible,.hub button:focus-visible,.hub input:focus-visible {outline:3px solid #b87516;outline-offset:3px}
  .hub-search {display:block;font-weight:700;margin:18px 0}
  .hub-search input {display:block;width:min(100%,520px);min-height:48px;border:1px solid #a6b8ab;border-radius:12px;padding:12px 16px;margin-top:6px;background:white;color:#173b2d;font:inherit}
  .hub .kp-market-preview {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
  .hub .kp-market-item {min-width:0;overflow:hidden;border-radius:16px;background:white;border:1px solid #dce9df;box-shadow:none}
  .hub .kp-market-item img {width:100%;height:170px;object-fit:cover}
  .hub .kp-market-item a {display:inline-flex;align-items:center;min-height:44px;color:#176443}
  .hub-mobile-nav {display:none}
  @media(max-width:800px){
    .hub-shell {width:calc(100% - 24px)}
    .hub .hero {grid-template-columns:minmax(0,1fr);gap:20px}
    .hub .hero-card {padding:12px}
    .hub .hero-photo-grid img {height:140px}
    .hub .kp-market-preview {grid-template-columns:repeat(2,minmax(0,1fr))}
    .hub .nav-links {display:none}
    .hub-mobile-nav {display:grid;grid-template-columns:repeat(4,1fr);position:fixed;bottom:0;left:0;right:0;background:#fff;z-index:40;border-top:1px solid #dce9df;padding:6px 4px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -4px 18px #173b2d12}
    .hub-mobile-nav a {display:grid;place-items:center;font-size:.82rem;font-weight:800;color:#176443}
    .hub-footer {padding-bottom:100px}
  }
  @media(max-width:480px){.hub .kp-market-preview {grid-template-columns:minmax(0,1fr)}.hub .hero h1 {font-size:2.25rem}.hub .hero-copy {font-size:1rem}.hub .section {padding:24px 0}.hub .hero-actions {margin:18px 0}.hub .snapshot {display:none}}
  @media(prefers-reduced-motion:reduce){.hub *{transition:none!important;scroll-behavior:auto!important}}

`

type Role = { icon: string; title: string; description: string; href: string; action: string }

const roles: Role[] = [
  { icon: '🌱', title: 'Je produis', description: 'Je déclare un lot, une parcelle ou une disponibilité.', href: '/inscription', action: 'Déclarer ma production' },
  { icon: '🛒', title: "J'achète", description: 'Je trouve des volumes locaux, tracés et disponibles.', href: '/mareyage', action: 'Voir les produits' },
  { icon: '🚚', title: 'Je transporte', description: 'Je propose une tournée, du froid ou du stockage.', href: '/inscription', action: 'Proposer mes capacités' },
  { icon: '🤝', title: "Je m'engage", description: 'Je rejoins le pilote comme partenaire du territoire.', href: '/partenariat-pilote', action: 'Devenir partenaire' },
]

export default function LandingOfficiellePage() {
  const [marketAudience, setMarketAudience] = useState<'particulier' | 'professionnel'>('particulier')
  const [marketCategory, setMarketCategory] = useState<'tous' | 'fruits' | 'legumes' | 'mer'>('tous')
  const [activeRole, setActiveRole] = useState(0)
  const [search, setSearch] = useState('')
  const role = useMemo(() => roles[activeRole], [activeRole])

  return (
    <main className="hub">
      <style>{styles}</style>
      <div className="hub-shell">
        <header className="hub-nav">
          <Link className="brand" to="/"><span className="brand-mark">🌿</span><span>KopéAgri<br /><small>& Pêche Caraïbes</small></span></Link>
          <nav className="nav-links" aria-label="Navigation principale"><a href="#catalogue-public">Marketplace</a><a href="#fonctionnement">Comment ça marche</a><Link to="/offres-pilote">Offres & services</Link><Link to="/inscription">Devenir partenaire</Link><Link to="/guide">Aide</Link></nav>
          <a className="button button-primary" href={WA}>WhatsApp ↗</a>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <div>

            <div className="eyebrow">Pilote Martinique · ouvert aux partenaires</div>
            <h1 id="hero-title">La production locale,<br /><span>enfin coordonnée.</span></h1>
            <p className="hero-copy">KopéAgri prépare le rapprochement des producteurs, pêcheurs, transporteurs et acheteurs, dont les traiteurs de Martinique. Les volumes, la livraison et la traçabilité sont confirmés au cas par cas.</p>
            <div className="hero-actions"><Link className="button button-primary" to={role.href}>{role.action} →</Link><Link className="button button-gold" to="/devis-approvisionnement">Demander un devis approvisionnement →</Link><a className="button button-light" href="#catalogue-public">Voir les produits</a></div>
            <div className="micro-proof"><span>✓ Sans engagement</span><span>✓ Pensé pour le terrain</span><span><strong>●</strong> Données du pilote</span></div>

          </div>
          <aside className="hero-card" aria-label="Aperçu du marché local"><div className="hero-photo-grid"><img src={import.meta.env.BASE_URL+'visuals/le-vauclin-market.jpg'} alt="Marché de fruits et légumes au Vauclin, Martinique" loading="eager"/><img src={import.meta.env.BASE_URL+'visuals/fort-de-france-fish-market.jpg'} alt="Marché aux poissons à Fort-de-France, Martinique" loading="eager"/></div><p className="photo-credits">Photos : <a href="https://commons.wikimedia.org/wiki/File:Le-vauclin-fruits-and-vegetables-market.jpg" target="_blank" rel="noopener noreferrer">Olivier.jarfas (CC BY 3.0)</a> et <a href="https://commons.wikimedia.org/wiki/File:Fort-de-France_fish_market_2008_(1).jpg" target="_blank" rel="noopener noreferrer">Radosław Botev (CC BY 3.0 PL)</a>.</p>
            <div className="live"><span><i className="live-dot" />PRÉSENTATION DU PILOTE</span><span>Martinique</span></div>
            <div className="snapshot"><div className="snapshot-item"><b>34</b><small>communes prévues au périmètre</small></div><div className="snapshot-item"><b>Inscription</b><small>producteurs et acheteurs</small></div><div className="snapshot-item"><b>Devis</b><small>besoins et disponibilités à confirmer</small></div><div className="snapshot-item"><b>Pilote</b><small>transport et froid à organiser</small></div></div>
            <div className="alert">💡 <strong>À ne pas rater :</strong> inscrivez-vous pour construire ensemble les premières offres. Aucun stock ni débouché n’est garanti à ce stade.</div>
          </aside>
        </section>

        <section className="section" id="catalogue-public" aria-label="Catalogue public illustré">
          <div className="section-heading"><div><div className="eyebrow">Marketplace publique · aperçu</div><h2>Fruits, légumes et produits de la mer</h2></div><p>Photographies réelles d’illustration, non contractuelles : elles ne représentent pas les stocks des partenaires.</p></div>
          <div className="kp-audience-switch" role="group" aria-label="Type d'acheteur"><button type="button" aria-pressed={marketAudience === 'particulier'} onClick={() => setMarketAudience('particulier')}>Particulier · TTC</button><button type="button" aria-pressed={marketAudience === 'professionnel'} onClick={() => setMarketAudience('professionnel')}>Professionnel · HT / devis</button></div>
          <div className="kp-audience-switch" role="group" aria-label="Catégories de produits">{([['tous','Tous'],['fruits','Fruits'],['legumes','Légumes'],['mer','Produits de la mer']] as const).map(([key,label])=><button type="button" key={key} aria-pressed={marketCategory === key} onClick={()=>setMarketCategory(key)}>{label}</button>)}</div>
          <label className="hub-search">Rechercher un produit<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Ex. langouste, tomate, poisson" /></label><p style={{fontSize:14,color:'#456253',margin:'10px 0 16px'}}>Choisissez une catégorie, puis « Particulier » ou « Professionnel » pour consulter les conditions de prix et de livraison. Aucun compte requis pour voir les produits. Les exemples de prix servent uniquement à la présentation.</p><div className="kp-market-preview" aria-live="polite">
            {[
              { name:'Fruits de saison', image:'fruits.jpg', category:'fruits', description:'Assortiment de fruits frais, origine et variété à confirmer.', unit:'kg ou panier', delivery:'Retrait ou livraison à étudier' },
              { name:'Tomates fraîches', image:'tomates.jpg', category:'legumes', description:'Tomates pour particuliers et restauration, calibre à préciser.', unit:'kg', delivery:'Livraison locale sur devis' },
              { name:'Légumes frais', image:'legumes.jpg', category:'legumes', description:'Sélection de légumes de saison, selon les arrivages.', unit:'kg ou caisse', delivery:'Collecte ou livraison à organiser' },
              { name:'Maïs frais', image:'mais.jpg', category:'legumes', description:'Maïs, conditionnement et quantité minimale à confirmer.', unit:'pièce ou lot', delivery:'Retrait ou livraison sur demande' },
              { name:'Poisson frais', image:'poisson.jpg', category:'mer', description:'Pêche et mareyage, espèces et fraîcheur selon arrivages.', unit:'kg', delivery:'Transport réfrigéré à confirmer' },
              { name:'Langouste entière cuite', image:'../visuals/langouste-house/langouste-grillee-recadree.webp', category:'mer', description:'Langouste House, Schœlcher : entière grillée ou pochée sur demande. Photo de préparation réelle, sans preuve du stock actuel.', unit:'kg', delivery:'Retrait ou livraison à confirmer', partner:true },
            ].filter(item=>(marketCategory==='tous'||item.category===marketCategory)&&item.name.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(search.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim())).map(item => <article className="kp-market-item" key={item.name}>
              <img loading="lazy" decoding="async" width="360" height="155" src={`${import.meta.env.BASE_URL}${item.image.startsWith('../visuals/') ? item.image.slice(3) : 'market-photos/'+item.image}`} alt={`Photo de catégorie illustrative : ${item.name}`} />
              <div><h3>{item.name}</h3><p>{item.description}</p><p><b>Unité :</b> {item.unit}</p><p><b>Livraison :</b> {item.delivery}</p>
              <strong>{marketAudience === 'particulier' ? (item.partner ? '86,80 € / kg · tarif communiqué le 22/10/2026, à reconfirmer' : ({'Fruits de saison':'4,00 €/kg','Tomates fraîches':'3,50 €/kg','Légumes frais':'3,00 €/kg','Maïs frais':'1,50 €/pièce','Poisson frais':'15,00 €/kg'} as Record<string,string>)[item.name] + ' · exemple fictif TTC, non contractuel') : 'Prix professionnel HT sur devis · volume à préciser'}</strong>
              {item.partner ? <Link to="/partenaires/langouste-house">Fiche Langouste House →</Link> : <Link to="/devis-approvisionnement">Demander disponibilité et prix →</Link>}
              </div>
            </article>)}
          </div>
          <p className="kp-market-disclaimer">Photos de fruits et légumes : Unsplash. Langouste : Wikimedia Commons (CC BY-SA 2.0). Les photos ne représentent pas les stocks des partenaires. Les prix de démonstration sont fictifs, non issus d’un relevé de marché. Les tarifs réels seront renseignés par les partenaires. Prix, disponibilité, origine exacte et livraison à confirmer avant toute commande. Aucun stock réel n'est garanti dans cette vitrine.</p>
          <Link className="button button-primary" to="/devis-approvisionnement">Demander un prix ou une livraison →</Link> 
        </section>
        <section className="fresco fresco-photos" aria-labelledby="fresco-title">
          <div className="eyebrow" style={{color:'#f0c66b'}}>Terre · Mer · Transmission · Innovation</div>
          <h2 id="fresco-title">Nos racines nourrissent l’avenir.</h2>
          <p>Du jardin créole aux embarcations de pêche, nous réunissons producteurs, pêcheurs et transporteurs autour de produits locaux et de demandes de devis fiables.</p>
          <div className="fresco-art fresco-photo-grid" aria-label="Photographies de fruits, légumes et produits de la mer"><img src={import.meta.env.BASE_URL+'market-photos/fruits.jpg'} alt="Fruits frais, photographie illustrative"/><img src={import.meta.env.BASE_URL+'market-photos/legumes.jpg'} alt="Légumes frais, photographie illustrative"/><img src={import.meta.env.BASE_URL+'market-photos/poisson.jpg'} alt="Poisson, photographie illustrative"/></div>
        </section>
        <section className="section" aria-labelledby="sancofa-title">
          <div className="market-card" style={{border:'2px solid #d3b977',background:'#fffdf5',padding:30}}>
            <div className="eyebrow">Filière fruits & légumes · Projet de coopération France</div>
            <h2 id="sancofa-title">Sancofa : préparer l’approvisionnement de notre distributeur en France</h2>
            <p>Parcours pilote envisagé : présentation des produits, qualification des disponibilités, devis, contrôle documentaire, organisation logistique et suivi des lots jusqu’au distributeur. Les volumes, prix, conditions d’expédition et validations réglementaires restent à confirmer entre partenaires.</p>
            <p><strong>Référence fournie pour le rapprochement commercial :</strong> <a href="https://www.kantekant.fr/" target="_blank" rel="noopener noreferrer" style={{textDecoration:'underline',color:'#1d6b46'}}>Kantekant.fr</a>. Ses données commerciales ne sont pas encore synchronisées ni vérifiées ici.</p>
            <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:18}}>
              <Link className="button button-primary" to="/inscription">Créer mon dossier partenaire →</Link>
              <Link className="button button-gold" to="/devis-approvisionnement">Tester une demande de devis →</Link>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="pilote-langouste">
          <div className="market-card" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:22,alignItems:'center',border:'2px solid #e6c77b'}}>
            <img src={import.meta.env.BASE_URL+'visuals/langouste-house/terrasse.jpg'} alt="Terrasse réelle Langouste House à Fond-Lahaye" loading="lazy" style={{width:'100%',height:240,objectFit:'cover',borderRadius:14}}/>
            <div><div className="eyebrow">Piste d’approvisionnement à confirmer</div><h2 id="pilote-langouste">Langouste House / Vivier Caraïbe</h2><p>Produits de la mer à Schœlcher : approvisionnement B2B, B2C et étude d’export, uniquement sur devis et sous réserve de disponibilité et de conformité.</p><Link className="button button-primary" to="/mareyage">Découvrir le mareyage B2B / B2C →</Link>  <Link className="button button-light" to="/partenaire/langouste-house">Voir la fiche Langouste House →</Link></div>
          </div>
        </section>

        <section className="section" id="marche" aria-labelledby="market-title">
          <div className="section-heading"><div><div className="eyebrow">Préparation du marché</div><h2 id="market-title">Construisons les premières offres locales</h2></div><p>Exemples de besoins possibles, non publiés comme commandes réelles. Les premiers partenaires peuvent maintenant se présenter.</p></div>
          <div className="market"><div className="market-card dark"><h3>Exemples de besoins à qualifier</h3><p>Illustrations non contractuelles : aucun acheteur ou volume n’est confirmé.</p><div className="listing"><span><b>Fruits tropicaux</b><small>Fort-de-France · volume à définir</small></span><span className="price">Exemple</span></div><div className="listing"><span><b>Poisson frais</b><small>Le Marin · prospect à identifier</small></span><span className="price">Exemple</span></div><div className="listing"><span><b>Légumes pays</b><small>Le Lamentin · prospect à identifier</small></span><span className="price">Exemple</span></div></div><div className="market-card"><h3>Déclarer une disponibilité</h3><p>Produit, quantité, commune et date : les informations de base pour constituer votre dossier. Publication après validation.</p><Link className="button button-gold" to="/collecte">Déclarer une disponibilité →</Link><p style={{ fontSize: '.8rem', marginTop: 18 }}>L'inscription nécessite un compte et peut demander une validation par email.</p></div></div>
        </section>

        <section className="section" aria-labelledby="partenaires-2026"><div className="market-card" style={{border:'1px solid #dce9df',background:'#fffdf6'}}><div className="eyebrow">Feuille de route · Réunion partenaires du 20 novembre</div><h2 id="partenaires-2026">Une plateforme simple, des services clairement séparés</h2><p>Priorités du pilote : simplifier les parcours, tester la déclaration des lots et leurs QR codes, préparer les échanges WhatsApp, puis valider la collecte et la livraison avec les partenaires. Les abonnements et commissions restent à arbitrer ; les mécanismes d’investissement seront étudiés séparément après cadrage juridique.</p><div style={{display:'flex',gap:12,flexWrap:'wrap'}}><Link className="button button-primary" to="/offres-pilote">Voir les offres envisagées →</Link><Link className="button button-light" to="/inscription">Participer au pilote →</Link></div></div></section>
        <section className="section" id="fonctionnement" aria-labelledby="role-title">
          <div className="section-heading"><div><div className="eyebrow">Un point d'entrée pour chacun</div><h2 id="role-title">Quelle est votre priorité aujourd'hui ?</h2></div><p>Choisissez votre parcours. KopéAgri vous emmène directement vers l'action la plus utile.</p></div>
          <div className="role-grid">{roles.map((item, index) => <button type="button" aria-pressed={activeRole === index} className={`role ${activeRole === index ? 'active' : ''}`} key={item.title} onClick={() => setActiveRole(index)}><span className="role-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.description}</p><span className="role-link">Choisir ce parcours →</span></button>)}</div>
          <div style={{ marginTop: 18, textAlign: 'center' }}><Link className="button button-primary" to={role.href}>{role.action} →</Link></div>
        </section>

        <section className="section" aria-labelledby="steps-title"><div className="section-heading"><div><div className="eyebrow">Du terrain au débouché</div><h2 id="steps-title">Simple à comprendre, utile à répéter</h2></div></div><div className="workflow"><div className="step"><span className="step-number">1</span><h3>Déclarer</h3><p>Une production, un besoin ou une capacité logistique.</p></div><div className="step"><span className="step-number">2</span><h3>Rapprocher</h3><p>Les offres et les demandes compatibles sont réunies.</p></div><div className="step"><span className="step-number">3</span><h3>Organiser</h3><p>Collecte, froid, transport et stockage sont planifiés.</p></div><div className="step"><span className="step-number">4</span><h3>Vendre & suivre</h3><p>Le lot reste traçable jusqu'au débouché final.</p></div></div></section>

        <section className="section"><div className="cta"><div><h2>Parlons de vos besoins</h2><p>Producteur, pêcheur, traiteur, acheteur ou transporteur : présentez votre activité et recevez un retour sur les prochaines étapes du pilote.</p></div><div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}><Link className="button button-primary" to="/inscription">Créer mon dossier partenaire</Link><Link className="button button-light" to="/devis-approvisionnement">Demander un devis</Link></div></div></section>

        <nav className="hub-mobile-nav" aria-label="Navigation mobile"><Link to="/">Accueil</Link><a href="#catalogue-public">Produits</a><Link to="/devis-approvisionnement">Devis</Link><Link to="/inscription">Compte</Link></nav><footer className="hub-footer"><span>© KopéAgri & Pêche Caraïbes · Martinique</span><div><Link to="/legal">Mentions légales</Link><Link to="/partenariat-pilote">Partenariat pilote</Link><a href="https://delikreol.com">DELIKREOL ↗</a></div></footer>
      </div>
    </main>
  )
}
