const summaryEvidence={
 ns0:['Nestlé · Annual Review 2025','Sales, employees and factories by geographic area','121 factories in the Americas, 123 in Asia, Oceania and Africa, and 91 in Europe. Together these make 335.',true],
 hsq0:['Hershey · 2025 slavery and human trafficking statement','Owned and leased manufacturing plants','Hershey reports 23 active plants in six countries. Its sourcing program lists co-manufacturers and co-packers separately.'],
 hs0:['Hershey · FY 2025 Form 10-K','Manufacturing capacity','About 74% of production capacity is in the United States. This is a share of capacity, not of plant count.',true,'https://companiesmarketcap.com/hershey-company/sec-reports-10k/0001628280-26-008586/'],
 pep0:['PepsiCo · 2025 SASB index','Number of production facilities · FB-PF-000.B','PepsiCo counted 285 company-owned manufacturing sites at year-end 2025. Independent franchise bottlers are not company property.',true],
 ul0:['Unilever · Sustainability Statement 2025','Business activities and scope','The continuing businesses report more than 190 manufacturing sites worldwide. The separated Ice Cream business is outside this count.'],
 dn25:['Danone · 2025 Universal Registration Document','Production sites and equipment · page 18','Danone had 151 production sites at 31 December 2025. The report describes a more concentrated network for Specialised Nutrition.'],
 md0:['Mondelēz · FY 2025 Form 10-K','Item 2 · Properties','The 145 principal manufacturing facilities include 61 in Europe, 48 in Asia, the Middle East and Africa, 20 in North America and 16 in Latin America. The table lists warehouses separately.',true,'https://companiesmarketcap.com/mondelez/sec-reports-10k/0001628280-26-005345/'],
 pg0:['Procter & Gamble · FY 2026 Form 10-K','Item 2 · Properties','P&G reports 24 US manufacturing sites and 72 in other countries. Many sites manufacture products for more than one business.',true,'https://companiesmarketcap.com/procter-and-gamble/sec-reports-10k/0000080424-26-000103/'],
 mars0:['Mars · Kellanova transaction announcement','8 December 2025 · Exhibit 99.1','The announcement describes 80 production facilities for the combined Snacking business. This figure does not include the entire Mars group.',true,'https://markets.financialcontent.com/pennwell.oilgasjournal/article/bizwire-2025-12-8-mars-receives-final-regulatory-approval-and-moves-to-close-acquisition-of-kellanova'],
 gm0:['General Mills · FY 2026 Form 10-K','Item 2 · Properties','General Mills operated 41 food production facilities at 31 May 2026. Of these, 27 were in the United States.',true,'https://stocklight.com/stocks/us/nyse-gis/general-mills/annual-reports/nyse-gis-2026-10K-261144715.pdf'],
 ns1:['Nestlé · Investor overview','Manufacturing reach','The investor overview identifies 75 countries with factories. This is different from the number of markets where Nestlé sells products.',true],
 jobWorth:['Danone · Fort Worth, Texas','Business Unit Leader · Manufacturing','The role describes an on-site yogurt manufacturing facility. This job description is dated evidence of production, not proof of the plant’s distribution radius.'],
 jobHaps:['Danone · Haps, Netherlands','Project Engineer Packaging · Manufacturing','Danone identifies Haps as an early-life nutrition factory producing infant milk formula for China and other markets. Job listings can expire.'],
 md1:['Mondelēz · Germany and Austria','Lörrach production profile','The Milka chocolate plant in Lörrach exports to more than 50 countries. A single plant can serve many markets.'],
 ul1:['Unilever · Supply chain technology','2026 · Pondicherry home care','The site produces three times as many product variants without additional space. This is product variety, not a tripling of output.'],
 pep1:['PepsiCo · FY 2025 modern slavery statement','Operations and business partners','The statement distinguishes authorised bottlers from contract manufacturers. Bottling rights and co-manufacturing agreements are different arrangements.'],
 pep4:['Varun Beverages · Q3 2026 presentation','Company overview','Varun describes its PepsiCo franchise relationship and its production and distribution of beverages. Its sites are not automatically PepsiCo-owned.'],
 gm2:['Petfood Industry · General Mills','Blue Buffalo capacity constraints · FY 2023 first quarter','Management described plans to use additional co-packing capacity for treats while expanding in-house dry-food production. This is a historical example, not a current spending estimate.',true],
 hco0:['Hershey · Weaver Popcorn announcement','2023 · acquisition of manufacturing assets','Hershey announced plans to acquire two manufacturing facilities from its existing SkinnyPop co-manufacturer. The transaction adviser separately confirms completion.',true,'https://hl.com/about-us/transactions/houlihan-lokey-advises-the-hershey-company/'],
 hco1:['Houlihan Lokey · Hershey and Weaver','Transaction completion','The adviser confirms that Hershey acquired manufacturing facilities from Weaver Popcorn Manufacturing. The deal closed on 16 July 2023.']
};
function noteButton(k,label){
 return '<button type="button" class="noteTap" data-note="'+k+'" aria-haspopup="dialog" aria-label="Evidence: '+esc(summaryEvidence[k][0])+'">'+label+'</button>'
}
function noteGroup(ids){return '<span class="noteGroup">'+ids.map((id,i)=>noteButton(id,'['+(i+1)+']')).join('')+'</span>'}
document.addEventListener('click',ev=>{
 const k=ev.target.closest('[data-note]')?.dataset.note;
 if(!k)return;
 const [name,part,body,restricted,copy]=summaryEvidence[k],url=sources[k][0];
 const ext=(href,title)=>'<a class="outNote" href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+' ↗</a>';
 $('#modalbody').innerHTML=headerlabel('SOURCE NOTE · 16 DEC 2026')+'<h2 id="noteTitle">'+esc(name)+'</h2><strong>'+esc(part)+'</strong><p>'+esc(body)+'</p>'+(restricted?'<p class="small">The publisher may restrict automated access. This note summarises the verified source.</p>':'')+(copy?ext(copy,k==='hco0'?'Transaction confirmation':'Alternate copy'):'')+ext(url,'Original · '+new URL(url).hostname.replace(/^www\./,''));
 $('#modal').showModal();$('#modal').scrollTop=0;
});
