import { readFileSync, writeFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const input=process.argv[2] || new URL('../src/pages/EInvoicingPage.tsx',import.meta.url)
const src=readFileSync(input,'utf8')
const begin=src.indexOf('function escapeInvoiceMarkup') >= 0 ? src.indexOf('function escapeInvoiceMarkup') : src.indexOf('function generateFacturX')
const end=src.indexOf('/* ===== Month names')
assert.ok(begin >= 0 && end > begin)
let html='', data=''
const ctx={Blob:class {constructor(parts){data=parts.join('')}},URL:{createObjectURL(){return 'fixture:'},revokeObjectURL(){}},document:{createElement(){return {click(){}}}},window:{open(){return {document:{write(v){html=v},close(){}},print(){}}}},STATUS_CFG:{'payée':{label:'Payée'}}}
vm.createContext(ctx)
vm.runInContext(stripTypeScriptTypes(src.slice(begin,end))+'\nthis.api={generateFacturX,generatePDF,exportCSV,exportFEC}',ctx)
const fixture={numero:'T-01',date:'2026-12-27',emetteur_nom:'A & B',emetteur_siret:'123',emetteur_adresse:'Rue "test"',destinataire_nom:'=1+1',destinataire_siret:'456',destinataire_adresse:'Rue | Test',conditions_paiement:'Fruits & légumes',mentions_legales:'Ligne 1\n<b>test</b>',notes:'<b>texte</b>',chorus_pro:true,status:'payée',montant_ht:10,montant_tva:2,montant_ttc:12,lignes:[{description:'Fruits & légumes <b>test</b>',unite:'kg"',quantite:1,prix_unitaire_ht:10,taux_tva:20,montant_ht:10,montant_tva:2,montant_ttc:12}]}
const xml=ctx.api.generateFacturX(fixture)
ctx.api.generatePDF(fixture)
ctx.api.exportCSV([fixture,{...fixture,destinataire_nom:'Or "bio"',emetteur_nom:'  +1+1'}])
const csv=data
ctx.api.exportFEC([{...fixture,destinataire_nom:'A|B\nC'}])
const fec=data
const checks=[
 ['XML text encoded',()=>assert.ok(xml.includes('Fruits &amp; légumes &lt;b&gt;test&lt;/b&gt;'))],
 ['XML attribute encoded',()=>assert.ok(xml.includes('unitCode="kg&quot;"'))],
 ['XML order',()=>assert.ok(xml.indexOf('<ram:IncludedSupplyChainTradeLineItem>')<xml.indexOf('<ram:ApplicableHeaderTradeAgreement>'))],
 ['HTML text preserved',()=>assert.ok(html.includes('Fruits &amp; légumes &lt;b&gt;test&lt;/b&gt;'))],
 ['HTML legal newline',()=>assert.ok(html.includes('Ligne 1<br>&lt;b&gt;test&lt;/b&gt;'))],
 ['HTML notes',()=>assert.ok(html.includes('&lt;b&gt;texte&lt;/b&gt;'))],
 ['CSV neutralized',()=>assert.ok(csv.includes('"\'=1+1"'))],
 ['CSV quotes',()=>assert.ok(csv.includes('"Or ""bio"""'))],
 ['CSV leading whitespace',()=>assert.ok(csv.includes('"\'  +1+1"'))],
 ['CSV amounts preserved',()=>assert.ok(csv.includes('"10.00","2.00","12.00"'))],
 ['FEC 18 columns',()=>assert.ok(fec.split('\n').every(row=>row.split('|').length===18))],
 ['FEC row count',()=>assert.equal(fec.split('\n').length,4)],
 ['No unverified compliance',()=>assert.ok(html.includes('conformité électronique non vérifiée'))]
]
let n=0
for(const [name,fn] of checks){try{fn();console.log('PASS',name);n++}catch(e){console.log('FAIL',name)}}
console.log(n+'/'+checks.length)
if(process.env.QA_XML_OUTPUT)writeFileSync(process.env.QA_XML_OUTPUT,xml)
process.exitCode=n===checks.length?0:1
