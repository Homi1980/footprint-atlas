/* Sourcing tab: key ingredients, packaging and procurement leadership. Every claim has its own evidence note. */
(function(){
const U={
 ns0:'https://www.nestle.com/sites/default/files/2026-02/annual-review-2025-en.pdf',
 nsr:'https://www.srmtoday.com/nestle-builds-supply-chain-options-as-climate-and-geopolitical-risks-persist/',
 nsc:'https://www.confectionerynews.com/Article/2026/11/17/nestle-cpo-on-building-resilient-ingredient-supply-chains/',
 nsd:'https://www.businessdesk.co.nz/primary-sector/get-with-the-programme-or-get-dropped-nestle-tells-dairy-suppliers/BZAR477UZNA2BBQR3EHV6EVT7U/',
 nsk:'https://www.kearney.com/industry/consumer-retail/article/purchasing-becomes-a-designer',
 pg10:'https://www.sec.gov/Archives/edgar/data/80424/000008042426000103/pg-20260630.htm',
 pgm:'https://assets.ctfassets.net/oggad6svuzkv/4KWKAuS9rN99LuE4IXehI1/f78ede52f3009b30e62edf21e41447b1/P_G_Data___Metrics_Report_2026_Accessible_FA5.pdf',
 pgs:'https://assets.ctfassets.net/oggad6svuzkv/7IuctPI5F6Jb6yfz4l2CaU/dfabea4ce8892973684bba6169d46e76/P_G_Citizenship_Report_Summary_2026_Accessible_FA5.pdf',
 pgi:'https://www.pgchemicals.com/news/executive-perspective/may-2026-meet-pgs-new-chief-purchasing-officer-a-conversation-with-erik-roberts',
 pgd:'https://www.supplychaindive.com/news/how-non-food-cpgs-are-reworking-supply-chains-to-absorb-rising-costs/876040/',
 ul:'https://www.unilever.com/files/unilever-sustainability-statement.pdf',
 uli:'https://www.unilever.com/news/news-search/2023/meet-the-leader-willem-uijen/',
 ulv:'https://vespertool.com/blog/strong-source-willem-uijen-unilever/',
 gm10:'https://www.sec.gov/Archives/edgar/data/0000040704/000162828026046466/gis-20260531.htm',
 gmp:'https://www.sec.gov/Archives/edgar/data/40704/000162828026056619/gis2026_courtesy-pdfa.pdf',
 gmr:'https://edge.sitecorecloud.io/generalmill1621-cmsplatforme170-production28a1-f426/media/Project/GMI/Corporate/corporate-common/Files/About-Us/Commitments/2026-Global-Responsibility-Report-FY25_updated-links.pdf',
 gmg:'https://procurementmag.com/supply-chain-management/ai-transforming-general-mills-value-chain',
 gmk:'https://vespertool.com/blog/navigating-volatility-how-general-mills-tackles-commodity-risk-in-unpredictable-markets/',
 mars:'https://www.mars.com/sites/g/files/dfsbuz106/files/2026-06/MARS_SIGP_2025.pdf',
 mpi:'https://www.procurementheads.com/cpo-spotlight-amanda-davies/',
 mpf:'https://fooddigital.com/retail/performance-not-promises-at-mars-procurement',
 mpm:'https://procurementmag.com/news/the-procurement-interview-amanda-davies-mars',
 hs10:'https://www.sec.gov/Archives/edgar/data/47111/000162828026008586/hsy-20251231.htm',
 hs24:'https://www.sec.gov/Archives/edgar/data/47111/000004711125000014/hsy-20241231.htm',
 hsr:'https://www.thehersheycompany.com/content/dam/hershey-corporate/documents/pdf/hershey-2025-responsible-business-report.pdf',
 hsd:'https://www.supplychaindive.com/news/hershey-cocoa-sourcing-resilience-price-shock/817044/',
 hsb:'https://www.confectionerynews.com/Article/2024/02/15/Hershey-s-Tricia-Brannigan-on-cocoa-sustainability-responsible-procurement-and-the-future-of-the-WCF/',
 md10:'https://www.sec.gov/Archives/edgar/data/0001103982/000162828026005345/mdlz-20251231.htm',
 mdg:'https://www.mondelezinternational.com/snacking-made-right/reporting-and-disclosure/goals-and-progress/',
 mdr:'https://ir.mondelezinternational.com/news-releases/news-release-details/mondelez-international-announces-2025-sustainability-milestones1/',
 mdc:'https://www.foodbusinessnews.net/articles/31061-mondelez-elevates-new-global-chief-procurement-officer',
 mdp:'https://procurementleaders.com/content/cpo-crunch-reducing-cost-complexity-mondelez-international',
 mdo:'https://www.podpage.com/omni-talk-retail-1/inside-the-global-cocoa-crisis-with-mondelezs-chief-cocoa-officer-cgf-2026/',
 pe10:'https://www.sec.gov/Archives/edgar/data/77476/000130817926000172/pep015012-ars.pdf',
 pei:'https://procurementmag.com/interviews/the-procurement-interview-marcelo-stefani-at-pepsico',
 pec:'https://cpostrategy.media/blog/executiveinsights/pepsico-leveraging-global-levers-the-procurement-strategy-transformation-underway-at-pepsico/',
 dn:'https://www.danone.com/content/dam/corp/global/danonecom/investors/en-all-publications/2026/registrationdocuments/urd2025.pdf',
 dnp:'https://procurementmag.com/articles/danones-key-to-effective-supplier-relationship-management',
 dna:'https://chrismarquis.substack.com/p/how-danone-is-bringing-regeneration',
 dnw:'https://reports.weforum.org/docs/WEF_First_Movers_Coalition_for_Food_2026.pdf',
 dnt:'https://procurementmag.com/top10/top-10-procurement-leaders-in-food-beverage'
};
const restricted=new Set(['ns0','pg10','gm10','gmp','hs10','hs24','md10','pe10','nsc']);
let n=0;
// F(url key, publisher, section, summary) -> evidence key
function F(u,pub,part,body){const k='sc'+(++n);sources[k]=[U[u],pub+' · '+part];summaryEvidence[k]=[pub,part,body,restricted.has(u)];return k}
const T=(txt,key)=>({t:txt,k:key});
const D={
ns:{
 lead:'Dairy, coffee and cocoa sit at the centre of a 335-factory network. Nestlé reports regenerative sourcing as a share of key-ingredient volume.',
 ing:[
  T('27.6% of key ingredients came from farmers adopting regenerative agriculture in 2025, against a target of 20% by 2025.',F('ns0','Nestlé · Annual Review 2025','Regenerative agriculture KPI','Nestlé reports 27.6% of key ingredients sourced from farmers adopting regenerative agriculture practices. The stated goal for 2025 was 20% of volumes. The report does not give a tonnage.')),
  T('Its deforestation-free goal covers meat, palm oil, pulp and paper, soy, sugar, cocoa and coffee primary supply chains.',F('ns0','Nestlé · Annual Review 2025','Packaging and deforestation targets','The review lists seven primary supply chains in the 100% assessed deforestation-free goal: meat, palm oil, pulp and paper, soy, sugar, cocoa and coffee.')),
  T('96.2% of cocoa came through the Nestlé Cocoa Plan in 2025, according to trade press.',F('nsr','SRM Today','Nestlé supply chain options','SRM Today reports that 96.2% of Nestlé cocoa came through the Nestlé Cocoa Plan in 2025. This is a trade press figure, not read in the company report.')),
  T('Dairy suppliers that fail to decarbonise and follow the Dairy Plan face exit from the supplier base.',F('nsd','BusinessDesk NZ','Nestlé tells dairy suppliers','BusinessDesk reports that dairy suppliers who do not decarbonise under the Nestlé Dairy Plan will be exiting the supplier base.'))],
 pack:[
  T('The review lists packaging as a strategic design priority alongside product innovation. It gives no recycled-content percentage in the extract reviewed.',F('ns0','Nestlé · Annual Review 2025','Packaging','The annual review describes superior packaging design and functionality as part of its growth model. No recycled-content percentage was extracted from it for this tab.'))],
 cpo:{who:'Jacob Busk Nielsen',role:'SVP, Chief Procurement Officer and CEO of Nestrade',pts:[
  T('Calls the environment structurally volatile and builds resilience through several sourcing options, pre-qualified alternative suppliers and flexible logistics for the highest-risk ingredients.',F('nsc','ConfectioneryNews','17 Nov 2026 interview','Nielsen describes a structurally volatile environment. Nestlé responds with multiple sourcing options, pre-qualified alternative suppliers and flexible logistics, focused on the highest-risk ingredients.')),
  T('Eric Gorlier, head of raw materials and sustainability procurement, describes moving from buying input to designing resilient supply chains.',F('nsk','Kearney','Purchasing becomes a designer','Kearney describes Nestlé raw materials procurement as designing resilient supply chains rather than only buying inputs, with dual-speed procurement.'))]},
 gap:'Packaging recycled-content figures were not extracted. Cocoa share comes from trade press.'},
pg:{
 lead:'P&G buys almost all raw and packaging materials from third parties. Its exposure is concentrated in resins and pulp, with palm oil in beauty and home care.',
 ing:[
  T('Almost all raw and packaging materials are bought from third parties, some from single-source suppliers.',F('pg10','Procter & Gamble · FY2026 Form 10-K','Sources and availability of materials','P&G states that almost all raw and packaging materials are purchased from third parties, some of whom are single-source suppliers. It produces some chemicals itself.')),
  T('Named exposures are oil-derived resins and paper-based pulp.',F('pg10','Procter & Gamble · FY2026 Form 10-K','Commodities and supply chain','The 10-K names oil-derived materials such as resins and paper-based materials such as pulp as significant commodity exposures.')),
  T('100% of palm oil in P&G brands is RSPO certified and 100% of wood pulp is third-party certified, as of FY2025.',F('pgs','P&G · FY2025 Citizenship Summary','Responsible sourcing','P&G reports it maintained 100% RSPO certification for palm oil in its brands and 100% third-party certified wood pulp in FY2025.'))],
 pack:[
  T('Virgin petroleum plastic in consumer packaging fell 24% per unit against a 50% goal (2018 baseline).',F('pgm','P&G · FY2025 Data and Metrics Report','Packaging design','P&G reports a 24% per-unit reduction in virgin petroleum plastic in consumer packaging against its 50% goal, versus a 2018 baseline.')),
  T('80% of consumer packaging is designed to be recyclable or reusable. Over 99% of paper packaging fibre was recycled or third-party certified.',F('pgs','P&G · FY2025 Citizenship Summary','Progress at a glance','P&G reports 80% of consumer packaging is designed to be recyclable or reusable, and more than 99% of paper packaging fibre was recycled or third-party certified.'))],
 cpo:{who:'Erik Roberts',role:'Chief Purchasing Officer from 2026, previously led P&G Chemicals',pts:[
  T('Frames procurement as a continuous engine of business growth, with a focus on superior performance, lifecycle sustainability and value across the supply chain.',F('pgi','P&G Chemicals','May 2026 interview with Erik Roberts','Roberts describes procurement as a continuous engine of business growth, built on performance, true lifecycle sustainability and value creation across the supply chain.')),
  T('Is building sourcing flexibility and shorter, more efficient supply chains, and favours moving early on new supply chains.',F('pgd','Supply Chain Dive','Non-food CPGs rework supply chains','Supply Chain Dive reports P&G building sourcing flexibility and shorter supply chains to absorb cost pressure.'))]},
 gap:'Recycled-resin content was not extracted. Beauty and home-care chemistry inputs are described only at category level.'},
ul:{
 lead:'Unilever buys across a broad crop and chemicals basket. Its reports focus on five forest-risk commodities and on virgin plastic.',
 ing:[
  T('Key crops include cereals, cocoa, coconut oil, dairy, palm oil, paper and board, rapeseed oil, soy oil, sugar, tea, vanilla and vegetables.',F('ul','Unilever · Sustainability Statement 2025','Key crops','The statement lists these key crops in its raw materials sourcing disclosures.')),
  T('In 2025 more than 95% of purchase volumes of palm oil, paper and board, tea, soy and cocoa were deforestation-free.',F('ul','Unilever · Sustainability Statement 2025','Deforestation-free sourcing','Unilever reports it exceeded 95% of purchase volumes of palm oil, paper and board, tea, soy and cocoa as deforestation-free in 2025.')),
  T('Palm oil is described as the most material forest-risk commodity in its supply chain.',F('ul','Unilever · Sustainability Statement 2025','Forest-risk commodities','Unilever states that palm oil is the most material forest-risk commodity in its supply chain.'))],
 pack:[
  T('Virgin plastic use fell 29% versus 2019, mainly through post-consumer recycled plastic.',F('ul','Unilever · Sustainability Statement 2025','Plastic packaging','Unilever reports a 29% reduction in virgin plastic in packaging versus a 2019 baseline in 2025, driven mainly by post-consumer recycled plastic.')),
  T('57% of plastic packaging was reported as reusable, recyclable or compostable.',F('ul','Unilever · Sustainability Statement 2025','Plastic packaging','Unilever reports 57% of its plastic packaging as reusable, recyclable or compostable.'))],
 cpo:{who:'Willem Uijen',role:'Chief Procurement Officer from 2022 per a 2023 profile. Check the current role before citing.',pts:[
  T('Treats competitive buying as the fund for brand investment, and notes most emissions sit in materials bought, not in own operations.',F('uli','Unilever','2023 Meet the Leader: Willem Uijen','Uijen describes procurement as a source of funding for brand investment and notes that the majority of greenhouse gas emissions sit in materials bought rather than own operations.')),
  T('Reviews top commodities weekly through a commodity risk team and works from a pricing horizon.',F('ulv','Vesper','Strong Source podcast with Willem Uijen','The Vesper summary describes weekly review of top commodities by a commodity risk management team and a pricing horizon approach.'))]},
 gap:'The CPO interviews date from 2022-23. Ice Cream separation changes the commodity mix.'},
gm:{
 lead:'General Mills is grain, dairy and oils heavy, and it hedges these through derivatives. Its sustainability reporting centres on regenerative acres.',
 ing:[
  T('Principal raw materials are wheat, oats and corn, meat, vegetable oils, sugar, vegetables, fruit and nuts.',F('gm10','General Mills · FY2026 Form 10-K','Raw materials, ingredients and packaging','The 10-K lists grains (wheat, oats and corn), meat, vegetable oils, sugar, vegetables, fruits, nuts and other agricultural products as principal raw materials.')),
  T('Derivatives cover grains, soybean oil, dairy, natural gas and diesel, alongside long-term supplier contracts.',F('gm10','General Mills · FY2026 Form 10-K','Commodity price risk','The 10-K describes derivatives for principal ingredient and energy costs, including grains, soybean oil, dairy, natural gas and diesel, plus purchase orders and long-term supplier contracts.')),
  T('More than 800,000 acres are engaged in regenerative programmes against a 1 million acre goal for 2030. Acreage is annual, not cumulative.',F('gmp','General Mills · 2026 proxy statement','Regenerative agriculture','General Mills reports more than 800,000 acres engaged in programmes to advance regenerative agriculture against a goal of 1 million acres by 2030. Acreage counts enrolment in the year.'))],
 pack:[
  T('Uses substantial carton board, corrugated, plastic and metal packaging.',F('gm10','General Mills · FY2026 Form 10-K','Raw materials, ingredients and packaging','The 10-K states substantial use of carton board, corrugated, plastic and metal packaging materials.')),
  T('Targets 100% recyclable or reusable packaging by weight by 2030. A current progress percentage was not extracted.',F('gmr','General Mills · FY25 Global Responsibility Report','Packaging commitment','Search extracts of the report state a goal for General Mills brands to design 100% of packaging to be recyclable or reusable by 2030 by weight.'))],
 cpo:{who:'Michael Hourihan',role:'Chief Procurement and Global Sustainability Officer since June 2025. No public CPO interview found.',pts:[
  T('Chief Supply Chain Officer Paul Gallagher says procurement models the gap between what it pays and what ingredients or packaging should cost.',F('gmg','Procurement Magazine','General Mills digital supply chain','Gallagher says procurement uses enhanced datasets to develop models that identify the gap between what General Mills pays and what ingredients or packaging materials should cost.')),
  T('Commodity risk lead Kendra Rhodes describes a shift from complex derivatives to simpler hedging, backed by market intelligence.',F('gmk','Vesper','Strong Source podcast with Kendra Rhodes','Vesper summarises General Mills commodity risk work: analysts cover grains, oils, softs, packaging and freight, and help buyers shape coverage strategies.'))]},
 gap:'No interview with the CPO was found. The perspective shown is from supply chain and commodity risk leaders.'},
mars:{
 lead:'Mars is private, so its sourcing disclosure comes from the Sustainability in a Generation Plan. Cocoa, palm, dairy and sugar lead the narrative.',
 ing:[
  T('98% of cocoa was deforestation and conversion free in 2025, under Mars responsibly sourced cocoa specifications.',F('mars','Mars · Sustainability in a Generation Plan 2025','Cocoa','Mars reports sourcing 98% deforestation and conversion free cocoa in 2025, in compliance with its Responsibly Sourced Cocoa specifications.')),
  T('Its deforestation work covers beef, cocoa, palm oil, pulp and paper and soy. The palm oil figure is marked as forthcoming.',F('mars','Mars · Sustainability in a Generation Plan 2025','Forest-risk commodities','The plan lists beef, cocoa, palm oil, pulp and paper and soy as focus supply chains and shows palm disclosure as forthcoming.')),
  T('Chief officer Amanda Davies names cocoa, dairy and sugar as key supplier categories, and oversees more than 15,000 suppliers.',F('mpi','Procurement Heads','CPO spotlight: Amanda Davies','Davies oversees the environmental impact of more than 15,000 suppliers and names cocoa, dairy and sugar among categories where she asks partners for solutions on quality, service, price and planet impact.'))],
 pack:[
  T('Virgin plastic fell 5.9% in 2025 against a 2019 baseline. 67.6% of consumer-facing packaging is designed to be reusable, recyclable or compostable.',F('mars','Mars · Sustainability in a Generation Plan 2025','Packaging','Mars reports a 5.9% reduction in virgin plastic versus 2019 and 67.6% of consumer-facing packaging designed to be reusable, recyclable or compostable.')),
  T('18,721 tons of recycled content were incorporated, which Mars states as 9.2% by weight of post-consumer recycled resin in its portfolio.',F('mars','Mars · Sustainability in a Generation Plan 2025','Recycled content','Mars reports 18,721 tons of recycled content incorporated, stated as 9.2% by weight of post-consumer recycled resin in the portfolio.'))],
 cpo:{who:'Amanda Davies',role:'Chief R&D, Procurement and Sustainability Officer, Mars Snacking',pts:[
  T('Combines procurement with sustainability because most impact sits in the extended supply chain, and describes strategic intimacy and collaborative advantage with suppliers.',F('mpf','Food Digital','April 2024 interview with Amanda Davies','Davies says Mars builds trust through strategic intimacy and collaborative advantage with suppliers, and that procurement supports resilience, carbon and cost.')),
  T('States that 95% of the carbon footprint sits outside direct control, so supplier engagement is central.',F('mpm','Procurement Magazine','The Procurement Interview: Amanda Davies','Procurement Magazine reports that 95% of the Mars carbon footprint sits outside its direct control, and Davies embeds sustainability in procurement decisions.'))]},
 gap:'Mars is private. Figures are from its own plan and may cover Mars Snacking or group scope as stated there.'},
hs:{
 lead:'Cocoa is the dominant input. Hershey buys cocoa products from third parties, with a Swiss trading company running procurement and price risk.',
 ing:[
  T('Cocoa products are the most significant raw materials, bought from third-party suppliers. West Africa grows about 70% of world cocoa.',F('hs10','Hershey · FY2025 Form 10-K','Raw materials','Hershey states cocoa products are the most significant raw materials and are purchased from third-party suppliers. West Africa accounts for approximately 70% of world cocoa bean supply.')),
  T('A trading company in Switzerland handles cocoa procurement, price risk management and sustainable sourcing oversight.',F('hs24','Hershey · FY2024 Form 10-K','Cocoa procurement','The FY2024 10-K states that the Swiss trading company performs all aspects of cocoa procurement, including price risk, physical supply and sustainable sourcing oversight.')),
  T('Origins are widening beyond Côte d\'Ivoire and Ghana to Ecuador and Brazil. Hedging and cocoa alternatives are part of the plan.',F('hsd','Supply Chain Dive','Hershey cocoa sourcing resilience','Chief Supply Chain Officer Jason Reiman told investors that Hershey is growing cocoa supply from other origins such as Ecuador and Brazil, using hedging, and evaluating cocoa alternatives.'))],
 pack:[
  T('The responsible business report sets a goal of 100% of plastic packaging designed to be recyclable. Current progress was not confirmed.',F('hsr','Hershey · 2025 Responsible Business Report','Packaging goal','The report lists a goal of 100% of plastic packaging designed to be recyclable. The progress value in the table was not read with confidence, so it is not shown.')),
  T('Packaging and raw material availability are named input-cost risks in the 10-K.',F('hs10','Hershey · FY2025 Form 10-K','Risk factors','The 10-K names unavailability of raw or packaging materials and higher packaging costs as risks.'))],
 cpo:{who:'Tricia Brannigan',role:'Chief Procurement Officer in 2024 interviews. Check the current role.',pts:[
  T('Says the farmer is central to the cocoa strategy and that a basket of commodities lets Hershey mitigate risk across the portfolio.',F('hsb','ConfectioneryNews','Feb 2024 interview with Tricia Brannigan','Brannigan says the farmer is central to Hershey\'s cocoa strategy, and that the commodities basket of cocoa, sugar and others allows risk mitigation across the portfolio.')),
  T('Chief Supply Chain Officer Jason Reiman sequences resilience first, then agility, and calls cocoa a competitive advantage.',F('hsd','Supply Chain Dive','Hershey Investor Day 2026','Reiman said that once Hershey has a resilient supply network it can turn to an agile network, and described cocoa capabilities as a competitive advantage.'))]},
 gap:'The recyclable plastic progress value was not confirmed. Brannigan interviews date from 2024.'},
md:{
 lead:'Mondelēz buys cocoa, dairy, wheat, oils and sugar at large scale, and ties them to named programmes with reported coverage.',
 ing:[
  T('Commodities include cocoa, dairy, wheat, edible oils, sugar and other sweeteners, flavourings and nuts.',F('md10','Mondelēz · FY2025 Form 10-K','Raw materials and packaging','The 10-K lists cocoa, dairy, wheat, edible oils, sugar and other sweeteners, flavouring agents and nuts as large-volume purchases.')),
  T('About 100% of cocoa volume for chocolate brands came through Cocoa Life in 2025, on a mass balance basis, with 257,000 registered farmers.',F('mdr','Mondelēz · 2025 sustainability milestones','Cocoa Life','Mondelēz reports about 100% of cocoa volume for its chocolate brands sourced through Cocoa Life in 2025, with more than 257,000 registered farmers. The measure uses mass balance.')),
  T('100% of palm oil is RSPO certified through segregated, mass balance and book and claim routes. 65% of dairy came from suppliers with formal animal welfare standards.',F('mdg','Mondelēz · Goals and progress','More sustainable ingredients','Mondelēz reports 100% RSPO-certified palm across segregated, mass balance and book and claim, and 65% of dairy supply from suppliers with formal animal welfare standards.'))],
 pack:[
  T('96% of packaging is designed to be recyclable. Recycled plastic content is 3.7% against a 5% target for 2030.',F('mdg','Mondelēz · Goals and progress','More sustainable packaging','Mondelēz reports 96% recyclable design against a goal of about 98% by 2030, and 3.7% recycled plastic content against a 5% target by 2030.')),
  T('Virgin plastic is down 11.5% versus 2020, and rigid virgin plastic is down 8.4% against a 25% target.',F('mdg','Mondelēz · Goals and progress','More sustainable packaging','Mondelēz reports an 11.5% reduction in overall virgin plastic versus 2020 and an 8.4% reduction in rigid virgin plastic against a 25% goal by 2030.'))],
 cpo:{who:'Zakaria Dahkoun',role:'Chief Procurement Officer from 1 August 2026, previously SVP cocoa enterprise',pts:[
  T('His predecessor Thomas Gaengler rationalised suppliers, simplified materials and specifications, and dual-sourced critical materials.',F('mdp','Procurement Leaders','CPO Crunch: reducing cost and complexity at Mondelēz','Procurement Leaders describes Mondelēz procurement under Gaengler as reducing complexity through supplier rationalisation, simpler materials and standard specifications, with multi-sourcing of critical materials.')),
  T('Chief Cocoa Officer Darren O\'Brien is diversifying cocoa origins beyond West Africa, including Ecuador, with recipe flexibility.',F('mdo','Omni Talk Retail','Global cocoa crisis with Mondelēz','The podcast summary describes the Mondelēz Chief Cocoa Officer diversifying cocoa origins beyond West Africa and building recipe flexibility.')),
  T('Zakaria Dahkoun was named CPO after leading the cocoa enterprise.',F('mdc','Food Business News','Mondelēz elevates new global CPO','Food Business News reports Zakaria Dahkoun became global CPO on 1 August 2026, after serving as SVP of the cocoa enterprise.'))]},
 gap:'Cocoa Life coverage is a mass balance figure, not physical traceability to each bar.'},
pep:{
 lead:'PepsiCo buys a broad agricultural basket, much of it on the open market, and manages risk with multiple origins and derivatives.',
 ing:[
  T('Principal ingredients include corn, flour, oats, potatoes, raw milk, rice, sugar, vegetable oils, wheat, cocoa products and nuts.',F('pe10','PepsiCo · 2025 Annual Report','Ingredients and raw materials','The annual report lists these principal ingredients, among others, for beverage and convenient food products.')),
  T('Many ingredients are bought on the open market, with risk managed through fixed-price contracts, purchase orders and derivatives.',F('pe10','PepsiCo · 2025 Annual Report','Sourcing risk','PepsiCo states many ingredients, raw materials and commodities are purchased in the open market and managed through fixed-price contracts, purchase orders, pricing agreements and derivatives.')),
  T('Supply risk is reduced by buying from several geographies and suppliers, with a supplier-led sustainable farming initiative.',F('pe10','PepsiCo · 2025 Annual Report','Supply risk','PepsiCo states that supply risk for certain materials is mitigated through purchases from multiple geographies and suppliers, and that it invests in sustainable farming practices by suppliers.'))],
 pack:[
  T('Key packaging materials are plastic resin (PET, polyethylene and polypropylene), aluminium, glass, closures, cardboard and paperboard.',F('pe10','PepsiCo · 2025 Annual Report','Packaging','The annual report names plastic resin, including PET, polyethylene and polypropylene, aluminium, glass, closures, cardboard and paperboard cartons as key packaging materials.'))],
 cpo:{who:'Marcelo Stefani',role:'Global Chief Procurement Officer since 2023',pts:[
  T('Moved from localised to global negotiation around four pillars, including global portfolios and commodities, and sustainability and innovation.',F('pec','CPOstrategy','PepsiCo global levers','CPOstrategy describes a shift from localised to global negotiation with four pillars, including global portfolios and commodities and sustainability and innovation.')),
  T('Aims to be a customer of choice and writes sustainability targets into supplier agreements under pep+.',F('pei','Procurement Magazine','The Procurement Interview: Marcelo Stefani','Stefani describes a customer of choice approach, and procurement working with the sustainability office, with sustainability targets in agreements under pep+.'))]},
 gap:'Recycled-content and farm programme percentages were not extracted from the annual report.'},
dn:{
 lead:'Milk is Danone\'s largest purchase and its largest emissions source, so farm contracts and regenerative programmes drive sourcing.',
 ing:[
  T('Milk is about 36% of Danone\'s GHG emissions (2020 baseline). Dairy ingredients and raw materials are about 18% and 10%.',F('dn','Danone · 2025 Universal Registration Document','Agriculture','The URD states milk is around 36% of Danone GHG emissions on a 2020 baseline, with dairy ingredients around 18% and raw materials around 10%.')),
  T('Farm carbon tools cover 91.0% of direct milk collection volumes in 20 countries.',F('dn','Danone · 2025 Universal Registration Document','Milk programmes','The URD states farm carbon assessment tools are deployed across 20 countries and cover 91.0% of direct milk collection volumes from farms.')),
  T('About 60,000 farmers sell Danone milk. A Danone leader describes buying direct from farms in France, the US, Mexico and Brazil.',F('dna','Journey to Regeneration','Chris Adamo of Danone','Adamo, who says he is not a procurement professional, describes about 60,000 farmers selling milk to Danone across almost 20 countries, with direct purchasing in markets such as France, the US, Mexico and Brazil.')),
  T('Three to five year dairy contracts factor production costs into the milk price.',F('dnw','World Economic Forum','First Movers Coalition for Food 2026','The WEF paper reports Danone signs three to five year contracts with dairy farmers that factor production costs into the price of milk.'))],
 pack:[
  T('Virgin plastic packaging fell 17.7% in 2025 versus 2019, against a 2030 goal of 17.0%.',F('dn','Danone · 2025 Universal Registration Document','Circular packaging','The URD reports a 17.7% reduction in virgin plastic packaging in 2025 versus 2019. The 2030 goal is shown as a 17.0% reduction.'))],
 cpo:{who:'Jean-Yves Krummenacher',role:'Global CPO from Nov 2020 to Aug 2026, now at Danone DACH. Successor not verified.',pts:[
  T('Said sustainability sits at the heart of sourcing strategy, with procurement the driving force, and secures safety, quality and service first.',F('dnp','Procurement Magazine','Danone supplier relationship management','Krummenacher says Danone secures the basics of safety, quality and service levels, and that sustainability sits at the heart of its sourcing strategy, with procurement the driving force.')),
  T('Danone describes a Partner for Growth programme with suppliers, covering emerging science, capacity creation, cost and sustainability.',F('dnp','Procurement Magazine','Partner for Growth','The article lists Partner for Growth pillars including emerging science and technology and precision capacity creation, with cost competitiveness and sustainability referenced in related coverage.'))]},
 gap:'The 2022 Danone registration document described a combined procurement and cycles role. The current CPO was not verified.'}
};
const lens={ns:'Dairy, coffee, cocoa',pg:'Resins, pulp, palm',ul:'Palm, cocoa, dairy, oils',gm:'Grains, dairy, oils',mars:'Cocoa, dairy, sugar',hs:'Cocoa',md:'Cocoa, dairy, wheat',pep:'Corn, potatoes, oats, PET',dn:'Milk'};
const head={ns:'27.6% regenerative key ingredients',pg:'100% certified palm and pulp',ul:'>95% deforestation-free (5 crops)',gm:'800,000+ regenerative acres',mars:'98% DCF cocoa',hs:'Cocoa is the most significant input',md:'~100% cocoa via Cocoa Life',pep:'Principal ingredient list, no percentage',dn:'91.0% milk volume with farm carbon tools'};
const pk={ns:'No percentage extracted',pg:'-24% virgin petroleum plastic per unit',ul:'-29% virgin plastic',gm:'Goal only: 100% recyclable by 2030',mars:'-5.9% virgin plastic',hs:'Goal only: recyclable plastic',md:'3.7% recycled plastic',pep:'Materials named, no percentage',dn:'-17.7% virgin plastic'};
const model={ns:'Resilience through alternatives and farm data',pg:'Growth engine, flexible chemistry supply',ul:'Competitive buying funds brands',gm:'Hedging and should-cost models',mars:'Supplier partnership, fused with sustainability',hs:'Cocoa trading company, origin diversification',md:'Simplify, dual-source, diversify cocoa',pep:'Global negotiation, open-market buying',dn:'Direct farm contracts, three to five years'};
function list(items){return '<ul class="srcList">'+items.map(x=>'<li>'+esc(x.t)+' '+noteButton(x.k,'Source')+'</li>').join('')+'</ul>'}
window.sourcingView=function(){
 const d=D[active],f=firms[active];
 let h='<div class="sectiontitle"><div>'+headerlabel('SOURCING · '+esc(f.short.toUpperCase()))+'<h2>What '+esc(f.short)+' buys and how it buys it</h2></div></div>';
 h+='<p class="returnintro">'+esc(d.lead)+'</p>';
 h+='<div class="srcGrid"><section class="panel srcPanel">'+headerlabel('KEY INGREDIENTS')+'<h3>Ingredients and raw materials</h3>'+list(d.ing)+'</section><section class="panel srcPanel">'+headerlabel('PACKAGING')+'<h3>Packaging materials</h3>'+list(d.pack)+'</section></div>';
 h+='<section class="panel srcPanel srcCpo">'+headerlabel('PROCUREMENT LEADERSHIP')+'<h3>'+esc(d.cpo.who)+'</h3><p class="small">'+esc(d.cpo.role)+'</p>'+list(d.cpo.pts)+'</section>';
 h+='<p class="panel srcGap"><b>Coverage note.</b> '+esc(d.gap)+' Quotes and interviews are public statements, not audited disclosures. Percentages are as reported by each company or the cited publication, and definitions differ.</p>';
 h+='<section class="panel srcPanel">'+headerlabel('ACROSS NINE COMPANIES')+'<h3>Comparison</h3><div class="srcTable" role="table"><div class="srcRow srcHead" role="row"><span>Company</span><span>Input focus</span><span>Headline sourcing metric</span><span>Packaging metric</span><span>Procurement model</span></div>'+rank.map(k=>'<button class="srcRow '+(k===active?'on':'')+'" data-company="'+k+'" role="row"><b>'+esc(firms[k].short)+'</b><span>'+esc(lens[k])+'</span><span>'+esc(head[k])+'</span><span>'+esc(pk[k])+'</span><span>'+esc(model[k])+'</span></button>').join('')+'</div><p class="small">Select a row to switch company. Metrics use each company\'s own definition and year, so read them as signals, not a ranking.</p></section>';
 h+='<section class="panel srcPanel">'+headerlabel('ATLAS READING')+'<h3>What the pattern suggests</h3><ul class="srcList"><li>Confectioners such as Hershey, Mondelēz and Mars lead with cocoa, a concentrated and volatile input. Their procurement stories centre on origin diversification and farmer programmes.</li><li>Dairy-led groups such as Danone and Nestlé tie sourcing to farm contracts and emissions, because milk is the largest input and footprint source.</li><li>P&G\'s exposure is chemicals, resins and pulp. Its disclosure is about certification and recycled plastic, not farm programmes.</li><li>Mars, General Mills and Danone put sustainability in the procurement leader\'s title or scope. Mars states why: most impact sits in the extended supply chain.</li></ul><p class="small">This is analysis by the Atlas, drawn from the cited reports and interviews. It is not a company statement.</p></section>';
 return h}
})();
