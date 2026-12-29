if('scrollRestoration' in history)history.scrollRestoration='manual';
const EMAIL='erick.dahlke@hotmail.com', CV='assets/docs/Erick-Dahlke-Resume.pdf';
const FORM_ENDPOINT=''; /* set to the form service address to turn the form on */
const CAL='https://calendar.app.google/baqktS463ukBgCdV8';
const N=(slug,n)=>Array.from({length:n},(_,i)=>`assets/img/projects/${slug}/${String(i+1).padStart(2,'0')}.webp`);
const B='Brand & Visual Identity', S='Social Media', A='Ads & E-commerce', E='Email Design';
const SHORT={[B]:'Brand',[S]:'Social',[A]:'Ads',[E]:'Email'};
const CATS={
 [B]:'Brand strategy, identity systems and brandbooks for companies that need one clear look across every touchpoint.',
 [S]:'Carousels, feeds and stories built as one system, so every post looks like the same brand.',
 [A]:'Ad creatives, Amazon listing images and banners for paid traffic, websites and checkout pages.',
 [E]:'Email flows designed for phone and desktop, from the first visit to the next order.'
};
const I='assets/img/projects/';
const mails=(path,names)=>names.map(([n,t],i)=>({n,t,d:`${I}${path}/${String(i+1).padStart(2,'0')}-d.webp`,m:`${I}${path}/${String(i+1).padStart(2,'0')}-m.webp`}));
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
 {id:'gisele',title:'Gisele',type:[B,A,E],label:'Health',cover:'assets/img/projects/gisele/cover.webp',
  line:'Positioning and brand identity that turned a physiotherapist\'s services into a personal brand.',
  tags:['Positioning','Visual identity','Brandbook','Packaging'],cols:1,
  context:'Gisele is a physiotherapist building a personal brand around health and movement.',
  problem:['Gisele is a physiotherapist who wanted to turn her work into a personal brand around health and movement. Her business was seen as a list of services, with no clear point of view.','She needed to decide what the brand says before deciding how it looks.'],
  did:['I started with a diagnosis and the positioning, then led the creative direction. From it I built the visual identity, with a wordmark and a warm terracotta palette with a bright accent, and a brandbook.','I applied the brand to stationery, packaging, clothing, a protein line, outdoor ads and a website. Then I took it to Meta Ads, stories, Amazon and email, always around one idea: you do not need a miracle, you need a decision.'],
  impact:['Gisele now sees and presents her business as a brand, not only as a service.','She has a documented identity and a brandbook that cover her message, her positioning and her visual system.'],
  covers:{[A]:'assets/img/projects/gisele/cover-ads.webp',[E]:'assets/img/projects/gisele/cover-email.webp'},
  lines:{[A]:'Meta ads, stories and Amazon pages for a protein and activewear line, all in one visual system.',[E]:'Two purchase flows, eight emails, each one designed for phone and desktop.'},
  tagsBy:{[A]:['Meta Ads','Stories','Amazon A+'],[E]:['Email flows','Phone and desktop','E-commerce']},
  views:{
   [A]:{flow:false,tags:['Meta Ads','Stories','Amazon listing','Amazon A+'],
    context:'Gisele is a personal brand around health and movement. This part of the project covers its ads and its Amazon pages, for protein and activewear.',
    problem:['A feed, a story and a product page ask for different things: stop the scroll, get a tap, answer a question. The brand has to look the same in all three.'],
    did:['I art-directed the photos, then designed the ads, the stories and the Amazon images with the same type, colors and tone. The fitness look uses everyday people, not perfect poses.'],
    made:['10 Meta ads for the feed','10 stories','10 Amazon listing images','5 Amazon A+ modules','42 product and lifestyle photos'],
    note:'Concept applications of the brand. The photos are AI-generated and art-directed by me.',
    sets:[{group:'Meta Ads',chan:'feed',name:'Feed, 4:5',imgs:N('gisele/meta-ads',10),r:'4/5',gal:3,post:true},
          {group:'Meta stories',chan:'story',name:'Stories, 9:16',imgs:N('gisele/stories',10),story:true},
          {group:'Amazon listing',chan:'cart',name:'Protein and activewear, 1:1',imgs:[...N('gisele/listing-protein',7),...N('gisele/listing-activewear',3)],pdp:[
             {n:7,on:2,t:'Gisele Protein Powder',k:'Flavor',o:['Vanilla','Dulce de leche','Peanut','Chocolate','Chocolate mint']},
             {n:3,t:'Gisele Activewear Set',k:'Color',o:['Terracotta','Brown','Off-white','Ros\u00e9']}]},
          {group:'Amazon A+ Premium',chan:'cart',name:'Five modules, one page',imgs:N('gisele/a-plus',5),aplus:true},
          {group:'In use',name:'Feed, stories and product page',imgs:N('gisele/mockups-ads',3),r:'16/9',cols:1},
          {group:'Photos',name:'Protein, 22 photos',imgs:[I+'gisele/photos-protein/line.webp'],r:'16/9',cols:1},
          {group:'',name:'',imgs:N('gisele/photos-protein',21),r:'4/5',gal:4},
          {group:'',name:'Activewear, 20 photos',imgs:N('gisele/photos-activewear',20),r:'4/5',gal:4}]},
   [E]:{flow:false,tags:['Email flows','Phone and desktop','E-commerce'],
    context:'Gisele is a personal brand around health and movement. This part of the project covers its emails, for protein and activewear.',
    problem:['Most people leave without buying, and most stores go quiet after the sale. The emails had to help in both moments and still feel calm.'],
    did:['I planned two purchase flows, with a trigger and a wait time for each email. Then I designed every email twice: a 600 px version for desktop and a 375 px version for phone.'],
    made:['2 purchase flows','8 emails','16 layouts, phone and desktop'],
    note:'Concept applications of the brand. The photos are AI-generated. Prices, codes, orders and the address in the emails are sample text.',
    sets:[{group:'In use',name:'Laptop and phone',imgs:N('gisele/mockups-email',2),r:'16/9',cols:2},
          {group:'Activewear flow',name:'4 emails, from the first look to the next piece',imgs:[],mail:mails('gisele/emails-activewear',[['Black Friday, a little early','Saw a set. 2 hours later'],['Still hanging around?','Left the cart. 1 hour later'],['All yours, Anna','Placed an order. Right away'],['Two weeks in. Feels good, right?','Got the order. 14 days later']])},
          {group:'Protein flow',name:'4 emails, from picking a flavor to restocking',imgs:[],mail:mails('gisele/emails-protein',[['Which flavor is so you?','Saw a flavor. 2 hours later'],['Your cart is getting hungry','Left the cart. 1 hour later'],['Packed and on its way','Order shipped. Right away'],['Down to the last scoops?','Got the order. 25 days later']])},
          {group:'Photos',name:'Photos made for the emails',imgs:[I+'gisele/photos-activewear/15.webp',I+'gisele/photos-protein/20.webp',I+'gisele/photos-activewear/04.webp',I+'gisele/photos-activewear/13.webp',I+'gisele/photos-protein/14.webp',I+'gisele/photos-activewear/09.webp',I+'gisele/photos-protein/11.webp',I+'gisele/photos-activewear/11.webp',I+'gisele/photos-protein/10.webp'],r:'4/5',gal:4}]}
  },
  flow:true,note:'The Meta Ads, stories, Amazon and email pieces are concept applications of the brand. Some photos are AI-generated.',
  sets:[{group:'Identity',name:'Wordmark and colors',imgs:N('gisele/identity',2),r:'16/9'},
        {group:'Stationery and packaging',name:'Card, books and boxes',imgs:N('gisele/stationery-packaging',4),r:'16/9'},
        {group:'Clothing and accessories',name:'Activewear, bag, bottle and mat',imgs:N('gisele/apparel',9),r:'16/9'},
        {group:'Protein line',name:'Five flavors',imgs:N('gisele/protein',2),r:'16/9'},
        {group:'Outdoor',name:'Billboards, bus shelters and posters',imgs:N('gisele/outdoor',5),r:'16/9'},
        {group:'Website and social',name:'Website, Meta Ads and stories',imgs:N('gisele/digital',5),r:'16/9'},
        {group:'Amazon',name:'A+ content',imgs:N('gisele/amazon',1),r:'16/9'},{name:'A+ page',imgs:['assets/img/projects/gisele/amazon/02.webp'],r:'1920/3684'},{name:'Listing images',imgs:['assets/img/projects/gisele/amazon/03.webp','assets/img/projects/gisele/amazon/04.webp'],r:'16/9'},
        {group:'Emails',name:'In use',imgs:N('gisele/email',2),r:'16/9'},{name:'Four emails, full view',imgs:['assets/img/projects/gisele/email/03.webp'],r:'1920/3615'},
        {group:'Event',name:'Stage',imgs:N('gisele/event',1),r:'16/9'}]},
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
 {id:'winona',title:'Winona',type:[A,E],label:'Supplements · Concept',concept:'Independent concept project, not affiliated with Winona. The photos are AI-generated and art\u2011directed by me.',
  covers:{[A]:I+'winona/cover-ads.webp',[E]:I+'winona/cover-email.webp'},
  lines:{[A]:'Four Meta ads for a supplement line, each one testing a different reason to stop scrolling.',[E]:'A four-email flow, from the welcome email to a daily routine.'},
  tagsBy:{[A]:['Meta Ads','Ad testing','AI imagery'],[E]:['Welcome flow','Email design','Mobile first']},
  tags:['Meta Ads','Ad testing','Email design','AI imagery'],cols:3,
  context:"Winona is a US women's health brand. This project works with its supplement line.",
  problem:['An ad can look great and still not work. The brand needs ads that are fast to test and still look like Winona.'],
  did:['I kept the identity the brand already has. I tested scenes with AI, built many layouts and chose four ads to test first. Then I designed the email flow with the same look.'],
  made:['4 ads, 4 angles','4 emails for phone and desktop','AI product and lifestyle photos'],
  views:{[E]:{
   problem:['A welcome flow can try to say everything at once. Each email needs a single goal, and every button has to serve\u00a0it.'],
   did:['I gave each email one job: say who the brand is, help pick a first product, go deep on one product, and turn it into a habit. I designed all four for phone and desktop, on the identity the brand already has.'],
   made:['4 emails for phone and desktop','4 ads, 4 angles','AI product and lifestyle photos']}},
  sets:[{group:'Meta Ads',chan:'feed',for:A,name:'Four ads, four angles: what is inside, the habit, who it is for, pattern break',imgs:N('winona/ads',4),r:'4/5',gal:3},{name:'Other versions I explored',imgs:N('winona/tests',1),r:'16/9',cols:1},
        {group:'Emails',for:E,name:'Welcome flow, 4 emails',imgs:[],note:'Reviews in these emails are sample text. Send days are a suggestion.',mail:mails('winona/emails',[['Welcome','Day 0'],['Meet the formulas','Day 2'],['Magnesium Blend','Day 5'],['Your routine','Day 8']])},
        {group:'AI images',name:'The full line',imgs:N('winona/hero',1),r:'16/9',cols:1},{name:'Product and lifestyle',imgs:N('winona/photos',8),r:'4/5',gal:3}]},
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
const STRIPF=[["vora","assets/img/home-strip/vora-1.webp",1.779],["gisele","assets/img/home-strip/gisele-7.webp",1.779],["matryx","assets/img/home-strip/matryx-1.webp",1.779],["hedra","assets/img/home-strip/hedra-1.webp",1.25],["peregrinobrand","assets/img/home-strip/peregrinobrand-1.webp",0.8],["toda-joana","assets/img/home-strip/toda-joana-1.webp",0.8],["claudia-moreira","assets/img/home-strip/claudia-moreira-1.webp",1.778],["gisele","assets/img/home-strip/gisele-11.webp",1.779],["vora","assets/img/home-strip/vora-2.webp",1.779],["gisele","assets/img/home-strip/gisele-8.webp",0.8],["matryx","assets/img/home-strip/matryx-2.webp",1.779],["peregrinobrand","assets/img/home-strip/peregrinobrand-2.webp",0.8],["gisele","assets/img/home-strip/gisele-12.webp",1.779],["hedra","assets/img/home-strip/hedra-2.webp",1.668],["toda-joana","assets/img/home-strip/toda-joana-2.webp",0.8],["gisele","assets/img/home-strip/gisele-2.webp",1.779],["claudia-moreira","assets/img/home-strip/claudia-moreira-2.webp",1.778],["vora","assets/img/home-strip/vora-3.webp",1.779],["gisele","assets/img/home-strip/gisele-9.webp",1.779],["peregrinobrand","assets/img/home-strip/peregrinobrand-3.webp",0.8],["matryx","assets/img/home-strip/matryx-3.webp",1.779],["toda-joana","assets/img/home-strip/toda-joana-3.webp",0.8],["hedra","assets/img/home-strip/hedra-3.webp",1.541],["peregrinobrand","assets/img/home-strip/peregrinobrand-4.webp",0.8],["gisele","assets/img/home-strip/gisele-3.webp",1.529],["toda-joana","assets/img/home-strip/toda-joana-4.webp",0.562],["claudia-moreira","assets/img/home-strip/claudia-moreira-3.webp",1.717],["peregrinobrand","assets/img/home-strip/peregrinobrand-5.webp",0.8],["vora","assets/img/home-strip/vora-4.webp",1.779],["gisele","assets/img/home-strip/gisele-10.webp",0.8],["toda-joana","assets/img/home-strip/toda-joana-5.webp",0.8],["matryx","assets/img/home-strip/matryx-4.webp",1.779],["peregrinobrand","assets/img/home-strip/peregrinobrand-6.webp",0.8],["hedra","assets/img/home-strip/hedra-4.webp",1.7],["toda-joana","assets/img/home-strip/toda-joana-6.webp",0.8],["gisele","assets/img/home-strip/gisele-4.webp",1.779],["claudia-moreira","assets/img/home-strip/claudia-moreira-4.webp",1.637],["vora","assets/img/home-strip/vora-5.webp",1.779],["matryx","assets/img/home-strip/matryx-5.webp",1.779],["hedra","assets/img/home-strip/hedra-5.webp",1.694],["gisele","assets/img/home-strip/gisele-5.webp",1.5],["claudia-moreira","assets/img/home-strip/claudia-moreira-5.webp",1.52],["vora","assets/img/home-strip/vora-6.webp",1.779],["matryx","assets/img/home-strip/matryx-6.webp",1.779],["gisele","assets/img/home-strip/gisele-6.webp",1.779],["claudia-moreira","assets/img/home-strip/claudia-moreira-6.webp",1.778],["matryx","assets/img/home-strip/matryx-7.webp",1.779]];
const $=s=>document.querySelector(s);
const view=$('#view');
let cat=B;
const WK={'work-brand':B,'work-social':S,'work-ads':A,'work-email':E};
const slug=c=>(Object.keys(WK).find(k=>WK[k]===c)||'').slice(5);
const ANCHORS=['featured','work','about','contact',...Object.keys(WK)];

