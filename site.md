---
name: "Jeremy Pesner"
title: "Jeremy Pesner — Research, Writing & Performance"
description: "A personal site covering research, writing, speaking, voice work, spirituality, art, music, and modeling."
orcid: "0000-0002-9667-9251"
linkedin_url: "https://linkedin.com/in/jeremypesner"
linkedin_favicon: "assets/images/linkedin-favicon.png"
onair_url: "https://onair.cc/jeremy-pesner"
onair_favicon: "assets/images/onair-favicon.png"
orcid_favicon: "assets/images/orcid-favicon.png"
form_endpoint: ""
tagline: "Research, performance, and making."
intro: "I’m a researcher, writer, speaker, and performer. This site gathers my work across fields — and the people I collaborate with."
location: "[City, Country]"
currently: "[Role / project]"
portrait: "assets/images/modeling/jeremy1.jpg"
sections:
  - id: home
    title: Home
    icon: home
    order: 0
    visible: true
    description: "Summary, recent accomplishments, and a way to get in touch."
  - id: research-writing
    title: "Research & Writing"
    icon: research
    order: 1
    visible: true
    description: "Academic work from ORCID, plus non-academic writing."
  - id: public-speaking
    title: Public Speaking
    icon: speaking
    order: 2
    visible: true
    description: "Featured talks and a chronological record."
  - id: voice-acting
    title: Voice Acting
    icon: voice
    order: 3
    visible: true
    description: "Audio demos, roles, credits, and transcripts."
  - id: spirituality
    title: Spirituality
    icon: spirit
    order: 4
    visible: true
    description: "Techniques and practices I am familiar with or trained in."
  - id: art-music
    title: "Art & Music"
    icon: music
    order: 5
    visible: true
    description: "Visual work, recordings, and the spaces between them."
  - id: modeling
    title: Modeling
    icon: model
    order: 6
    visible: true
    description: "Portfolios, campaigns, and images from the studio."
