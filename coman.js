Object.assign(sources,{
  hersheySustain:['https://www.thehersheycompany.com/content/dam/hershey-corporate/documents/pdf/hershey-2025-responsible-business-report.pdf','Hershey 2025 Responsible Business Report'],
  marsSustain:['https://www.mars.com/sites/g/files/dfsbuz106/files/2026-06/MARS_SIGP_2025.pdf','Mars 2025 Sustainable in a Generation Report'],
  marsHR:['https://www.mars.com/sites/g/files/dfsbuz106/files/2026-05/FY2025%20Mars%20Global%20HR%20Disclosure%20Final.pdf','Mars 2025 Human Rights Disclosure'],
  iTail:['https://market.sec.or.th/public/ipos/IPOSGetFile.aspx?TransID=443266&TransFileSeq=640','Independent market research for the i-Tail IPO, filed with the Thai SEC']
});
const comanCases={
 hs:[
  ['Dubai facility','Regional production · operator unnamed','Hershey identifies a local co-manufacturing facility serving the region but does not name its operator or disclose its volumes.','hs1'],
  ['Weaver Popcorn Manufacturing','SkinnyPop · two plants brought in-house, 2023','Hershey acquired the Bethlehem, Pennsylvania, and Whitestown, Indiana, operations from its popcorn co-manufacturer. This was an asset purchase, not the acquisition of all of Weaver.','hco0','hco1'],
  ['Pretzels Inc.','Dot’s pretzels · supplier acquired, 2021','Hershey acquired both the brand and its co-manufacturer. The deal brought pretzel-making expertise and plants in Bluffton and Plymouth, Indiana, and Lawrence, Kansas, into the network.','hs2','hs3']
 ],
 mars:[
  ['i-Tail Corporation','Petcare · documented OEM relationship','Independent market research filed for i-Tail’s 2022 IPO identifies Mars Petcare as a customer of its wet pet food and treats manufacturing business. The filing does not identify a Mars SKU, volume or current contract term.','iTail'],
  ['Unnamed protein-bar manufacturer','Mars and Snickers · 2016 UK launch','Mars confirmed the protein bars were contract-manufactured. The report names neither the producer nor a current agreement.','mscm1'],
  ['Crediton Dairy','Milk drinks · licensed production, 2014','Crediton made Mars Family Refuel and Galaxy chocolate milk under licence. Licence manufacturing is distinct from a contract to make a product for a fee.','msmilk'],
  ['TruFood Mfg.','KIND · before Mars acquired KIND North America','A court record documents KIND’s 2015 manufacturing agreement. Mars’s later acquisition does not establish that TruFood became or remains a Mars supplier.','msq0','mskind0']
 ]
};
function comanBox(k){
 const hs=k==='hs', name=hs?'Hershey':'Mars';
 const line=(label,content)=>'<div class="scopepoint"><strong>'+label+'</strong><p>'+content+'</p></div>';
 const audit=hs?[
   line('Carbon footprint','Co-manufacturers and co-packaging account for <strong>11% of the “Manufacturing Our Products” emissions category</strong>. This is not 11% of all emissions, spend or product volume. '+link('hersheySustain','Energy and Climate')),
   line('Supplier oversight','55% of in-scope supplier sites met responsible sourcing program requirements, against an 85% goal. This is a result for the wider supplier program, not a pass rate for the 82 partners. '+link('hersheySustain','Responsible sourcing'))
 ]:[
   line('Ingredient traceability','The 2025 report’s Petcare beef and soy metrics cover direct purchases and explicitly exclude co-manufacturing and some recent acquisitions. Do not extend those sourcing results to partners’ ingredients. '+link('marsSustain','Appendix, pp. 46–47')),
   line('Partner oversight','Human-rights risk assessments can include external manufacturers. Selected external sites receive longer-term support on working conditions and worker engagement; Mars does not say all partners are covered. '+link('marsHR','Human rights, p. 6'))
 ];
 return '<article class="panel comanbox"><div class="comanhead">'+headerlabel('PARTNER NETWORK / FY 2025')+'<h3>'+name+'</h3><div class="comankpi"><b>'+(hs?'82':'Not disclosed')+'</b><span>'+(hs?'active co-manufacturers and co-packers across 12 countries':'comparable group-wide partner count in the reviewed reports')+'</span></div><p>'+(hs?'Includes partners actively making or packing products and enrolled in Hershey’s responsible sourcing program. Hershey separately reports 23 active owned or leased plants in six countries. '+link('hsq0','Network disclosure'):'The 237 locations reported by Mars combine factories, R&D centres and laboratories. They are not co-manufacturers. The 2025 report also excludes legacy Kellanova. '+link('marsSustain','Report, pp. 5–6'))+'</p></div><div class="comanpart">'+headerlabel('WHAT THE SUSTAINABILITY REPORTS ADD')+audit.join('')+'</div><div class="comanpart">'+headerlabel('DOCUMENTED PARTNERS AND FACILITIES')+comanCases[k].map(([n,status,body,...ids])=>'<div class="comanrow"><h4>'+esc(n)+'</h4><small>'+esc(status)+'</small><p>'+esc(body)+' '+refs(ids)+'</p></div>').join('')+'</div></article>'
}
function comanBreakdown(){return '<section id="coman-breakdown">'+section('EXTERNAL MANUFACTURING','Hershey and Mars: co-manufacturer breakdown','Side by side')+'<p class="comanintro">Hershey reports the size of its enrolled partner network. For Mars, the evidence identifies specific products and partners, but not a comparable total. Neither set of disclosures establishes the percentage of finished goods made externally.</p><div class="comangrid">'+comanBox('hs')+comanBox('mars')+'</div></section>'}
