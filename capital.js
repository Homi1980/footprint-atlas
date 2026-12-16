Object.assign(sources,{
 nsFS:['https://www.nestle.com/sites/default/files/2026-02/financial-statements-2025-en.pdf','Nestlé 2025 financial statements, note 8.1'],
 ulFS:['https://www.sec.gov/Archives/edgar/data/217410/000021741026000007/ul-20251231.htm','Unilever Form 20-F 2025, note 10A'],
 pepFS:['https://www.sec.gov/Archives/edgar/data/77476/000007747626000007/pep-20251227.htm','PepsiCo Form 10-K 2025, property and equipment'],
 hul26:['https://www.hul.co.in/files/annual-report-2025-26-single-page.pdf','Hindustan Unilever FY26 integrated report'],
 uk5:['https://www.unilever.co.uk/unilever-in-the-uk/','Unilever UK factories'],
 mx15:['https://www.pepsico.com.mx/noticias/press-release/programa-hecho-en-mexico','PepsiCo Alimentos México, June 2025'],
 pl5:['https://www.pepsicopoland.com/kim-jestesmy/o-pepsico','PepsiCo Poland production sites'],
 us38:['https://www.mars.com/news-and-stories/press-releases-statements/mars-invest-2-billion-us-manufacturing-through-2026','Mars US manufacturing announcement'],
 usDN:['https://careers.danone.com/us/en/about-usa.html','Danone US manufacturing facilities']
});
const regionData={
 ns:[true,'Nestlé groups Asia, Oceania and Africa together. Its three zones cover the full factory count.',[['Asia, Oceania & Africa',123],['Americas',121],['Europe',91]]],
 md:[true,'Principal manufacturing facilities only. Distribution centres and warehouses are excluded.',[['Europe',61],['Asia, Middle East & Africa',48],['North America',20],['Latin America',16]]],
 pg:[true,'P&G reports owned and operated sites in two groups. International covers 31 countries outside the US.',[['Outside the US',72],['United States',24]]],
 gm:[true,'General Mills groups Europe with Australia and reports Greater China separately. Canada includes one leased plant.',[['United States',27],['Europe & Australia',5],['Greater China',4],['Latin America & Mexico',3],['Canada',1],['Asia, Middle East & Africa',1]]],
 hs:[false,'The 10-K lists 12 principal US plants and two in Mexico. Adding two Canadian sites gives a North American minimum. The company also identifies Brazil, India and Malaysia as manufacturing countries. These are floors, not allocations of all 23 plants.',[['North America',16,'hs0','≥','hsq0'],['Asia',2,'hsq0','≥'],['South America',1,'hsq0','≥']]],
 ul:[false,'Country disclosures only. India covers owned factories in FY26. The UK reports factories separately. These numbers do not cover all of Asia or Europe.',[['Asia · India only',26,'hul26'],['Europe · UK only',5,'uk5']]],
 mars:[false,'The US and Australia disclosures cover multiple Mars businesses. They are not a breakdown of the 80 Snacking facilities and must not be subtracted from that figure.',[['North America · US only',38,'us38'],['Oceania · Australia only',7,'msuk0']]],
 dn:[false,'Danone reports 151 sites globally. These country disclosures cover only part of Europe and North America, not the full regions.',[['Europe · France only',13,'jobVol'],['North America · US only',10,'usDN','>']]],
 pep:[false,'Mexico covers PepsiCo Alimentos. Poland reports local production plants. These country figures do not reconcile to the worldwide owned-site count or include all independent bottlers.',[['North America · Mexico foods',15,'mx15'],['Europe · Poland only',5,'pl5']]]
};
function regionPanel(){
 const c=firms[active],[full,note,rows]=regionData[active],max=Math.max(...rows.map(r=>r[1]));
 return '<section class="panel regions"><div class="panelhead"><div><div class="sect">'+icon('globe')+'<h2>Factories by region</h2></div><div class="small">'+c.short+' · '+c.date+' footprint</div></div>'+locationSwitch()+'</div><div class="regionbody"><div class="regtop"><div><strong>'+esc(c.value)+'</strong> '+esc(c.basis)+' '+link(c.source,'Report')+'</div><span class="badge">'+(full?'Full split':'Partial coverage')+'</span></div>'+rows.map(([label,n,id,prefix,extra],i)=>'<div class="regrow"><span>'+label+'</span><div class="rail"><i style="width:'+n/max*100+'%"></i></div><b>'+(prefix||'')+n+'</b><span>'+(full?Math.round(n/c.n*100)+'%':refs([id,extra].filter(Boolean)))+'</span></div>').join('')+'<p class="regnote">'+note+'</p></div><div class="regfoot">'+(full?'Shares use the reported total. Rounding may affect the sum.':'Different reporting dates and scopes. Missing regions are unknown, not zero.')+' Map and List show examples only.</div></section>'
}
function locationSwitch(){return '<div class="switch" aria-label="Location view">'+['regions','map','list'].map((m,i)=>'<button data-layout="'+m+'" aria-pressed="'+(layout===m)+'" class="'+(layout===m?'active':'')+'">'+['Regions','Map','List'][i]+'</button>').join('')+'</div>'}