css: |
  <style>
    :root{
      --paper:#f4f0e6;
      --paper-2:#ebe5d7;
      --ink:#1c1b18;
      --body:#3b3831;
      --muted:#6d675c;
      --line:#d6cdbc;
      --accent:#2f5a4b;
      --accent-soft:#d7dfcf;
      --serif:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Times New Roman",serif;
      --sans:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
      --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
      --wrap:min(1500px,92vw);
    }
    *{box-sizing:border-box}
    html{scroll-behavior:smooth}
    body{
      margin:0;
      background:var(--paper);
      color:var(--ink);
      font-family:var(--serif);
      font-size:36px;
      line-height:1.6;
      -webkit-font-smoothing:antialiased;
      text-rendering:optimizeLegibility;
    }
    img{max-width:100%;height:auto;display:block}
    a{color:inherit}
    a:hover{color:var(--accent)}
    ::selection{background:var(--accent);color:var(--paper)}
    :focus-visible{outline:3px solid var(--accent);outline-offset:3px}
    .wrap{width:min(100% - 40px,var(--wrap));margin-inline:auto}
    .eyebrow{
      margin:0 0 12px;
      font-family:var(--sans);
      font-size:22px;
      line-height:1.4;
      letter-spacing:.14em;
      text-transform:uppercase;
      color:var(--accent);
    }
    .text-link{
      color:var(--ink);
      text-decoration:none;
      border-bottom:1px solid transparent;
      font-family:var(--sans);
      font-size:22px;
      letter-spacing:.1em;
      text-transform:uppercase;
    }
    .text-link:hover{border-bottom-color:currentColor;color:var(--accent)}
    .site-header{
      position:sticky;
      top:0;
      z-index:50;
      background:rgba(244,240,230,.92);
      backdrop-filter:blur(14px);
      -webkit-backdrop-filter:blur(14px);
      border-bottom:1px solid var(--line);
    }
    .header-inner{
      width:min(100% - 40px,var(--wrap));
      margin-inline:auto;
      min-height:76px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:24px;
      padding:12px 0;
      position:relative;
    }
    .wordmark{position:absolute;left:50%;transform:translateX(-50%)}
    .nav{margin-left:auto}
    .wordmark{
      font-family:var(--serif);
      font-size:40px;
      letter-spacing:-.02em;
      text-decoration:none;
      white-space:nowrap;
      display:inline-flex;
      align-items:center;
      gap:8px;
    }
    .wordmark-img{
      display:block;
      height:40px;
      width:auto;
    }
    .menu-toggle{
      display:none;
      margin-left:auto;
      padding:9px 12px;
      border:1px solid var(--ink);
      background:transparent;
      color:var(--ink);
      font-family:var(--sans);
      font-size:20px;
      letter-spacing:.12em;
      text-transform:uppercase;
      cursor:pointer;
    }
    .nav{
      display:flex;
      align-items:center;
      gap:clamp(12px,1.8vw,24px);
      margin-left:auto;
      overflow-x:auto;
      scrollbar-width:none;
    }
    .nav::-webkit-scrollbar{display:none}
    .nav-link{
      padding:10px 0;
      font-family:var(--sans);
      font-size:1rem;
      line-height:1.4;
      letter-spacing:.1em;
      text-transform:uppercase;
      color:var(--muted);
      text-decoration:none;
      white-space:nowrap;
      position:relative;
    }
    .nav-link:hover{color:var(--ink)}
    .nav-link.is-active{color:var(--ink)}
    .nav-link.is-active::after{
      content:"";
      position:absolute;
      left:0;
      right:0;
      bottom:0;
      height:2px;
      background:var(--accent);
    }
      .home-hero{
      width:min(100% - 40px,var(--wrap));
      margin-inline:auto;
      padding:clamp(56px,8vw,104px) 0 clamp(48px,6vw,80px);
      display:grid;
      grid-template-columns:1fr;
      gap:clamp(36px,6vw,80px);
      justify-items:center;
    }
    .hero-copy{justify-self:start;width:100%;max-width:720px}
    .hero-copy .eyebrow{margin-bottom:18px}
    .hero-copy h1{
      max-width:11ch;
      margin:0 0 24px;
      font-size:clamp(3rem,7vw,6rem);
      line-height:.9;
      letter-spacing:-.045em;
      font-weight:500;
    }
    .hero-copy h1 .highlight{
      background:linear-gradient(transparent 62%,var(--accent-soft) 62%);
      padding:0 .04em;
    }
    .lede{
      max-width:54ch;
      margin:0 0 32px;
      font-size:clamp(1.1rem,1.4vw,1.3rem);
      line-height:1.5;
      color:var(--body);
    }
    .hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:36px}
    .btn{
      display:inline-flex;
      align-items:center;
      gap:10px;
      padding:13px 17px;
      border:1px solid var(--ink);
      border-radius:0;
      font-family:var(--sans);
      font-size:22px;
      line-height:1;
      letter-spacing:.1em;
      text-transform:uppercase;
      text-decoration:none;
      transition:background .2s,color .2s,border-color .2s;
    }
    .btn-primary{background:var(--ink);color:var(--paper);border-color:var(--ink)}
    .btn-primary:hover{background:var(--accent);border-color:var(--accent)}
    .btn-ghost{background:transparent;color:var(--ink)}
    .btn-ghost:hover{background:rgba(28,27,24,.06)}
    .meta{
      display:flex;
      flex-wrap:wrap;
      gap:12px 28px;
      max-width:680px;
      margin:0;
      padding-top:20px;
      border-top:1px solid var(--line);
    }
    .meta div{display:flex;gap:8px;align-items:baseline}
    .meta dt{
      font-family:var(--sans);
      font-size:20px;
      letter-spacing:.12em;
      text-transform:uppercase;
      color:var(--muted);
    }
    .meta dd{margin:0;font-size:.95rem}
    .portrait{
      margin:0;
      justify-self:center;
      width:min(100%,390px);
    }
    .portrait img{
      width:100%;
      aspect-ratio:4/5;
      object-fit:cover;
      object-position:top;
      border:1px solid #b9ae9b;
      background:var(--paper-2);
    }
    .portrait figcaption{
      margin-top:10px;
      font-family:var(--sans);
      font-size:20px;
      line-height:1.4;
      letter-spacing:.08em;
      text-transform:uppercase;
      color:var(--muted);
      text-align:right;
    }
    .section{
      width:min(100% - 40px,var(--wrap));
      margin-inline:auto;
      padding:clamp(48px,7vw,88px) 0;
    }
    .section + .section{border-top:1px solid var(--line)}
    .section-heading{
      display:flex;
      justify-content:space-between;
      align-items:baseline;
      gap:24px;
      margin-bottom:clamp(24px,4vw,44px);
    }
    .section-heading > div{
      flex:1;
      text-align:center;
    }
    .section-heading h2{
      margin:0;
      font-size:clamp(2.5rem,5vw,4.5rem);
      line-height:1;
      letter-spacing:-.035em;
      font-weight:500;
    }
    .section-heading p{
      margin:0;
      text-align:right;
      font-size:1rem;
      color:var(--muted);
    }
    .orcid-status-inline{
      margin:0;
      white-space:nowrap;
    }
      line-height:1.5;
    }
    .timeline{
      list-style:none;
      margin:0;
      padding:0 0 0 28px;
      border-left:1px solid var(--line);
    }
    .timeline-item{
      position:relative;
      display:grid;
      grid-template-columns:110px minmax(0,1fr);
      gap:24px;
      padding:0 0 32px;
    }
    .timeline-item::before{
      content:"";
      position:absolute;
      left:-6px;
      top:9px;
      width:11px;
      height:11px;
      border-radius:50%;
      background:var(--paper);
      border:2px solid var(--accent);
    }
    .timeline-year{
      padding-top:6px;
      font-family:var(--sans);
      font-size:22px;
      letter-spacing:.12em;
      text-transform:uppercase;
      color:var(--accent);
    }
    .timeline-body h3{
      margin:0 0 6px;
      font-size:clamp(1.25rem,2vw,1.65rem);
      line-height:1.15;
      font-weight:500;
    }
    .timeline-meta{
      margin:0 0 10px;
      color:var(--muted);
      font-size:.95rem;
    }
    .timeline-body p{
      max-width:70ch;
      margin:0 0 12px;
      color:var(--body);
    }
    .index-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      border-top:1px solid var(--ink);
      border-left:1px solid var(--ink);
    }
    .index-card{
      display:block;
      min-height:220px;
      padding:22px;
      border-right:1px solid var(--ink);
      border-bottom:1px solid var(--ink);
      background:rgba(235,229,215,.25);
      text-decoration:none;
      transition:background .2s;
    }
    .index-card:hover{background:rgba(47,90,75,.06)}
    .index-card-top{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:16px;
      margin-bottom:28px;
    }
    .index-num{
      font-family:var(--mono);
      font-size:22px;
      color:var(--muted);
    }
    .index-icon{
      width:52px;
      height:52px;
      display:grid;
      place-items:center;
      border:1.5px solid var(--ink);
      background:var(--paper);
      color:var(--ink);
      transition:background .2s,color .2s;
    }
    .index-icon svg{width:26px;height:26px}
    .index-card:hover .index-icon{background:var(--accent);border-color:var(--accent);color:var(--paper)}
    .index-card h2{
      margin:0 0 8px;
      font-size:clamp(1.25rem,2vw,1.6rem);
      line-height:1.1;
      letter-spacing:-.01em;
      font-weight:600;
    }
    .index-card p{
      max-width:34ch;
      margin:0;
      color:var(--muted);
      font-size:.95rem;
    }
    .index-arrow{
      display:inline-block;
      margin-top:24px;
      font-family:var(--sans);
      font-size:1.2rem;
      transition:transform .2s;
    }
    .index-card:hover .index-arrow{transform:translateX(4px)}
    .contact-section{background:var(--paper-2);border-top:1px solid var(--line)}
    .contact-inner{
      width:min(100% - 40px,var(--wrap));
      margin-inline:auto;
      padding:clamp(48px,7vw,88px) 0;
      display:grid;
      grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);
      gap:clamp(32px,6vw,80px);
      align-items:start;
    }
    .contact-copy h2{
      margin:8px 0 16px;
      font-size:clamp(2rem,4vw,3.4rem);
      line-height:1;
      letter-spacing:-.035em;
      font-weight:500;
    }
    .contact-copy p{max-width:48ch;margin:0;color:var(--body)}
    .contact-form{
      display:grid;
      gap:18px;
      max-width:620px;
    }
    .form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
    .contact-form label{
      display:grid;
      gap:8px;
      font-family:var(--sans);
      font-size:22px;
      letter-spacing:.1em;
      text-transform:uppercase;
      color:var(--muted);
    }
    .contact-form input,
    .contact-form textarea{
      width:100%;
      padding:12px 14px;
      border:1px solid var(--ink);
      border-radius:0;
      background:var(--paper);
      color:var(--ink);
      font:inherit;
      font-size:1rem;
      letter-spacing:0;
      text-transform:none;
    }
    .contact-form textarea{min-height:150px;resize:vertical}
    .consent{
      display:flex;
      gap:10px;
      align-items:flex-start;
      font-family:var(--sans);
      font-size:28px;
      letter-spacing:0;
      text-transform:none;
      color:var(--body);
      line-height:1.5;
    }
    .consent input{margin-top:4px;width:18px;height:18px}
    .contact-form .btn{justify-self:start}
    .form-status{
      min-height:1.5em;
      margin:0;
      color:var(--accent);
      font-family:var(--sans);
      font-size:.95rem;
    }
    .contact-notice{
      padding:24px;
      border:1px solid var(--ink);
      background:var(--paper);
    }
    .mailto-fallback{
      margin:18px 0 0;
      font-family:var(--sans);
      font-size:.95rem;
      color:var(--muted);
    }
    .page-hero-bg{
      position:fixed;
      left:50%;
      top:50%;
      transform:translate(-50%,-50%);
      width:600px;
      height:600px;
      opacity:.04;
      filter:grayscale(1) brightness(.35);
      pointer-events:none;
      z-index:0;
    }
    .page-hero-bg svg{width:100%;height:100%}
    .page-hero{
      position:relative;
      overflow:visible;
      z-index:1;
    }
    .page-hero > *:not(.page-hero-bg){
      position:relative;
      z-index:1;
    }
    main{
      position:relative;
      z-index:1;
    }
    .page-hero-icon{
      width:140px;
      height:140px;
      display:grid;
      place-items:center;
      border:1.5px solid var(--ink);
      background:var(--paper-2);
      color:var(--ink);
    }
    .page-hero-icon svg{width:64px;height:64px}
    .page-hero h1{
      max-width:14ch;
      margin:0 0 16px;
      font-size:clamp(2.8rem,6vw,5.2rem);
      line-height:.92;
      letter-spacing:-.04em;
      font-weight:500;
    }
    .page-hero p{max-width:60ch;margin:0;color:var(--body)}
    .page-content{
      width:min(100% - 40px,var(--wrap));
      margin-inline:auto;
      padding:0 0 clamp(56px,8vw,104px);
    }
    .page-content > *:first-child{margin-top:0}
    .orcid-block{
      margin-top:16px;
      padding-top:32px;
      border-top:1px solid var(--line);
    }
    .orcid-status{
      margin:0 0 24px;
      color:var(--muted);
      font-family:var(--sans);
      font-size:.9rem;
    }
    .orcid-list{
      list-style:none;
      margin:0;
      padding:0;
      border-top:1px solid var(--line);
    }
    .orcid-item{
      display:grid;
      grid-template-columns:180px minmax(0,1fr);
      gap:24px;
      padding:24px 0;
      border-bottom:1px solid var(--line);
    }
    .orcid-meta{
      display:flex;
      flex-direction:column;
      gap:4px;
      font-family:var(--sans);
      font-size:24px;
      letter-spacing:.1em;
      text-transform:uppercase;
      color:var(--muted);
    }
    .orcid-item h3{
      margin:0 0 8px;
      font-size:clamp(1.2rem,2vw,1.6rem);
      line-height:1.15;
      font-weight:500;
      text-align:center;
    }
    .orcid-item p{
      max-width:70ch;
      margin:0 0 10px;
      color:var(--muted);
    }
    .orcid-empty{
      padding:24px 0;
      color:var(--muted);
    }
    .writing-list{
      list-style:none;
      margin:0;
      padding:0;
      border-top:1px solid var(--line);
    }
    .writing-item{
      display:grid;
      grid-template-columns:120px minmax(0,1fr);
      gap:24px;
      padding:24px 0;
      border-bottom:1px solid var(--line);
    }
    .writing-meta{
      padding-top:4px;
      font-family:var(--mono);
      font-size:24px;
      color:var(--muted);
    }
    .writing-item h3{
      margin:0 0 6px;
      font-size:clamp(1.2rem,2vw,1.6rem);
      line-height:1.15;
      font-weight:500;
    }
    .writing-item p{
      max-width:70ch;
      margin:0 0 8px;
      color:var(--muted);
    }
    .featured-talk{
      display:grid;
      grid-template-columns:minmax(0,1.3fr) minmax(220px,.7fr);
      gap:clamp(28px,5vw,64px);
      align-items:center;
      margin:0 0 48px;
      padding:clamp(24px,4vw,48px);
      border:1.5px solid var(--ink);
      background:rgba(235,229,215,.35);
    }
    .featured-copy .eyebrow{margin-bottom:10px}
    .featured-copy h3{
      margin:0 0 12px;
      font-size:clamp(1.8rem,3.5vw,3rem);
      line-height:1;
      font-weight:500;
    }
    .featured-copy p{max-width:60ch;margin:0 0 20px;color:var(--body)}
    .featured-visual{
      display:grid;
      place-items:center;
      min-height:240px;
      border:1px solid var(--ink);
      background:var(--paper);
      color:var(--ink);
    }
    .featured-visual svg{width:96px;height:96px}
    .audio-list{
      list-style:none;
      margin:0;
      padding:0;
      border-top:1px solid var(--line);
    }
    .audio-item{
      padding:24px 0;
      border-bottom:1px solid var(--line);
    }
    .audio-head{
      display:flex;
      justify-content:space-between;
      gap:24px;
      align-items:baseline;
      margin-bottom:12px;
    }
    .audio-head h3{
      margin:0;
      font-size:clamp(1.2rem,2vw,1.6rem);
      line-height:1.15;
      font-weight:500;
    }
    .audio-head span{
      font-family:var(--mono);
      font-size:24px;
      color:var(--muted);
      white-space:nowrap;
    }
    .audio-item audio{width:100%;max-width:560px}
    .audio-meta{
      margin:8px 0 0;
      color:var(--muted);
      font-size:.95rem;
    }
    .audio-item details{
      margin-top:12px;
      color:var(--body);
      font-size:.95rem;
    }
    .audio-item summary{
      cursor:pointer;
      font-family:var(--sans);
      font-size:22px;
      letter-spacing:.1em;
      text-transform:uppercase;
      color:var(--accent);
    }
    .gallery-grid{
      display:grid;
      grid-template-columns:repeat(3,1fr);
      gap:12px;
      border-top:1px solid var(--ink);
      border-left:1px solid var(--ink);
    }
    .gallery-item{
      margin:0;
      border-right:1px solid var(--ink);
      border-bottom:1px solid var(--ink);
    }
    .gallery-link{
      display:block;
      overflow:hidden;
      background:var(--paper-2);
    }
    .gallery-link img{
      width:100%;
      height:auto;
      display:block;
      transition:transform .4s ease;
    }
    .gallery-item:hover .gallery-link img{transform:scale(1.02)}
    .gallery-item figcaption{
      padding:12px 16px;
      border-top:1px solid var(--ink);
      font-family:var(--sans);
      font-size:22px;
      letter-spacing:.08em;
      text-transform:uppercase;
      color:var(--muted);
    }
    .technique-list{
      list-style:none;
      margin:0;
      padding:0;
      border-top:1px solid var(--line);
    }
    .technique-item{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:16px 32px;
      align-items:start;
      padding:28px 0;
      border-bottom:1px solid var(--line);
    }
    .technique-item h3{
      margin:0 0 8px;
      font-size:clamp(1.3rem,2.2vw,1.9rem);
      line-height:1.1;
      font-weight:500;
    }
    .technique-item p{
      max-width:75ch;
      margin:0;
      color:var(--body);
    }
    .tag-list{
      display:flex;
      flex-wrap:wrap;
      justify-content:flex-end;
      gap:8px;
      max-width:260px;
      margin:0;
    }
    .tag-list span{
      padding:6px 9px;
      border:1px solid var(--line);
      font-family:var(--sans);
      font-size:20px;
      letter-spacing:.1em;
      text-transform:uppercase;
      color:var(--muted);
    }
    .site-footer{
      max-width:var(--wrap);
      margin-inline:auto;
      display:flex;
      flex-wrap:wrap;
      gap:16px 32px;
      align-items:center;
      justify-content:space-between;
      padding:28px 20px 48px;
      border-top:1px solid var(--line);
    }
    .footer-brand{
      font-family:var(--sans);
      font-size:24px;
      color:var(--muted);
    }
    .footer-links{
      display:flex;
      flex-wrap:wrap;
      gap:18px;
      align-items:center;
      font-family:var(--sans);
      font-size:24px;
    }
    .footer-links a{color:var(--ink);text-decoration:none;position:relative;display:inline-flex;align-items:center}
    .footer-links img{width:48px;height:48px;vertical-align:middle;position:relative;z-index:1}
    .icon-mask{position:absolute;inset:0;background:var(--accent);mask-size:contain;-webkit-mask-size:contain;mask-position:center;-webkit-mask-position:center;mask-repeat:no-repeat;-webkit-mask-repeat:no-repeat;opacity:0;transition:opacity .35s ease;pointer-events:none}
    .footer-links a:hover .icon-mask{opacity:.45}
    .footer-note{
      margin:0;
      font-family:var(--sans);
      font-size:20px;
      letter-spacing:.08em;
      text-transform:uppercase;
      color:var(--muted);
      text-align:center;
    }
    .footer-note a{color:var(--ink);text-decoration:none}
    .footer-note a:hover{color:var(--accent)}
    .not-found{
      width:min(100% - 40px,var(--wrap));
      margin-inline:auto;
      padding:clamp(80px,15vw,160px) 0;
      text-align:center;
    }
    .not-found h1{
      margin:0 0 16px;
      font-size:clamp(3rem,8vw,7rem);
      line-height:.9;
      letter-spacing:-.04em;
      font-weight:500;
    }
    .index-icon,.page-hero-icon{
      opacity:0;
      transform:translateY(10px);
      transition:opacity .7s ease,transform .7s ease;
    }
    .is-in{opacity:1;transform:none}
    .lightbox{
      position:fixed;
      inset:0;
      z-index:100;
      display:grid;
      place-items:center;
      padding:24px;
      background:rgba(28,27,24,0);
      opacity:0;
      visibility:hidden;
      transition:opacity .4s ease,visibility .4s ease,background .4s ease;
    }
    .lightbox.is-open{
      opacity:1;
      visibility:visible;
      background:rgba(28,27,24,.92);
    }
    .lightbox figure{
      max-width:min(1100px,92vw);
      margin:0;
      padding:16px;
      background:var(--paper);
      opacity:0;
      transform:scale(.94);
      transition:opacity .45s ease,transform .45s ease;
    }
    .lightbox.is-open figure{opacity:1;transform:none}
    .lightbox img{
      display:block;
      max-width:100%;
      max-height:75vh;
      object-fit:contain;
    }
    .lightbox figcaption{
      padding-top:12px;
      font-family:var(--sans);
      font-size:24px;
      letter-spacing:.08em;
      text-transform:uppercase;
      color:var(--muted);
    }
    .lightbox-close{
      position:absolute;
      top:20px;
      right:24px;
      padding:0;
      border:0;
      background:transparent;
      color:var(--paper);
      font-size:2rem;
      line-height:1;
      cursor:pointer;
    }
    @media (max-width:900px){
      .home-hero{grid-template-columns:1fr;gap:44px}
      .portrait{justify-self:center;width:min(100%,360px)}
      .page-hero{grid-template-columns:1fr;gap:20px}
      .page-hero-icon{width:100px;height:100px}
      .section-heading{grid-template-columns:1fr;align-items:start}
      .section-note{justify-self:start}
      .orcid-item{grid-template-columns:1fr;gap:8px}
      .writing-item{grid-template-columns:1fr;gap:8px}
      .featured-talk{grid-template-columns:1fr}
      .contact-inner{grid-template-columns:1fr}
      .technique-item{grid-template-columns:1fr}
      .tag-list{justify-content:flex-start}
      .gallery-grid{grid-template-columns:1fr}
    }
    @media (max-width:680px){
      .header-inner{padding:12px 16px}
      .menu-toggle{display:inline-flex}
      .nav{
        position:absolute;
        top:100%;
        left:0;
        right:0;
        display:none;
        flex-direction:column;
        align-items:flex-start;
        gap:0;
        margin:0;
        padding:16px 20px 20px;
        overflow:visible;
        background:var(--paper);
        border-bottom:1px solid var(--line);
      }
      .nav.is-open{display:flex}
      .nav-link{width:100%;padding:12px 0}
      .hero-copy h1{font-size:clamp(2.7rem,14vw,4.5rem)}
      .form-row{grid-template-columns:1fr}
      .index-grid{grid-template-columns:1fr}
      .timeline-item{grid-template-columns:1fr;gap:8px;padding-left:20px}
      .timeline-year{padding-top:0}
      .orcid-item,.writing-item{grid-template-columns:1fr}
      .site-footer{align-items:flex-start}
    }
    @media (prefers-reduced-motion:reduce){
      html{scroll-behavior:auto}
      *,*::before,*::after{transition-duration:.01ms !important;animation-duration:.01ms !important}
      .index-icon,.page-hero-icon{opacity:1;transform:none}
    }
  </style>
