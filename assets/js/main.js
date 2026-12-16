if('scrollRestoration' in history)history.scrollRestoration='manual';
const EMAIL='erick.dahlke@hotmail.com', CV='assets/docs/Erick-Dahlke-Resume.pdf';
const FORM_ENDPOINT=''; /* set to the form service address to turn the form on */
const CAL='https://calendar.app.google/baqktS463ukBgCdV8';
const N=(slug,n)=>Array.from({length:n},(_,i)=>`assets/img/projects/${slug}/${String(i+1).padStart(2,'0')}.webp`);
const B='Brand & Visual Identity', S='Social Media', A='Ads & Banners';
const SHORT={[B]:'Brand',[S]:'Social',[A]:'Ads'};
const CATS={
 [B]:'Brand strategy, identity systems and brandbooks for companies that need one clear look across every touchpoint.',
 [S]:'Carousels, feeds and stories built as one system, so every post looks like the same brand.',
 [A]:'Ad creatives and banners for paid traffic, websites and checkout pages.'
};
const PROJECTS=[
 {id:'hedra',title:'Hedra',type:[B],label:'Agribusiness',cover:'assets/img/projects/hedra/cover.webp',
  line:'A brand identity for an agronomy company built on one idea: less promise, more criteria.',
  tags:['Visual identity','Labels and packaging','Brand system'],cols:1,
  context:'Hedra is an agronomy company in Brazil. It works beside the producer, turning crop diagnosis into clearer decisions through the harvest.',
  problem:['Agribusiness brands compete with big promises. Hedra wanted to compete with diagnosis and technical criteria.','The brand had to look technical and serious, and still feel close to the producer in the field.'],
  did:['I built the identity around one idea: "Less promise. More criteria."','I designed the wordmark, the symbol and a palette of yellow, navy and sage. Then I applied them to labels, packaging, stationery, outdoor media, social posts, a website and team items.'],
  impact:['Hedra now has one identity system that runs from the product label to the field.','The same message is in every piece, so the brand explains how Hedra works before a producer talks to an agronomist.'],
  sets:[{imgs:['assets/img/projects/hedra/gallery/logo.webp','assets/img/projects/hedra/gallery/01.webp','assets/img/projects/hedra/gallery/02.webp','assets/img/projects/hedra/gallery/03.webp','assets/img/projects/hedra/gallery/04.webp','assets/img/projects/hedra/gallery/05.webp','assets/img/projects/hedra/gallery/06.webp','assets/img/projects/hedra/gallery/07.webp','assets/img/projects/hedra/gallery/08.webp','assets/img/projects/hedra/gallery/labels.webp','assets/img/projects/hedra/gallery/jerrycans.webp','assets/img/projects/hedra/gallery/09.webp','assets/img/projects/hedra/gallery/10.webp','assets/img/projects/hedra/gallery/11.webp','assets/img/projects/hedra/gallery/12.webp','assets/img/projects/hedra/gallery/13.webp','assets/img/projects/hedra/gallery/14.webp','assets/img/projects/hedra/gallery/15.webp'],cols:1}]},
 {id:'matryx',title:'Matryx',type:[B],label:'Industrial',cover:'assets/img/projects/matryx/cover.webp',fcover:'assets/img/projects/matryx/cover-tall.webp',
  line:'A complete brand identity for an effluent treatment company with 20+ years in the market.',
  tags:['Visual identity','Brand guidelines','Logo system'],cols:1,
  context:'Matryx supplies products and services for industrial and sanitary effluent treatment. Based in Portão, Rio Grande do Sul, founded in 2003.',
  problem:['Matryx has worked with industrial and sanitary effluent treatment since 2003, but its brand had no single visual and structural logic.','The company sells technical products and services, so it needed a brand that shows trust and care before the first conversation.'],
  did:['I built the brand from its foundation: purpose, mission, values and personality, then the symbol, wordmark, color palette and typography. The symbol uses circles and ripples to show quality in services and brand, and the movement of water and of the market.','I then applied it to business cards, folders, signage, vehicles, packaging, events and social media templates.'],
  impact:['Matryx now has one documented brand system: purpose, mission, values and personality, with a symbol, wordmark, palette and typography built to work together in print, on vehicles, on signage and online.','The project was featured on Behance, in the Branding and Stock galleries.'],
  seals:[{k:'Gr',c:'tan',t:'Branding',d:'08/19/2025'},{k:'St',c:'ink',t:'Stock',d:'01/29/2025'}],
  sets:[{name:'Brand identity',imgs:N('matryx/gallery',27),pair:[4]}]},
 {id:'gisele',title:'Gisele',type:[B],label:'Health',cover:'assets/img/projects/gisele/gallery/01.webp',
  line:'Positioning and brand identity that turned a physiotherapist\'s services into a personal brand.',
  tags:['Positioning','Visual identity','Brandbook'],cols:1,
  context:'Gisele is a physiotherapist building a personal brand around health and movement.',
  problem:['Gisele is a physiotherapist who wanted to turn her work into a personal brand around health and movement. Her business was seen as a list of services, with no clear point of view.','She needed to decide what the brand says before deciding how it looks.'],
  did:['I started with a diagnosis and the positioning, then led the creative direction. From it I built the visual identity, with a wordmark and a warm terracotta palette with a bright accent, and a brandbook.','I then applied the brand to packaging, printed pieces, outdoor and bus shelter ads, apparel, accessories and a website, around one idea: you do not need a miracle, you need a decision.'],
  impact:['Gisele now sees and presents her business as a brand, not only as a service.','She has a documented identity and a brandbook that cover her message, her positioning and her visual system, from packaging and printed pieces to outdoor and digital.'],
  sets:[{name:'Identity system',imgs:N('gisele/gallery',19)}]},
 {id:'vora',title:'Vora',type:[B],label:'Agribusiness',cover:'assets/img/projects/vora/cover.webp',fcover:'assets/img/projects/vora/cover-tall.webp',
  line:'Brand identity and 35 product labels for a biological inputs company that grew from about US$ 8.7M to US$ 13M in the rebrand year.',
  tags:['Visual identity','Brand report','Labels','Stationery'],cols:1,
  context:'Vora is a Brazilian company that develops biological inputs for agriculture, in a market where most brands look alike.',
  problem:['Vora sells science to farmers, in a market that is growing fast and where many brands look alike. Its customers go from small to large producers, so the brand had to feel technical and trustworthy, and still easy to approach.','It also needed one identity that works on a brand report, an annual report and a whole line of product labels.'],
  did:['I started with the brand report: the market premises, the three producer profiles, and the purpose, mission, values and personality of the brand.','From there I built the visual identity, the color and type system, the stationery, the annual report layout and a system of 35 product labels that follow one logic.'],
  impact:['Annual revenue went from about US$ 8.7M to US$ 13M in the year of the rebrand (an increase of about US$ 4.4M, converted from R$ 50M and R$ 75M at the December 2026 exchange rate). The brand supported this growth. It was not the only cause.','The 35 labels, the annual report and the stationery now follow one system, so the whole line reads as one company, on the shelf and in every document.'],
  sets:[{name:'Identity system',imgs:N('vora/gallery',25)}]},
{id:'claudia-moreira',title:'Cláudia Moreira',type:[B],label:'Education',cover:'assets/img/projects/claudia-moreira/cover.webp',fcover:'assets/img/projects/claudia-moreira/cover-tall.webp',
  line:'Brand strategy and visual identity for an English conversation mentor.',
  tags:['Visual identity','Brand strategy','Packaging','Social media'],cols:1,
  context:'Cláudia Moreira is an English conversation mentor in Brazil. She gives personalized classes to professionals and to people who want to use English abroad.',
  problem:['Cláudia sells personalized conversation classes in a crowded market of English platforms and courses. She needed a brand that people recognize and trust.','Her strategy said the brand must never suggest that English is hard or that mistakes are not allowed.'],
  did:['The work started with the diagnosis, the research and the brand strategy. The strategy covers the market, two audiences, personas, positioning, purpose and five personality traits: adventurous, idealist, experienced, transformative and human.','From that strategy I built the visual identity: the logo, a palette of purple, deep green and mint, and the line "Talk About Everything". Then I applied it to packaging, print, social posts, stories, a landing page, a LinkedIn banner and outdoor media.'],
  impact:['One identity now runs from the first social post to the printed kit and the street poster.','Every piece says the same thing: speaking English is possible, and mistakes are part of learning.'],
  sets:[{imgs:['assets/img/projects/claudia-moreira/gallery/01.webp','assets/img/projects/claudia-moreira/gallery/02.webp','assets/img/projects/claudia-moreira/gallery/03.webp','assets/img/projects/claudia-moreira/gallery/04.webp','assets/img/projects/claudia-moreira/gallery/05.webp','assets/img/projects/claudia-moreira/gallery/06.webp','assets/img/projects/claudia-moreira/gallery/07.webp','assets/img/projects/claudia-moreira/gallery/08.webp','assets/img/projects/claudia-moreira/gallery/09.webp','assets/img/projects/claudia-moreira/gallery/10.webp','assets/img/projects/claudia-moreira/gallery/11.webp','assets/img/projects/claudia-moreira/gallery/12.webp','assets/img/projects/claudia-moreira/gallery/13.webp','assets/img/projects/claudia-moreira/gallery/14.webp'],cols:1}]},
 {id:'toda-joana',title:'Toda Joana',type:[S],label:'DTC',cover:'assets/img/projects/toda-joana/cover.webp',fcover:'assets/img/projects/toda-joana/cover-tall.webp',
  line:'One visual identity across social cards, stories and product campaigns for a DTC intimate care brand.',
  tags:['DTC','Social cards','Stories','Templates'],cols:3,
  context:'Toda Joana is a Brazilian direct-to-consumer brand of intimate care products.',
  problem:['The brand worked with several agencies and kept losing its visual identity from one post to the next.'],
  did:['Visual direction. I took the identity created by another studio and turned it into templates for social media cards, stories and product campaigns.'],
  impact:['Engagement improved and the first products of the line performed well, which allowed the brand to launch a new product.'],
  sets:[{name:'Social cards, 15 shown',imgs:['assets/img/projects/toda-joana/posts/00.webp',...N('toda-joana/posts',14)],gal:3},{name:'Stories, 1080 x 1920',imgs:N('toda-joana/stories',2),narrow:true,cols:4}]},
 {id:'felipe-cintra',title:'Felipe Cintra',type:[S,A],label:'Coaching',
  covers:{[S]:'assets/img/projects/felipe-cintra/cover.webp',[A]:'assets/img/projects/felipe-cintra/cover.webp'},fcover:'assets/img/projects/felipe-cintra/cover-tall.webp',
  lines:{[S]:'Carousels and stories for a business coach whose profile grew from 30K to 270K+ followers in one year.',[A]:'Checkout banners for two offers: DSN and Imersão Mais Renda.'},
  tags:['Carousels','Stories','Checkout banners','Personal brand'],cols:3,
  context:'Felipe Cintra is a Brazilian business coach who leads 6 to 8 companies and runs a business management company.',
  problem:['A coach who talks to very large business owners had to look as big as they are, on social media and at checkout.'],
  did:['As the graphic designer inside his marketing team, I designed carousels and stories for his social media, and checkout banners for two offers: DSN and Imersão Mais Renda.'],
  impact:['The profile grew from 30K to 270K+ followers in one year. The whole team worked on this growth, and my carousels were part of it.'],
  sets:[{group:'Social media',name:'Carousel 1, 6 slides',imgs:N('felipe-cintra/carousel-1',6),gal:3},{name:'Carousel 2, 6 slides',imgs:N('felipe-cintra/carousel-2',6),gal:3},{name:'Stories, 1080 x 1920',imgs:N('felipe-cintra/stories',2),cols:4,narrow:true},
        {group:'Ads and banners',name:'DSN offer',imgs:N('felipe-cintra/ads/dsn-offer',3),row:true},{name:'Imersão Mais Renda offer',imgs:N('felipe-cintra/ads/imersao-mais-renda-offer',3),row:true}]},
 {id:'daniella-freitas',title:'Daniella Freitas',type:[S,A],label:'Consulting',
  covers:{[S]:'assets/img/projects/daniella-freitas/cover.webp',[A]:'assets/img/projects/daniella-freitas/cover.webp'},fcover:'assets/img/projects/daniella-freitas/cover-tall.webp',
  lines:{[S]:'Newsletters and videos turned into carousels for a consultant who grew from 30K to 97K+ followers in 8 months.',[A]:'Ad banners and masterclass checkout banners in desktop, mobile and side formats.'},
  tags:['Carousels','Social design','Ads design','Banners'],cols:3,
  context:'Daniella Freitas is a Brazilian consultant in female positioning and relationships on social media.',
  problem:['Her videos already performed well, but her other formats lacked visual quality.'],
  did:['I wrote and executed the visual briefs. I turned her newsletters and videos into carousels, ads, site banners and posts. This work was done before AI tools were part of my process.'],
  impact:['Her profile grew from 30K to 97K+ followers in 8 months. Strong visuals supported her video content in that growth.'],
  sets:[{group:'Social media',name:'Carousel 1, 10 slides',imgs:N('daniella-freitas/carousel-1-beleza',10),gal:3},{name:'Carousel 2, 8 slides',imgs:N('daniella-freitas/carousel-2-mensagem',8),gal:3},{name:'Carousel 3, 10 slides',imgs:N('daniella-freitas/carousel-3-interessante',10),gal:3},
        {group:'Ads and banners',name:'Mulher Interessante, ad banners',imgs:N('daniella-freitas/ads/mulher-interessante',5),row:true,h:'ad'},{name:'Masterclass, checkout banners',imgs:['assets/img/projects/daniella-freitas/ads/masterclass/01.webp','assets/img/projects/daniella-freitas/ads/masterclass/02.webp','assets/img/projects/daniella-freitas/ads/masterclass/03.webp'],row:true,h:'ad'}]},
 {id:'peregrinobrand',title:'PeregrinoBrand',type:[S,A],label:'Hospitality',
  covers:{[S]:'assets/img/projects/peregrino-brand/cover.webp',[A]:'assets/img/projects/peregrino-brand/cover.webp'},fcover:'assets/img/projects/peregrino-brand/cover-tall.webp',
  lines:{[S]:'Educational carousels for a marketing agency that helps hotels build a brand.',[A]:'Meta ads in story format for hotels, with the agency\'s editorial look.'},
  tags:['Carousels','Meta Ads','Hospitality','Editorial'],cols:3,
  context:'PeregrinoBrand is a Brazilian marketing agency focused on hotels and lodging.',
  problem:['Hotels sell rooms and look like every other hotel. The agency needed content that explains why brand matters, and a look that proves it.'],
  did:['Eight educational carousels and nine Meta ad creatives, all with one editorial system: serif headlines, strong photography and a clear color story.'],
  impact:['In one semester the agency gained 800+ followers and 15 organic clients, and monthly revenue went from about US$ 2.6K to US$ 6.1K+. My design work was part of that team effort.'],
  sets:[...Array.from({length:8},(_,i)=>({group:i===0?'Social media':undefined,name:`Carousel ${i+1}`,imgs:N(`peregrino-brand/carousel-${i+1}`,[6,7,8,8,10,10,10,10][i]),gal:3})),
        {group:'Ads and banners',name:'Meta ads, story format',imgs:N('peregrino-brand/ads/meta-story',5),gal:4}]}
];
const STRIPF=[["vora","assets/img/home-strip/vora-1.webp",1.779],["daniella-freitas","assets/img/home-strip/daniella-freitas-1.webp",0.8],["matryx","assets/img/home-strip/matryx-1.webp",1.779],["felipe-cintra","assets/img/home-strip/felipe-cintra-1.webp",0.8],["hedra","assets/img/home-strip/hedra-1.webp",1.25],["peregrinobrand","assets/img/home-strip/peregrinobrand-1.webp",0.8],["gisele","assets/img/home-strip/gisele-1.webp",1.779],["toda-joana","assets/img/home-strip/toda-joana-1.webp",0.8],["claudia-moreira","assets/img/home-strip/claudia-moreira-1.webp",1.778],["daniella-freitas","assets/img/home-strip/daniella-freitas-2.webp",0.8],["vora","assets/img/home-strip/vora-2.webp",1.779],["felipe-cintra","assets/img/home-strip/felipe-cintra-2.webp",0.562],["matryx","assets/img/home-strip/matryx-2.webp",1.779],["peregrinobrand","assets/img/home-strip/peregrinobrand-2.webp",0.8],["hedra","assets/img/home-strip/hedra-2.webp",1.668],["toda-joana","assets/img/home-strip/toda-joana-2.webp",0.8],["gisele","assets/img/home-strip/gisele-2.webp",1.779],["daniella-freitas","assets/img/home-strip/daniella-freitas-3.webp",0.8],["claudia-moreira","assets/img/home-strip/claudia-moreira-2.webp",1.778],["felipe-cintra","assets/img/home-strip/felipe-cintra-3.webp",0.8],["vora","assets/img/home-strip/vora-3.webp",1.779],["peregrinobrand","assets/img/home-strip/peregrinobrand-3.webp",0.8],["matryx","assets/img/home-strip/matryx-3.webp",1.779],["toda-joana","assets/img/home-strip/toda-joana-3.webp",0.8],["hedra","assets/img/home-strip/hedra-3.webp",1.541],["peregrinobrand","assets/img/home-strip/peregrinobrand-4.webp",0.8],["gisele","assets/img/home-strip/gisele-3.webp",1.529],["toda-joana","assets/img/home-strip/toda-joana-4.webp",0.562],["claudia-moreira","assets/img/home-strip/claudia-moreira-3.webp",1.717],["peregrinobrand","assets/img/home-strip/peregrinobrand-5.webp",0.8],["vora","assets/img/home-strip/vora-4.webp",1.779],["toda-joana","assets/img/home-strip/toda-joana-5.webp",0.8],["matryx","assets/img/home-strip/matryx-4.webp",1.779],["peregrinobrand","assets/img/home-strip/peregrinobrand-6.webp",0.8],["hedra","assets/img/home-strip/hedra-4.webp",1.7],["toda-joana","assets/img/home-strip/toda-joana-6.webp",0.8],["gisele","assets/img/home-strip/gisele-4.webp",1.779],["claudia-moreira","assets/img/home-strip/claudia-moreira-4.webp",1.637],["vora","assets/img/home-strip/vora-5.webp",1.779],["matryx","assets/img/home-strip/matryx-5.webp",1.779],["hedra","assets/img/home-strip/hedra-5.webp",1.694],["gisele","assets/img/home-strip/gisele-5.webp",1.5],["claudia-moreira","assets/img/home-strip/claudia-moreira-5.webp",1.52],["vora","assets/img/home-strip/vora-6.webp",1.779],["matryx","assets/img/home-strip/matryx-6.webp",1.779],["gisele","assets/img/home-strip/gisele-6.webp",1.779],["claudia-moreira","assets/img/home-strip/claudia-moreira-6.webp",1.778],["matryx","assets/img/home-strip/matryx-7.webp",1.779]];
const $=s=>document.querySelector(s);
const view=$('#view');
let cat=B;
const WK={'work-brand':B,'work-social':S,'work-ads':A};
const ANCHORS=['featured','work','about','contact',...Object.keys(WK)];

