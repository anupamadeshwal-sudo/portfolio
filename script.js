document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); toggle?.setAttribute('aria-expanded', 'false'); }));
const cfg = window.portfolioConfig || {};
const contact = document.getElementById('contact-links');
if (contact) {
 const links = [['Email',cfg.email?'mailto:'+cfg.email:''],['LinkedIn',cfg.linkedin],['GitHub',cfg.github]].filter(([_, url])=>url);
 if (links.length) {
   contact.innerHTML = '';
   for(const [label,url] of links) {
     const a = document.createElement('a'); a.className='contact-link'; a.href=url;
     a.innerHTML = `<span>${label}</span><span aria-hidden="true">↗</span>`;
     if(!url.startsWith('mailto:')) {a.target='_blank';a.rel='noopener noreferrer';}
     contact.appendChild(a);
   }
 }
}
const cvMount = document.getElementById('cv-download');
if(cvMount && cfg.cv) {
 const link = document.createElement('a'); link.href=cfg.cv; link.className='button outline cv-download';
 link.textContent='Open full CV ↗'; link.target='_blank'; link.rel='noopener noreferrer';cvMount.appendChild(link);
}

// Creative studio gallery filter (runs only on creativity.html)
const studioFilters = document.querySelectorAll('.studio-filter');
const studioWorks = document.querySelectorAll('.studio-work[data-category]');
studioFilters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  studioFilters.forEach(item => { const active = item === button; item.classList.toggle('is-active', active); item.setAttribute('aria-pressed', String(active)); });
  studioWorks.forEach(work => { work.hidden = category !== 'all' && work.dataset.category !== category; });
}));


// Art viewer: click any artwork to expand; Esc or click outside closes.
const galleryDialog = document.getElementById('art-lightbox');
if (galleryDialog) {
  const galleryImg = document.getElementById('lightbox-image');
  const galleryTitle = document.getElementById('lightbox-title');
  document.querySelectorAll('[data-lightbox-src]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      galleryImg.src = trigger.dataset.lightboxSrc;
      galleryImg.alt = trigger.dataset.lightboxTitle;
      galleryTitle.textContent = trigger.dataset.lightboxTitle;
      galleryDialog.showModal();
    });
  });
  galleryDialog.querySelector('.lightbox-close').addEventListener('click',()=>galleryDialog.close());
  galleryDialog.addEventListener('click',event=>{if (event.target === galleryDialog) galleryDialog.close();});
  galleryDialog.addEventListener('close',()=>{galleryImg.removeAttribute('src');});
}


// Expand either complete poem from the user's manuscript.
const poemDialog = document.getElementById('poem-dialog');
if (poemDialog) {
  document.querySelectorAll('.poem-open').forEach(btn => btn.addEventListener('click', () => {
    poemDialog.querySelectorAll('[data-full-poem]').forEach(section => { section.hidden = section.dataset.fullPoem !== btn.dataset.poemId; });
    poemDialog.showModal();
  }));
  poemDialog.querySelector('.poem-dialog-close').addEventListener('click', () => poemDialog.close());
  poemDialog.addEventListener('click', e => { if (e.target === poemDialog) poemDialog.close(); });
}

// Projects page: interactive evidence comparison.
const evidenceChainEl = document.getElementById('evidence-chain');
const evidenceFindingsEl = document.getElementById('evidence-findings');
const orderButtons = document.querySelectorAll('.order-button[data-order]');
if (evidenceChainEl && evidenceFindingsEl && orderButtons.length) {
  const orderData = {
    po1042: {
      chain: ['K-F08', 'K-Y27', 'K-C701', 'Origin'],
      findings: [
        { type: 'good', text: 'Complete evidence chain. Origin record on file.' },
        { type: 'good', text: 'Shipment traced from fabric roll to cotton lot.' }
      ]
    },
    po1043: {
      chain: ['K-F09', 'K-Y31', 'K-C702', 'Origin'],
      findings: [
        { type: 'good', text: 'Mill B supplied the bale record, closing the last gap.' },
        { type: 'warn', text: 'Mill A is the watchlist match, but this line was ruled out after evidence review.' }
      ]
    },
    po2002: {
      chain: ['Shipment', 'Packing sheet', 'Production', 'Review'],
      findings: [
        { type: 'warn', text: 'Shipment allocated, but supporting production evidence is still missing.' },
        { type: 'bad', text: 'Status remains pending until the missing record is submitted and reviewed.' }
      ]
    }
  };

  const renderEvidence = (key) => {
    const item = orderData[key];
    if (!item) return;
    evidenceChainEl.innerHTML = item.chain.map((node, index) => {
      const arrow = index < item.chain.length - 1 ? '<span class="evidence-arrow" aria-hidden="true">→</span>' : '';
      return `<span class="evidence-node">${node}</span>${arrow}`;
    }).join('');
    evidenceFindingsEl.innerHTML = item.findings.map(entry => {
      const mark = entry.type === 'good' ? '✓' : entry.type === 'warn' ? '!' : '×';
      return `<div class="finding-pill ${entry.type}"><span class="finding-mark" aria-hidden="true">${mark}</span><span>${entry.text}</span></div>`;
    }).join('');
  };

  orderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      orderButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      renderEvidence(button.dataset.order);
    });
  });

  renderEvidence(document.querySelector('.order-button.is-active')?.dataset.order || orderButtons[0].dataset.order);
}