---

<!-- id: home -->
## Home

::: timeline
- year: 2026
  role: "[Role placeholder]"
  org: "[Organization placeholder]"
  description: |
    Replace this placeholder with a short description of the role, project, or accomplishment. Two or three sentences is enough to give the reader the context and outcome.
  link: ""
- year: 2025
  role: "[Role placeholder]"
  org: "[Organization placeholder]"
  description: |
    Add another accomplishment here. Keep the list selective; the timeline should show the work you want readers to notice first.
  link: ""
:::

<!-- id: research-writing -->
## Research & Writing

::: orcid
id: "0000-0002-9667-9251"
max: 12
:::

### Non-academic writing

::: writing
- title: "[Writing title placeholder]"
  url: "https://example.com/"
  year: 2026
  description: "Replace this with the title, year, and a one- or two-sentence description of the piece. Add as many entries as needed; the list is sorted newest first."
- title: "[Writing title placeholder]"
  url: "https://example.com/"
  year: 2025
  description: "Another non-academic writing example."
:::

<!-- id: public-speaking -->
## Public Speaking

::: featured
title: "[Featured talk placeholder]"
event: "[Event or organization]"
date: "2026"
url: "https://example.com/"
description: |
  Replace this with a short description of the featured talk. Include the audience, the central question, and why it matters.