const PCOL={hedra:'#F5A623',matryx:'#2D6BF0',gisele:'#8A4A32',winona:'#5E4F86',vora:'#3F8A3A',"claudia-moreira":'#A97BFF',"toda-joana":'#7A1F45',"felipe-cintra":'#9A7B55',"daniella-freitas":'#C0703F',peregrinobrand:'#E8683A'};
function cards(){
  return PROJECTS.filter(p=>p.type.includes(cat)).map(p=>{
    const cv=(p.covers&&p.covers[cat])||p.cover, ln=(p.lines&&p.lines[cat])||p.line, fit=(p.fits&&p.fits[cat])||p.fit;
    return `<a class="card" href="#p-${p.id}${p.concept||p.views?`--${slug(cat)}`:''}">
    <div class="cover"><img ${fit?'style="object-fit:contain"':''} src="${cv}" alt="${p.title}" loading="lazy"></div>
    <div class="row"><h3>${p.title}</h3><span class="label">${p.label}</span></div>
    <p>${ln}</p><div class="tags">${((p.tagsBy&&p.tagsBy[cat])||p.tags).map(t=>`<span>${t}</span>`).join('')}</div></a>`}).join('');
}
function setCat(c){
  cat=c;
  const wk=Object.keys(WK).find(k=>WK[k]===c);
  if(wk&&location.hash.startsWith('#work')&&location.hash!=='#'+wk)history.replaceState(null,'','#'+wk);
  markNav();
  view.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.f===cat));
  $('#grid').innerHTML=cards();$('#grid').scrollLeft=0;$('#grid').setAttribute('style',gv(Math.max(2,PROJECTS.filter(p=>p.type.includes(cat)).length))); $('#catintro').textContent=CATS[cat];if(window.__nav)window.__nav();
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
    <div class="sechead rule"><div class="shl"><h2>All work</h2><div class="filters" role="group" aria-label="Type of work">${Object.keys(CATS).map(f=>`<button type="button" aria-pressed="${f===cat}" data-f="${f}"><span class="l">${f}</span><span class="sh">${SHORT[f]}</span><span class="n">${PROJECTS.filter(p=>p.type.includes(f)).length}</span></button>`).join('')}</div></div><span class="small">Browse by discipline: brand identity, social media, ads and e-commerce, and email design. Every project opens with the client's problem, what I did and the result, followed by the full gallery. Some clients appear in more than one discipline, because I worked on more than one part of their brand.</span></div>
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
/* simple shells that show where each piece lives: a feed post, a story on a phone, a product page */
const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const CART='<path d="M3 4h2.2l2.3 11h10.2l2-8H6.2"/><circle cx="9" cy="19.2" r="1.3"/><circle cx="16.5" cy="19.2" r="1.3"/>';
const CH={feed:ic('<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M4 8h16M4 16.5h16"/>'),story:ic('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M9.5 5.5h2M12.800 5.5h2"/>'),cart:ic(CART)};
const postUI=b=>`<div class="post"><div class="ph"><i>G</i><span><strong>gisele</strong><em>Sponsored</em></span><b aria-hidden="true">···</b></div>${b}<div class="pc"><span>Shop now</span><span aria-hidden="true">&rsaquo;</span></div><div class="pi" aria-hidden="true">${ic('<path d="M12 20s-7.500-4.600-7.500-10A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/>')}${ic('<path d="M20 11.500a8 8 0 0 1-11.800 7L4 20l1.500-4.200A8 8 0 1 1 20 11.500z"/>')}${ic('<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>')}</div></div>`;
const storyUI=im=>`<div class="story"><div class="sphone"><div class="stop"><div class="sbars" aria-hidden="true">${im.map(()=>'<i><b></b></i>').join('')}</div><div class="sh2"><i>G</i><strong>gisele</strong><em>Sponsored</em><button type="button" class="spp" aria-label="Pause stories"></button></div></div><div class="simg"><img src="${im[0]}" alt="Story 1 of ${im.length}"><button type="button" class="sz sp" aria-label="Previous story"></button><button type="button" class="sz sn" aria-label="Next story"></button></div></div><div class="sside"><p class="small">Tap the phone to move, or pick a story.</p><div class="sth">${im.map((x,k)=>`<button type="button" aria-label="Story ${k+1}" aria-pressed="${!k}"><img src="${x}" alt="" loading="lazy"></button>`).join('')}</div></div></div>`;
function storyRun(el){
  const T=4500,im=el.querySelector('.simg img'),bars=[...el.querySelectorAll('.sbars b')],th=[...el.querySelectorAll('.sth button')],pp=el.querySelector('.spp');
  let k=0,play=!rm(),seen=false,t0=0,done=0,raf=0;
  const icon=()=>{pp.innerHTML=play?ic('<path d="M9 5v14M15 5v14"/>'):ic('<path d="M8 5l11 7-11 7z"/>');pp.setAttribute('aria-label',play?'Pause stories':'Play stories')};
  const draw=f=>bars.forEach((b,i)=>b.style.transform=`scaleX(${i<k?1:i===k?f:0})`);
  const go=n=>{k=(n+th.length)%th.length;im.src=th[k].querySelector('img').src;im.alt=`Story ${k+1} of ${th.length}`;th.forEach((x,i)=>x.setAttribute('aria-pressed',i===k));done=0;t0=performance.now();draw(play?0:1)};
  const tick=t=>{raf=0;if(!el.isConnected||!play||!seen)return;const f=(done+t-t0)/T;if(f>=1)go(k+1);else draw(f);raf=requestAnimationFrame(tick)};
  const run=()=>{if(play&&seen&&!raf){t0=performance.now();raf=requestAnimationFrame(tick)}};
  const hold=()=>{if(raf){cancelAnimationFrame(raf);raf=0;done+=performance.now()-t0}};
  el.querySelector('.sn').onclick=()=>go(k+1);el.querySelector('.sp').onclick=()=>go(k-1);
  th.forEach((x,i)=>x.onclick=()=>go(i));
  pp.onclick=()=>{if(play)hold();play=!play;icon();run()};
  icon();draw(play?0:1);
  if(window.IntersectionObserver)new IntersectionObserver(e=>{seen=e[0].isIntersecting;seen?run():hold()},{threshold:.35}).observe(el.querySelector('.sphone'));else{seen=true;run()}
}
const shopBar=`<div class="sbar" aria-hidden="true"><i></i><span>${ic('<circle cx="11" cy="11" r="6"/><path d="m20 20-4.500-4.500"/>')}</span>${ic(CART)}</div>`;
function pdpUI(s,st){let o=0;return s.pdp.map(q=>{const im=s.imgs.slice(o,o+q.n),b=st+o;o+=q.n;
  return `<div class="shop"><div class="shopin">${shopBar}<div class="pdp"><div class="pt">${im.map((x,k)=>`<button type="button" data-n="${b+k}" aria-label="Show image ${k+1}" aria-pressed="${!k}"><img src="${x}" alt="${q.t}, listing image ${k+1}"></button>`).join('')}</div><button type="button" class="pm" data-i="${b}" aria-label="Open image"><img src="${im[0]}" alt="${q.t}, listing image 1"></button><div class="pd"><strong>${q.t}</strong><span class="small">${q.k}</span><ul>${q.o.map((x,k)=>`<li${k===(q.on||0)?' class="on"':''}>${x}</li>`).join('')}</ul><span class="buy" aria-hidden="true">Add to cart</span></div></div></div></div>`}).join('')}