// Projects page: retail analysis findings explorer.
const retailChainEl = document.getElementById('retail-chain');
const retailFindingsEl = document.getElementById('retail-findings');
const retailButtons = document.querySelectorAll('.retail-button[data-retail]');
if (retailChainEl && retailFindingsEl && retailButtons.length) {
  const retailData = {
    growth: {
      stats: [['+1.9%', 'net revenue'], ['−4.0%', 'orders'], ['+6.8%', 'avg order value'], ['37.5%', 'of revenue in Sep–Nov']],
      findings: [
        { type: 'warn', text: 'Revenue held up only because existing customers spent more per order; order volume fell.' },
        { type: 'good', text: 'Action: plan stock, temporary labour and cash around the September–November peak.' }
      ]
    },
    customers: {
      stats: [['63.9%', 'revenue from top 10%'], ['96.7%', 'revenue from repeat buyers'], ['349', 'high-value customers gone quiet']],
      findings: [
        { type: 'warn', text: 'The business depends on a small group of loyal wholesale accounts.' },
        { type: 'good', text: 'Action: run a win-back campaign for the 349 at-risk accounts (£1.07M in past revenue).' }
      ]
    },
    returns: {
      stats: [['3.6%', 'of gross sales returned'], ['7', 'invoices = 42% of returned value'], ['58%', 'write-offs with no reason']],
      findings: [
        { type: 'bad', text: 'A handful of bulk keying errors, such as 80,995 units ordered and cancelled the same morning, drive most returned value.' },
        { type: 'good', text: 'Action: add a confirmation step for very large quantities and make write-off reason codes mandatory.' }
      ]
    },
    operations: {
      stats: [['78%', 'of orders 10:00–15:59'], ['12:00', 'busiest hour'], ['30', 'Saturday orders in 2 years']],
      findings: [
        { type: 'warn', text: 'Demand is concentrated on weekday lunchtimes, Sunday trades normally and Saturday is almost empty.' },
        { type: 'good', text: 'Action: align picking and customer-service shifts to the weekday curve plus Sunday.' }
      ]
    }
  };

  const renderRetail = (key) => {
    const item = retailData[key];
    if (!item) return;
    retailChainEl.innerHTML = item.stats.map(([value, label]) =>
      `<span class="retail-stat"><strong>${value}</strong><small>${label}</small></span>`).join('');
    retailFindingsEl.innerHTML = item.findings.map(entry => {
      const mark = entry.type === 'good' ? '✓' : entry.type === 'warn' ? '!' : '×';
      return `<div class="finding-pill ${entry.type}"><span class="finding-mark" aria-hidden="true">${mark}</span><span>${entry.text}</span></div>`;
    }).join('');
  };

  retailButtons.forEach((button) => {
    button.addEventListener('click', () => {
      retailButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      renderRetail(button.dataset.retail);
    });
  });

  renderRetail(document.querySelector('.retail-button.is-active')?.dataset.retail || retailButtons[0].dataset.retail);
}


// Homepage featured-project switcher — built from real portfolio content.
const previewButtons = document.querySelectorAll('[data-project-preview]');
const previewContent = document.getElementById('work-preview-content');
if (previewContent && previewButtons.length) {
 const previews = {
  cotton: {label:'SUPPLY CHAIN · PRODUCT ANALYTICS',title:'Cotton Trace Desk',description:'A synthetic evidence-tracing prototype that reveals missing records and supports auditable compliance decisions.',href:'projects.html#cotton-trace'},
  retail: {label:'RETAIL · SQL · PYTHON',title:'UK Online Retail Analysis',description:'An analytical exploration of retail sales, customer behaviour, returns and opportunities to improve operational decisions.',href:'projects.html#retail-analysis'}
 };
 previewButtons.forEach(button=>button.addEventListener('click',()=>{
  previewButtons.forEach(other=>{other.classList.toggle('is-active',other===button);other.setAttribute('aria-pressed',String(other===button));});
  const data=previews[button.dataset.projectPreview]; if(!data)return;
  previewContent.replaceChildren();
  const label=document.createElement('span'); label.className='work-preview-label';label.textContent=data.label;
  const h=document.createElement('h3');h.textContent=data.title;
  const p=document.createElement('p');p.textContent=data.description;
  const a=document.createElement('a');a.href=data.href;a.textContent='Explore this project ↗';
  previewContent.append(label,h,p,a);
 }));
}
// Copy only after a user's click and report failure without misleading feedback.
document.querySelectorAll('[data-copy-email]').forEach(button=>button.addEventListener('click',async()=>{
 const value=button.dataset.copyEmail;
 try {
  if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(value);}
  else {const field=document.createElement('textarea');field.value=value;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();const ok=document.execCommand('copy');field.remove();if(!ok)throw new Error('Copy unavailable');}
  button.textContent='✓ Email copied';
 }catch(_){button.textContent='Could not copy — use the email link above';}
}));
// Subtle reveal that is optional and disabled for reduced-motion visitors.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const targets=document.querySelectorAll('.explore-section .tile, .home-work-preview, .closing-strap');
 targets.forEach(el=>el.classList.add('reveal-on-scroll'));
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:0.05,rootMargin:'0px 0px 80px 0px'});
 targets.forEach(el=>observer.observe(el));
}

// Responsive navigation: close on outside tap, Escape, and desktop resize.
if(toggle && nav){
 const closeMenu=(restore=false)=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');if(restore)toggle.focus();};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))closeMenu(true);});
 document.addEventListener('pointerdown',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!toggle.contains(e.target))closeMenu();});
 nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
 matchMedia('(min-width:851px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
}
document.querySelectorAll('.order-button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.order-button').forEach(x=>x.setAttribute('aria-pressed',String(x.classList.contains('is-active'))));}));