:::

### Talk timeline

::: timeline
- year: 2026
  title: "[Talk title placeholder]"
  event: "[Event or organization]"
  location: "[City, Country]"
  url: "https://example.com/"
  description: "Optional note about the talk."
- year: 2025
  title: "[Talk title placeholder]"
  event: "[Event or organization]"
  location: "[City, Country]"
  url: "https://example.com/"
  description: "Another talk."
:::

<!-- id: voice-acting -->
## Voice Acting

Building on my experience as a stage actor in high school and college, I have recorded voice acting demos that demonstrate my suitability for a 

::: audio
- title: "[Demo title placeholder]"
  src: "assets/audio/placeholder.wav"
  role: "[Role / project]"
  credits: "[Voice actor / engineer placeholder]"
  transcript: |
    This is a placeholder transcript. Replace it with a short description of the demo, the character, and the context.
:::

<!-- id: spirituality -->
## Spirituality

Intro prose placeholder. Replace this with a short introduction to the practices and techniques you are familiar with or trained in.

::: techniques
- name: "[Technique placeholder]"
  description: |
    Write a few sentences explaining what the technique is, how it is practiced, and what it is useful for. Keep it factual and personal.
  tags:
    - "[Tag]"
    - "[Tag]"
- name: "[Technique placeholder]"
  description: |
    Another technique description.
  tags:
    - "[Tag]"