const aplusUI=(im,st)=>`<div class="shop"><div class="shopin">${shopBar}<div class="apl"><strong>Product description</strong><div tabindex="0" role="region" aria-label="Amazon A+ page, scrollable">${im.map((x,k)=>`<button type="button" data-i="${st+k}" aria-label="Open module ${k+1}"><img src="${x}" alt="A+ module ${k+1}" loading="lazy" style="aspect-ratio:1464/600"></button>`).join('')}</div></div></div></div>`;
function project(ref){
  const [id,from]=ref.split('--'), focus=WK['work-'+from];
  const i=PROJECTS.findIndex(p=>p.id===id); if(i<0) return home();
  let p=PROJECTS[i];if(p.views&&p.views[focus])p={...p,...p.views[focus]};
  const nx=PROJECTS[(i+1)%PROJECTS.length];
  /* groups, with the one for the clicked discipline first */
  const groups=[];p.sets.forEach(s=>{if(s.group||!groups.length)groups.push([]);groups[groups.length-1].push(s)});
  const hit=g=>p.concept&&focus&&g[0].for===focus;
  const list=[...groups.filter(hit),...groups.filter(g=>!hit(g))].flat();
  const all=list.flatMap(s=>s.imgs); let off=0;
  let ar='';/* reserves the image space before it loads */
  const btn=(src,k,st,eager)=>`<button type="button" data-i="${st+k}" aria-label="Open image ${st+k+1}"><img src="${src}" alt="${p.title}, image ${st+k+1}" ${eager?'':'loading="lazy"'}${ar}></button>`;
  const gid=g=>'g-'+g.toLowerCase().replace(/[^a-z]+/g,'-');
  const sets=list.map(s=>{
    const st=off;off+=s.imgs.length;ar=s.r?` style="aspect-ratio:${s.r}"`:'';const c=s.cols||p.cols;
    const head=s.group?`<h2 class="grp${p.flow?' slim':''}" id="${gid(s.group)}">${s.chan?`<i class="chan ${s.chan==='cart'?'az':'mt'}" aria-hidden="true">${CH[s.chan]}</i>`:''}${s.group}</h2>`:'';
    const body=s.story?storyUI(s.imgs):s.pdp?pdpUI(s,st):s.aplus?aplusUI(s.imgs,st):s.mail?`<div class="mails" data-v="m"><div class="mtop"><div class="mtog" role="group" aria-label="Email version"><button type="button" data-v="m" aria-pressed="true">Phone</button><button type="button" data-v="d" aria-pressed="false">Desktop</button></div><span class="small">Scroll inside each email. ${s.note||''}</span></div><div class="mrow" style="--c:${s.mail.length}">${s.mail.map(m=>`<figure><div class="mdev" tabindex="0" role="region" aria-label="${m.n}, scrollable email"><img class="vm" src="${m.m}" alt="${m.n}, phone version" loading="lazy"><img class="vd" src="${m.d}" alt="${m.n}, desktop version" loading="lazy"></div><figcaption><strong>${m.n}</strong><span>${m.t}</span></figcaption></figure>`).join('')}</div></div>`
      :(s.gal&&s.imgs.length>s.gal)
      ?`<div class="gal" style="--v:${s.gal}"><div class="gwrap"><div class="gtrack">${s.imgs.map((src,k)=>s.post?postUI(btn(src,k,st,true)):btn(src,k,st,true)).join('')}</div><button class="arrow ov gp" type="button" aria-label="Previous images"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><button class="arrow ov gn" type="button" aria-label="Next images"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div><div class="gbar"><div class="gprog"><i></i></div><span class="small gcount"></span></div></div>`
      :s.row?`<div class="rowset">${s.imgs.map((src,k)=>btn(src,k,st)).join('')}</div>`:`<div class="shots ${(s.narrow||p.narrow)?'narrow':''}" style="--cols:${c}">${s.imgs.map((src,k)=>(s.pair||[]).includes(k-1)?'':(s.pair||[]).includes(k)?`<div class="pairbox">${btn(src,k,st)}${btn(s.imgs[k+1],k+1,st)}</div>`:btn(src,k,st)).join('')}</div>`;
    return `${head}<div class="set">${(p.type.length===1&&p.type[0]===B)||p.flow||!s.name?'':`<span class="label">${s.name}</span>`}${body}</div>`;
  }).join('');
  view.innerHTML=`<a class="back" href="#${focus?'work-'+from:'work'}">&larr; All work</a>
  <section class="phead"><h1>${p.title}</h1><div class="meta"><span class="label">${p.label} · ${(focus&&p.type.includes(focus)?[focus,...p.type.filter(t=>t!==focus)]:p.type).map(t=>t.includes('-')||t===E?`<span style="white-space:nowrap">${t}</span>`:t).join(' · ')}</span><p style="margin:0">${p.context}</p><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></div></section>
  <section class="case"><section><h3>Problem</h3>${p.problem.map(t=>`<p>${t}</p>`).join('')}</section><section><h3>What I did</h3>${p.did.map(t=>`<p>${t}</p>`).join('')}</section>${p.made?`<section><h3>What I made</h3><ul>${p.made.map(t=>`<li>${t}</li>`).join('')}</ul></section>`:`<section><h3>Impact</h3>${p.impact.map(t=>`<p>${t}</p>`).join('')}</section>`}</section>
  ${p.concept||p.note?`<div class="cnote"><p class="small">${p.concept||p.note}</p><div class="jump" role="group" aria-label="Jump to">${list.filter(s=>s.group).map(s=>`<button class="pill" type="button" data-j="${gid(s.group)}">${s.group}</button>`).join('')}</div></div>`:''}
  ${p.seals?`<section class="seals" aria-label="Behance features"><div class="sl">${p.seals.map(s=>`<div class="flag"><i class="fl ${s.c}"><b>${s.k}</b></i><div><span class="label">Featured in</span><strong>${s.t}</strong><em>${s.d}</em></div></div>`).join('')}</div><p class="small">Featured on Behance</p></section>`:''}
  ${sets}
  ${p.views&&!p.concept?`<div class="also"><span class="label">More from this project</span><div>${p.type.filter(t=>t!==(focus||B)).map(t=>`<a class="pill" href="#p-${p.id}--${slug(t)}">${t}</a>`).join('')}</div></div>`:''}
  <div class="next"><span class="label">Next project</span><a href="#p-${nx.id}">${nx.title} &rarr;</a></div>`;
  view.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.j).scrollIntoView({behavior:rm()?'auto':'smooth'}));
  view.querySelectorAll('.mails').forEach(m=>m.querySelectorAll('.mtog button').forEach(b=>b.onclick=()=>{m.dataset.v=b.dataset.v;m.querySelectorAll('.mtog button').forEach(x=>x.setAttribute('aria-pressed',x===b));m.querySelectorAll('.mdev').forEach(d=>d.scrollTop=0)}));
  view.querySelectorAll('button[data-i]').forEach(b=>b.onclick=()=>openLB(all,+b.dataset.i,p.title));
  view.querySelectorAll('.rowset img').forEach(im=>{const f=()=>{const r=im.naturalHeight/im.naturalWidth;im.classList.add(r>1.4?'tall':r>1?'mid':'wide');im.style.maxHeight=im.naturalHeight+'px';};im.complete&&im.naturalWidth?f():im.addEventListener('load',f);});
  view.querySelectorAll('.story').forEach(storyRun);
  view.querySelectorAll('.pdp').forEach(d=>{const m=d.querySelector('.pm'),im=m.querySelector('img');d.querySelectorAll('.pt button').forEach(b=>b.onclick=()=>{im.src=b.querySelector('img').src;im.alt=b.querySelector('img').alt;m.dataset.i=b.dataset.n;d.querySelectorAll('.pt button').forEach(x=>x.setAttribute('aria-pressed',x===b))})});
  view.querySelectorAll('.gal').forEach(g=>{
    const t=g.querySelector('.gtrack'),pv=g.querySelector('.gp'),nv=g.querySelector('.gn'),ct=g.querySelector('.gcount');
    const n=t.children.length, gap=14;
    const upd=()=>{const w=t.children[0].getBoundingClientRect().width+gap;const vis=Math.max(1,Math.round(t.clientWidth/w));const first=Math.round(t.scrollLeft/w)+1;ct.textContent=vis>1?`${first}–${Math.min(n,first+vis-1)} of ${n}`:`${first} of ${n}`;pv.disabled=t.scrollLeft<4;nv.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4;const th=g.querySelector('.gprog i');th.style.width=(t.clientWidth/t.scrollWidth*100)+'%';th.style.left=(t.scrollLeft/t.scrollWidth*100)+'%';};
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