const PCOL={hedra:'#F5A623',matryx:'#2D6BF0',gisele:'#8A4A32',vora:'#3F8A3A',"claudia-moreira":'#A97BFF',"toda-joana":'#7A1F45',"felipe-cintra":'#9A7B55',"daniella-freitas":'#C0703F',peregrinobrand:'#E8683A'};
function cards(){
  return PROJECTS.filter(p=>p.type.includes(cat)).map(p=>{
    const cv=(p.covers&&p.covers[cat])||p.cover, ln=(p.lines&&p.lines[cat])||p.line, fit=(p.fits&&p.fits[cat])||p.fit;
    return `<a class="card" href="#p-${p.id}">
    <div class="cover"><img ${fit?'style="object-fit:contain"':''} src="${cv}" alt="${p.title}" loading="lazy"></div>
    <div class="row"><h3>${p.title}</h3><span class="label">${p.label}</span></div>
    <p>${ln}</p><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></a>`}).join('');
}
function setCat(c){
  cat=c;
  const wk=Object.keys(WK).find(k=>WK[k]===c);
  if(wk&&location.hash.startsWith('#work')&&location.hash!=='#'+wk)history.replaceState(null,'','#'+wk);
  markNav();
  view.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.f===cat));
  $('#grid').innerHTML=cards();$('#grid').scrollLeft=0;$('#grid').setAttribute('style',gv(PROJECTS.filter(p=>p.type.includes(cat)).length)); $('#catintro').textContent=CATS[cat];if(window.__nav)window.__nav();
}
const LOGOS=[['vora','Vora',28],['matryx','Matryx',42],['hedra','Hedra',32],['gisele','Gisele',33],['kzn','KZN',36],['tunni','Tunni',41],['divergente','Divergente',32]];
function home(){
  view.innerHTML=`
  <section class="hero">
    <h1 class="giant">Senior Graphic Designer closing the gap between a company and its growth.</h1>
    <div class="side">
      <p>I'm Erick, a senior graphic designer in Brazil. I work with companies whose design has not kept up with their growth. I join marketing teams and agencies to build brand identity, social media and ads, from the first diagnosis to the final files, so what customers see matches what the company has become. Remote, full-time or part-time, with working hours that overlap with the US and Europe.</p>
      <div class="kw"><span>Brand identity</span><span>Visual systems</span><span>Packaging and labels</span><span>Key visuals</span><span>Social media</span><span>Carousels</span><span>Meta Ads</span><span>Ad variations</span><span>Banners</span><span>Email design</span><span>Landing pages</span><span>DTC</span></div>
      <div class="ctas"><a class="pill solid" href="${CAL}" target="_blank" rel="noopener">Book a 20-min call</a><a class="pill" href="#contact">Contact me</a><a class="pill" href="${CV}" target="_blank" rel="noopener">Resume (PDF)</a></div>
    </div>
  </section>
  <section id="featured">
    <div class="s2" id="s2"><div class="s2-v"><div class="s2-t" id="s2t">${[0,1].map(n=>`<div class="s2-row"${n?' aria-hidden="true"':''}>${STRIPF.map(([id,f,r])=>{const p=PROJECTS.find(x=>x.id===id);return `<div class="s2-i" style="--r:${r}"><img src="${f}" alt="${n?'':p.title}" decoding="async" draggable="false"></div>`}).join('')}</div>`).join('')}</div></div></div>
  </section>
  <section class="proof" aria-label="Numbers">
    <div><b>7+</b><span>years in design, 5+ of them in branding</span></div>
    <div><b>60+</b><span>brands served across identity, social media and ads</span></div>
    <div><b>4+</b><span>countries with client projects</span></div>
    <div><b>+$4.4M</b><span>more annual revenue in the year of the Vora rebrand, which the new brand supported (converted from R$)</span></div>
    <div><b>300K+</b><span>followers gained across three client profiles where my content was part of the work</span></div>
  </section>
  <section class="logos" aria-label="Brands">
    <span class="label">Brands I've worked with</span>
    <div class="mq"><div class="mq-t">${[0,1].map(n=>`<ul${n?' aria-hidden="true"':''}>${[0,1].map(()=>LOGOS.map(([f,t,h])=>`<li><img src="assets/img/logos/${f}${f.includes('.')?'':'.svg'}" alt="${n?'':t}" style="height:${h}px" draggable="false"></li>`).join('')).join('')}</ul>`).join('')}</div></div>
  </section>
  <section class="say" id="say">
    <div class="say-pin">
      <span class="label">My pace</span>
      <div class="say-t">
        <p class="say-a">Every company that grows reaches a point where design becomes a problem. Deadlines slip. Replies take too long. Work comes back off brand. The project is too big, and nobody owns all of it. Meanwhile, the business waits to launch, post and sell.</p>
        <p class="say-b">Design should not slow anyone down. It should move at the pace of the company and help it grow: design that sells, follows a strategy and solves the business problem, on the timeline the business needs.</p>
      </div>
    </div>
  </section>
  <section id="work">
    <div class="sechead rule"><div class="shl"><h2>All work</h2><div class="filters" role="group" aria-label="Type of work">${Object.keys(CATS).map(f=>`<button type="button" aria-pressed="${f===cat}" data-f="${f}"><span class="l">${f}</span><span class="sh">${SHORT[f]}</span><span class="n">${PROJECTS.filter(p=>p.type.includes(f)).length}</span></button>`).join('')}</div></div><span class="small">Browse by discipline: brand identity, social media, and ads and banners. Every project opens with the client's problem, what I did and the result, followed by the full gallery. Some clients appear in more than one discipline, because I worked on more than one part of their brand.</span></div>
    <p class="catintro" id="catintro">${CATS[cat]}</p>
    <div class="grid" id="grid" style="${gv(PROJECTS.filter(p=>p.type.includes(cat)).length)}">${cards()}</div>
    <div class="arrows gridnav"><button class="arrow" id="gp2" type="button" aria-label="Previous projects"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><button class="arrow" id="gn2" type="button" aria-label="Next projects"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>
  </section>
  <section id="where">
    <div class="sechead"><h2>Industries I've worked in</h2></div>
    <div class="inds"><span>Agribusiness</span><span>Industrial</span><span>Healthcare</span><span>Hospitality</span><span>Retail</span><span>Education</span><span>Technology</span><span>Sports betting</span><span>DTC</span></div>
  </section>
  <section class="about" id="about">
    <div><span class="label">About</span></div>
    <div>
      <h2 class="big">Brand strategy and design, in one person.</h2>
      <p class="body">I'm a Senior Graphic Designer and brand strategist in Curitiba, Brazil. For 7 years I've built brands, campaigns and social content for 60+ companies in 4+ countries, from agribusiness and industrial to healthcare, hospitality and DTC.</p>
      <p class="body" style="margin-top:14px">I work from the first diagnosis to the final files, with marketing, product and leadership teams. One idea connects my work: closing the gap between what a company is and how it looks. I can start from a brief, ask the right questions and suggest ideas along the way.</p>
      <div class="cards">
        <div class="box"><dl><div><dt>Position</dt><dd>Senior Graphic Designer</dd></div><div><dt>Experience</dt><dd>7+ years</dd></div><div><dt>Focus</dt><dd>Brand identity, social media, ads</dd></div><div><dt>Clients in</dt><dd>4+ countries</dd></div></dl></div>
        <div class="photo has"><img src="assets/img/profile/erick.webp" alt="Erick Dahlke" loading="lazy"></div>
        <div class="box"><dl><div style="grid-column:1/-1"><dt>Languages</dt><dd>Portuguese native, English B1</dd></div><div style="grid-column:1/-1"><dt>Location</dt><dd>Curitiba, Brazil · GMT-3</dd></div></dl></div>
      </div>
      <div class="steps" style="margin-top:44px">
        <div><h3>7+ years</h3><p>Graphic design and branding for 60+ brands in agribusiness, industrial, healthcare, hospitality, DTC and more.</p></div>
        <div><h3>Start to finish</h3><p>Brand strategy, identity, social media and ads, from the first question to the last file.</p></div>
        <div><h3>Across time zones</h3><p>Based in Curitiba (GMT-3). Up to 4 hours of overlap with US and Europe. Clear written English, B1.</p></div>
        <div><h3>AI-assisted workflow</h3><p>AI tools speed up production and variations. The thinking and the decisions stay with me.</p></div>
      </div>
      <span class="label" style="display:block;margin:36px 0 12px">Skills</span>
      <div class="kw"><span>Brand identity</span><span>Brand strategy</span><span>Visual systems</span><span>Brandbooks</span><span>Social media design</span><span>Carousels</span><span>Meta Ads creatives</span><span>Banners</span><span>Labels and packaging</span><span>Stationery</span><span>Key visuals</span><span>Email design</span></div>
      <dl class="tools" style="margin-top:24px"><dt>Tools</dt><dd>Figma · Photoshop · Illustrator · InDesign · Premiere Pro · CapCut · Notion · ClickUp · Trello · Klaviyo</dd><dt>AI</dt><dd>Claude · ChatGPT</dd></dl>
    </div>
  </section>
  <section class="cta" id="contact">
    <div><span class="label">Contact</span></div>
    <div>
      <h2>Need a Senior Graphic Designer on your team?</h2>
      <p style="max-width:52ch;margin:24px 0 0">I work with companies and teams in the US and Europe. Full-time, part-time or project by project, always remote. Send me a message with what you need.</p>
      <div class="ctas" style="margin-top:24px"><a class="pill solid" href="${CAL}" target="_blank" rel="noopener">Book a 20-min call</a><a class="pill" href="mailto:${EMAIL}">Email me</a><a class="pill" href="${CV}" target="_blank" rel="noopener">Resume (PDF)</a></div>
      ${FORM_ENDPOINT?`<form class="cform" id="cform">
        <span class="label">Or send a message here</span>
        <div class="cf-grid">
          <label for="cf-name"><span>Your name</span><input id="cf-name" name="name" type="text" autocomplete="name" required></label>
          <label for="cf-email"><span>Email</span><input id="cf-email" name="email" type="email" autocomplete="email" required></label>
          <label class="wide" for="cf-co"><span>Company <em>(optional)</em></span><input id="cf-co" name="company" type="text" autocomplete="organization"></label>
          <label class="wide" for="cf-msg"><span>What do you need?</span><textarea id="cf-msg" name="message" rows="4" required></textarea></label>
        </div>
        <input class="hp" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="cf-bar"><button class="pill solid" type="submit">Send message</button><p class="small cf-note" id="cf-note" role="status" aria-live="polite"></p></div>
      </form>`:''}
      <div class="links">
        <div><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg></span><div class="lt"><b>Email</b><a href="mailto:${EMAIL}">${EMAIL}</a></div></div>
        <div><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.6v.1M12 16v-5.5M12 12.8c0-1.4 1-2.4 2.3-2.4 1.4 0 2.2.9 2.2 2.5V16"/></svg></span><div class="lt"><b>LinkedIn</b><a href="https://www.linkedin.com/in/erick-dahlke-5a23523b3" target="_blank" rel="noopener">Open profile</a></div></div>
        <div><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.3 18.8L4 20z"/><path d="M9.2 8.6c-.3 1.6 1.6 4.6 4.3 5.7.9.3 1.7-.1 2-1l-1.6-1-.8.7c-.9-.4-1.7-1.2-2.1-2.1l.7-.8-1-1.6c-.5.1-1.3.5-1.5 1.1z"/></svg></span><div class="lt"><b>WhatsApp</b><a href="https://wa.me/5541998763933" target="_blank" rel="noopener">Send a message</a></div></div>
        <div><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.500 4h3A1.5 1.5 0 0 1 15 5.500V7M3 12.500h18"/></svg></span><div class="lt"><b>Upwork</b><a href="https://www.upwork.com/freelancers/~01d9178378e0435d17" target="_blank" rel="noopener">Open profile</a></div></div>
      </div>
      <div class="facts" style="margin-top:36px">
        <div><span class="label">Availability</span><b>Full-time, part-time, freelance</b><span class="small">Remote</span></div>
        <div><span class="label">Time zone</span><b>GMT-3, Curitiba</b><span class="small">Up to 4 hours of overlap with US and Europe</span></div>
        <div><span class="label">Language</span><b>English, B1</b><span class="small">Portuguese native</span></div>
      </div>
    </div>
  </section>
  <div class="foot2"><span>&copy; Erick Dahlke</span><span>Client work is in Portuguese. Each case is explained in English. All brands belong to their owners.</span></div>`;
  view.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>setCat(b.dataset.f));
  const cf=$('#cform');
  if(cf)cf.addEventListener('submit',async e=>{
    e.preventDefault();
    const note=$('#cf-note'),btn=cf.querySelector('button'),f=new FormData(cf);
    if(f.get('website'))return; /* hidden field: only bots fill it */
    if(!FORM_ENDPOINT){note.textContent='Test version: the form is not connected yet, so nothing was sent.';return}
    btn.disabled=true;note.textContent='Sending...';
    try{
      const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:f.get('name'),email:f.get('email'),company:f.get('company'),message:f.get('message')})});
      if(!r.ok)throw new Error(r.status);
      cf.reset();note.textContent='Thank you. I will reply soon.';
    }catch(err){note.textContent=`Something went wrong. Please email me at ${EMAIL}.`}
    finally{btn.disabled=false}
  });
  const gd=$('#grid'),gs=()=>{const c=gd.querySelector('.card');return (c?c.getBoundingClientRect().width:gd.clientWidth)+(parseFloat(getComputedStyle(gd).columnGap)||14)};
  const fr=el=>el&&el.classList.toggle('fr',el.scrollLeft<el.scrollWidth-el.clientWidth-4);
  window.__nav=()=>{fr(gd);const n=view.querySelector('.gridnav');if(n)n.hidden=!(gd.scrollWidth>gd.clientWidth+4)};window.__nav();addEventListener('resize',()=>window.__nav&&window.__nav(),{signal:rzAC.signal});gd.addEventListener('scroll',()=>fr(gd),{passive:true});
  $('#gp2').onclick=()=>gd.scrollBy({left:-gs(),behavior:rm()?'auto':'smooth'});$('#gn2').onclick=()=>gd.scrollBy({left:gs(),behavior:rm()?'auto':'smooth'});
  const s2t=$('#s2t');
  const s2dur=()=>{const w=s2t.firstElementChild.scrollWidth;if(w)s2t.style.setProperty('--dur',(w/(innerWidth<720?40:55))+'s')};
  s2dur();addEventListener('resize',s2dur,{signal:rzAC.signal});
}
const gv=c=>{const d=c>2?[2.25,2]:[c,c-1],t=d;return `--n:${d[0]};--k:${d[1]};--n2:${t[0]};--k2:${t[1]}`};
let rzAC=new AbortController();
const rm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function project(id){
  const i=PROJECTS.findIndex(p=>p.id===id); if(i<0) return home();
  const p=PROJECTS[i], nx=PROJECTS[(i+1)%PROJECTS.length];
  const all=p.sets.flatMap(s=>s.imgs); let off=0;
  const btn=(src,k,st,eager)=>`<button type="button" data-i="${st+k}" aria-label="Open image ${st+k+1}"><img src="${src}" alt="${p.title}, image ${st+k+1}" ${eager?'':'loading="lazy"'}></button>`;
  const sets=p.sets.map(s=>{
    const st=off;off+=s.imgs.length;const c=s.cols||p.cols;
    const head=s.group?`<h2 class="grp">${s.group}</h2>`:'';
    const body=(s.gal&&s.imgs.length>s.gal)
      ?`<div class="gal" style="--v:${s.gal}"><div class="gwrap"><div class="gtrack">${s.imgs.map((src,k)=>btn(src,k,st,true)).join('')}</div><button class="arrow ov gp" type="button" aria-label="Previous images"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><button class="arrow ov gn" type="button" aria-label="Next images"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div><div class="gbar"><div class="gprog"><i></i></div><span class="small gcount"></span></div></div>`
      :s.row?`<div class="rowset">${s.imgs.map((src,k)=>btn(src,k,st)).join('')}</div>`:`<div class="shots ${(s.narrow||p.narrow)?'narrow':''}" style="--cols:${c}">${s.imgs.map((src,k)=>(s.pair||[]).includes(k-1)?'':(s.pair||[]).includes(k)?`<div class="pairbox">${btn(src,k,st)}${btn(s.imgs[k+1],k+1,st)}</div>`:btn(src,k,st)).join('')}</div>`;
    return `${head}<div class="set">${p.type.length===1&&p.type[0]===B?'':`<span class="label">${s.name}</span>`}${body}</div>`;
  }).join('');
  view.innerHTML=`<a class="back" href="#work">&larr; All work</a>
  <section class="phead"><h1>${p.title}</h1><div class="meta"><span class="label">${p.label} · ${p.type.join(' · ')}</span><p style="margin:0">${p.context}</p><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></div></section>
  <section class="case"><section><h3>Problem</h3>${p.problem.map(t=>`<p>${t}</p>`).join('')}</section><section><h3>What I did</h3>${p.did.map(t=>`<p>${t}</p>`).join('')}</section><section><h3>Impact</h3>${p.impact.map(t=>`<p>${t}</p>`).join('')}</section></section>
  ${p.seals?`<section class="seals" aria-label="Behance features"><div class="sl">${p.seals.map(s=>`<div class="flag"><i class="fl ${s.c}"><b>${s.k}</b></i><div><span class="label">Featured in</span><strong>${s.t}</strong><em>${s.d}</em></div></div>`).join('')}</div><p class="small">Featured on Behance</p></section>`:''}
  ${sets}
  <div class="next"><span class="label">Next project</span><a href="#p-${nx.id}">${nx.title} &rarr;</a></div>`;
  view.querySelectorAll('button[data-i]').forEach(b=>b.onclick=()=>openLB(all,+b.dataset.i,p.title));
  view.querySelectorAll('.rowset img').forEach(im=>{const f=()=>{const r=im.naturalHeight/im.naturalWidth;im.classList.add(r>1.4?'tall':r>1?'mid':'wide');im.style.maxHeight=im.naturalHeight+'px';};im.complete&&im.naturalWidth?f():im.addEventListener('load',f);});
  view.querySelectorAll('.gal').forEach(g=>{
    const t=g.querySelector('.gtrack'),pv=g.querySelector('.gp'),nv=g.querySelector('.gn'),ct=g.querySelector('.gcount');
    const n=t.children.length, gap=14;
    const upd=()=>{const w=t.children[0].getBoundingClientRect().width+gap;const vis=Math.max(1,Math.round(t.clientWidth/w));const first=Math.round(t.scrollLeft/w)+1;ct.textContent=`${first}–${Math.min(n,first+vis-1)} of ${n}`;pv.disabled=t.scrollLeft<4;nv.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4;const th=g.querySelector('.gprog i');th.style.width=(t.clientWidth/t.scrollWidth*100)+'%';th.style.left=(t.scrollLeft/t.scrollWidth*100)+'%';};
    const go=d=>t.scrollBy({left:d*(t.clientWidth+gap),behavior:rm()?'auto':'smooth'});
    pv.onclick=()=>go(-1);nv.onclick=()=>go(1);t.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd,{signal:rzAC.signal});if(window.ResizeObserver)new ResizeObserver(upd).observe(t);requestAnimationFrame(upd);setTimeout(upd,250);upd();
  });
}
/* router */
let lastPage=null;
function route(){
  rzAC.abort();rzAC=new AbortController();
  const h=(location.hash||'#home').slice(1);
  closeLB();
  const isProj=h.startsWith('p-');
  const page=isProj?'project':'home';
  if(page!==lastPage||isProj){
    if(isProj)project(h.slice(2));else home();
    view.classList.remove('view');void view.offsetWidth;view.classList.add('view');
    lastPage=page;
    initFx();
    window.__sayUpd&&window.__sayUpd();
    if(!(page==='home'&&ANCHORS.includes(h)))window.scrollTo(0,0);
  }
  if(page==='home'&&ANCHORS.includes(h)){
    if(WK[h]&&cat!==WK[h])setCat(WK[h]);
    const el=document.getElementById(WK[h]?'work':h);if(el)el.scrollIntoView({behavior:rm()?'auto':'smooth'});
  }
  markNav();
}
function markNav(){
  const h=(location.hash||'#home').slice(1);
  document.querySelectorAll('header a[data-nav]').forEach(a=>a.removeAttribute('aria-current'));
  const cur=document.querySelector(`header a[data-nav="${h}"]`);if(cur&&!h.startsWith('p-'))cur.setAttribute('aria-current','page');
}
/* clicking the link of the section you are already on should still scroll there */
document.querySelector('header').addEventListener('click',e=>{const a=e.target.closest('a[data-nav]');if(a&&a.hash===location.hash){e.preventDefault();route();}});
/* lightbox */
let L={a:[],i:0,t:''};
const lb=$('#lb');
function showLB(){ $('#lbi').src=L.a[L.i];$('#lbi').alt=`${L.t}, image ${L.i+1}`;$('#lbc').textContent=`${L.i+1} / ${L.a.length}`;$('#lbt').textContent=L.t;const n=new Image();n.src=L.a[(L.i+1)%L.a.length]; }
function openLB(a,i,t){L={a,i,t};lb.hidden=false;document.body.style.overflow='hidden';showLB();$('#lbx').focus();}
function closeLB(){if(lb.hidden)return;lb.hidden=true;document.body.style.overflow='';}
const stepLB=d=>{L.i=(L.i+d+L.a.length)%L.a.length;showLB();};
$('#lbp').onclick=()=>stepLB(-1);$('#lbn').onclick=()=>stepLB(1);$('#lbx').onclick=closeLB;
lb.addEventListener('click',e=>{if(e.target.classList.contains('stage'))closeLB();});
document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')closeLB();if(e.key==='ArrowRight')stepLB(1);if(e.key==='ArrowLeft')stepLB(-1);});
let tx=null;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)stepLB(d<0?1:-1);tx=null;});
/* motion */
function count(b){
  const m=b.textContent.match(/\d+(\.\d+)?/);if(!m||b.dataset.c)return;b.dataset.c=1;
  const dec=(m[1]||'').length>1?m[1].length-1:0,n=+m[0],pre=b.textContent.slice(0,m.index),post=b.textContent.slice(m.index+m[0].length),t0=performance.now(),D=4000;
  const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);b.textContent=pre+(n*e).toFixed(dec)+post;if(k<1)requestAnimationFrame(step);};
  requestAnimationFrame(step);
}
function initFx(){
  if(rm())return;
  const h=view.querySelector('.giant');
  if(h&&!h.dataset.s){h.dataset.s=1;const t=h.textContent;h.setAttribute('aria-label',t);h.innerHTML=t.split(' ').map((w,i)=>`<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
    if(h.closest('.hero')&&matchMedia('(hover:hover) and (pointer:fine) and (min-width:961px)').matches){
      const L=document.createElement('span');L.className='lantern';L.setAttribute('aria-hidden','true');L.textContent=t;h.appendChild(L);
      let tx=0,ty=0,x=0,y=0,raf=0;
      const tick=()=>{x+=(tx-x)*.14;y+=(ty-y)*.14;h.style.setProperty('--mx',x+'px');h.style.setProperty('--my',y+'px');h.style.setProperty('--bp',(x/h.clientWidth*100)+'%');raf=(Math.abs(tx-x)+Math.abs(ty-y)>.5&&h.classList.contains('lit'))?requestAnimationFrame(tick):0};
      h.addEventListener('pointerenter',e=>{const r=h.getBoundingClientRect();tx=x=e.clientX-r.left;ty=y=e.clientY-r.top;h.style.setProperty('--mx',x+'px');h.style.setProperty('--my',y+'px');h.classList.add('lit')});
      h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;if(!raf)raf=requestAnimationFrame(tick)});
      h.addEventListener('pointerleave',()=>h.classList.remove('lit'));
    }}
  const els=[...view.querySelectorAll('.sechead,.proof>div,.logos,.grid .card,.steps>*,.about .box,.cta>div>*,.links>div,.facts>div,.gal,.rowset,.grp')];
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);if(e.target.matches('.proof>div')){const b=e.target.querySelector('b');if(b)count(b);}}),{rootMargin:'0px 0px -6% 0px',threshold:0});
  els.forEach(el=>{const i=[...el.parentElement.children].indexOf(el);el.style.setProperty('--d',Math.min(i,5)*70+'ms');el.classList.add('rv');io.observe(el);});
}
(function(){
  const sp=document.createElement('div');sp.id='sp';document.body.append(sp);
  let m=0,q=0;
  const meas=()=>{m=document.documentElement.scrollHeight-innerHeight};
  const upd=()=>{q=0;sp.style.transform=`scaleX(${m>0?Math.min(1,scrollY/m):0})`};
  const req=()=>{if(!q)q=requestAnimationFrame(upd)};
  const redo=()=>{meas();req()};
  addEventListener('scroll',req,{passive:true});addEventListener('resize',redo);addEventListener('load',redo);
  if(window.ResizeObserver){const ro=new ResizeObserver(redo);ro.observe(document.body);ro.observe(document.documentElement)}
  redo();
  /* custom cursor: fine pointers only */
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const d=document.createElement('div'),r=document.createElement('div'),s=document.createElement('span');
  d.className='cur-d';r.className='cur-r';r.append(s);document.body.append(d,r);
  let x=0,y=0,rx=0,ry=0,on=false,raf=0;
  const loop=()=>{rx+=(x-rx)*(rm()?1:.2);ry+=(y-ry)*(rm()?1:.2);r.style.transform=`translate(${rx}px,${ry}px)`;raf=requestAnimationFrame(loop);};
  addEventListener('mousemove',e=>{
    x=e.clientX;y=e.clientY;
    if(!on){on=true;rx=x;ry=y;document.documentElement.classList.add('cc');loop();}
    d.style.transform=`translate(${x}px,${y}px)`;
    const t=e.target.closest?e.target:null;
    const view_=t&&t.closest('.card'),zoom=t&&t.closest('.gtrack button,.rowset button,.shots button,.grp button'),link=t&&t.closest('a,button,[role=button],.filters');
    const onGo=t&&t.closest('.fgo');const lab=onGo?'':view_?'View':zoom?'Zoom':'';
    s.textContent=lab;r.classList.toggle('lbl',!!lab);d.classList.toggle('hide',!!lab);
    r.classList.toggle('link',!lab&&(!!link||!!onGo));
  },{passive:true});
  document.addEventListener('mouseleave',()=>{document.documentElement.classList.remove('cc');on=false;cancelAnimationFrame(raf);});
})();
/* the two moving strips only run while they are on screen */
(function(){
  if(!window.IntersectionObserver)return;
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.style.animationPlayState=e.isIntersecting?'running':'paused'),{rootMargin:'120px 0px'});
  const scan=()=>document.querySelectorAll('.mq-t,.s2-t').forEach(t=>{if(t.__io)return;t.__io=1;io.observe(t)});
  new MutationObserver(scan).observe(document.getElementById('view')||document.body,{childList:true});scan();
})();
document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();const proj=location.hash.startsWith('#p-');if(location.hash!=='#home')location.hash='#home';if(!proj)scrollTo({top:0,behavior:rm()?'auto':'smooth'})});

(function(){
  let raf=0,sec=null,words=[],hh=80,maxP=0,collapsed=false,tm=0,lastU=0,M=null,dirty=true,ops=[],zs='',settled=null;
  const prep=s=>{sec=s;words=[];ops=[];zs='';dirty=true;s.querySelectorAll('.say-a,.say-b').forEach(p=>{const t=p.textContent.trim().split(/\s+/);p.textContent='';t.forEach((w,i)=>{const sp=document.createElement('span');sp.className='sw';sp.textContent=w;p.append(sp);if(i<t.length-1)p.append(' ');words.push(sp)})})};
  /* sizes are measured only when something changes (resize, fonts, first draw), not on every scroll frame */
  const measure=()=>{const s=sec,pin=s&&s.querySelector('.say-pin');if(!pin)return;
    const h=document.querySelector('header');hh=h?h.offsetHeight:80;s.style.setProperty('--hh',hh+'px');
    const vh=innerHeight,ph=pin.offsetHeight,D=vh*(innerWidth<=860?1.15:1.5),top=Math.max(hh+12,(vh-ph)/2);
    s.style.height=(ph+D)+'px';s.style.setProperty('--top',top+'px');
    M={D,top,S:.8*vh-top+.86*D,vh};dirty=false};
  /* after the first pass the block folds into a normal section; the page is kept still while it happens */
  const fold=()=>{const s=document.getElementById('say');if(!s||collapsed||maxP<1)return;
    const r=s.getBoundingClientRect(),vh=innerHeight,above=r.bottom<-24,below=r.top>vh+24;if(!above&&!below&&lastU<1)return;
    const ref=document.getElementById('work'),b=ref?ref.getBoundingClientRect().top:0;
    s.classList.add('done');s.style.height='';s.style.removeProperty('--top');collapsed=true;
    /* keep the next section exactly where it was, so nothing jumps under the reader's eyes */
    if(!below&&ref){const d=ref.getBoundingClientRect().top-b;if(d)window.scrollTo({top:scrollY+d,behavior:'instant'})}};
  const upd=()=>{raf=0;const s=document.getElementById('say');if(!s){sec=null;words=[];settled=null;return}
    if(s!==sec)prep(s);
    if(collapsed){if(settled===s)return;settled=s;s.classList.add('done');words.forEach(w=>w.style.opacity=1);const zt=s.querySelector('.say-t');if(zt)zt.style.transform='';return}
    if(dirty||!M)measure();if(!M)return;
    const pin=s.querySelector('.say-pin'),{D,top,S}=M;
    const r=s.getBoundingClientRect();
    /* plays once per page load, going down: progress never goes back */
    maxP=Math.max(maxP,Math.max(0,Math.min(1,(.8*M.vh-r.top)/S)));
    const N=words.length,soft=7;
    /* zoom: the block grows from 92% to 100% while it is read. It starts from its left edge and never goes above 100%, so it never crosses the margins */
    lastU=(top-r.top)/D;
    const zt=pin.querySelector('.say-t'),z=`scale(${(.92+.08*(1-Math.pow(1-maxP,3))).toFixed(4)})`;
    if(zt&&z!==zs){zt.style.transform=z;zs=z}
    /* only the words whose value changed are touched */
    for(let i=0;i<N;i++){const t=Math.max(0,Math.min(1,(maxP*(N+soft)-i)/soft)),v=(.14+.86*t).toFixed(3);if(ops[i]!==v){ops[i]=v;words[i].style.opacity=v}}
    if(maxP>=1){clearTimeout(tm);tm=setTimeout(fold,180)}
  };
  const req=()=>{if(!raf)raf=requestAnimationFrame(upd)};
  const redo=()=>{dirty=true;req()};
  window.__sayUpd=upd;
  addEventListener('scroll',req,{passive:true});addEventListener('resize',redo);addEventListener('hashchange',()=>setTimeout(req,60));
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(redo);
  if(window.ResizeObserver){const ro=new ResizeObserver(redo),h=document.querySelector('header');if(h)ro.observe(h);const p0=document.querySelector('#say .say-pin');if(p0)ro.observe(p0);new MutationObserver(()=>{req();const p=document.querySelector('#say .say-pin');if(p)ro.observe(p)}).observe(document.getElementById('view')||document.body,{childList:true})}
  else new MutationObserver(req).observe(document.getElementById('view')||document.body,{childList:true});
  req();
})();
(function(){var S='.gtrack,.grid',d=null,moved=false;
document.addEventListener('dragstart',function(e){if(e.target.closest&&e.target.closest(S))e.preventDefault()});
document.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;var t=e.target.closest&&e.target.closest(S);if(!t||t.scrollWidth<=t.clientWidth)return;d={t:t,x:e.clientX,l:t.scrollLeft};moved=false});
window.addEventListener('pointermove',function(e){if(!d)return;var dx=e.clientX-d.x;if(!moved&&Math.abs(dx)>5){moved=true;d.t.classList.add('dragging')}if(moved){d.t.scrollLeft=d.l-dx;e.preventDefault()}});
function up(){if(!d)return;var t=d.t;d=null;if(moved){snapTo(t);setTimeout(function(){moved=false},0)}}
window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
document.addEventListener('click',function(e){if(moved&&e.target.closest&&e.target.closest(S)){e.preventDefault();e.stopPropagation()}},true);
var W=null,raf=0,idle=0;
function snapTo(t){var b=t.getBoundingClientRect().left,cur=t.scrollLeft,best=cur,bd=1e9,mx=t.scrollWidth-t.clientWidth;[].forEach.call(t.children,function(c){var x=Math.min(mx,Math.max(0,c.getBoundingClientRect().left-b+cur)),dd=Math.abs(x-cur);if(dd<bd){bd=dd;best=x}});t.classList.remove('dragging','wheeling');t.scrollTo({left:best,behavior:'smooth'})}
function tick(){if(!W){raf=0;return}var dx=W.g-W.t.scrollLeft;if(Math.abs(dx)<.5){W.t.scrollLeft=W.g}else{W.t.scrollLeft+=dx*.2}raf=requestAnimationFrame(tick)}
document.addEventListener('wheel',function(e){var t=e.target.closest&&e.target.closest(S);if(!t||e.ctrlKey)return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();var mx=t.scrollWidth-t.clientWidth;if(!W||W.t!==t)W={t:t,g:t.scrollLeft};t.classList.add('wheeling');W.g=Math.max(0,Math.min(mx,W.g+e.deltaX*(e.deltaMode===1?32:1)));if(!raf)raf=requestAnimationFrame(tick);clearTimeout(idle);idle=setTimeout(function(){var tt=W&&W.t;W=null;if(tt)snapTo(tt)},160)}},{passive:false});
})();
window.addEventListener('hashchange',route);route();