:::

<!-- id: art-music -->
## Art & Music

Intro prose placeholder. Replace this with a short introduction to your visual work, music, or the intersections between them.

::: gallery
- src: "assets/images/art-1.svg"
  alt: "Abstract artwork placeholder one"
  caption: "Artwork 01"
  full: "assets/images/art-1.svg"
- src: "assets/images/art-2.svg"
  alt: "Abstract artwork placeholder two"
  caption: "Artwork 02"
  full: "assets/images/art-2.svg"
- src: "assets/images/art-3.svg"
  alt: "Abstract artwork placeholder three"
  caption: "Artwork 03"
  full: "assets/images/art-3.svg"
:::

::: audio
- title: "[Track title placeholder]"
  src: "assets/audio/placeholder.wav"
  credits: "[Artist / engineer placeholder]"
  transcript: ""
:::

<!-- id: modeling -->
## Modeling

I have recently started to explore modeling, and have 

::: gallery
- src: "assets/images/modeling/jeremy1-thumb.jpg"
  alt: "Modeling photo one"
  full: "assets/images/modeling/jeremy1.jpg"
- src: "assets/images/modeling/jeremy2-thumb.jpg"
  alt: "Modeling photo two"
  full: "assets/images/modeling/jeremy2.jpg"
- src: "assets/images/modeling/jeremy3-thumb.jpg"
  alt: "Modeling photo three"
  full: "assets/images/modeling/jeremy3.jpg"
- src: "assets/images/modeling/jeremy4-thumb.jpg"
  alt: "Modeling photo four"
  full: "assets/images/modeling/jeremy4.jpg"
- src: "assets/images/modeling/jeremy5-thumb.jpg"
  alt: "Modeling photo five"
  full: "assets/images/modeling/jeremy5.jpg"
- src: "assets/images/modeling/jeremy6-thumb.jpg"
  alt: "Modeling photo six"
  full: "assets/images/modeling/jeremy6.jpg"
:::
