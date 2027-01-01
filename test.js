// Extracts the inline script and runs pure functions with DOM stubs.
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const el=()=>({value:'',textContent:'',innerHTML:'',style:{}});
const sandbox={console,localStorage:{getItem:()=>null,setItem:()=>{}},
 document:{getElementById:()=>el(),createElement:()=>({})},window:{},URL:{createObjectURL:()=>''},Blob:class{}};
sandbox.window=sandbox;vm.createContext(sandbox);vm.runInContext(script,sandbox);
const rows=sandbox.parseBatch([
 'We need 5000 pcs foldable storage box with logo, ship to Houston, target $2.50, samples please, urgent this month.',
 'Looking for 300 yoga mats to London, just researching prices.',
 'We need 5000 pcs foldable storage box with logo, ship to Houston, target $2.50, samples please, urgent this month.'
].join('\n---\n'));
assert.strictEqual(rows.length,2,'duplicate collapsed');
assert.ok(rows[0].score>rows[1].score,'hot lead ranked first');
assert.strictEqual(rows[0].qty,5000);assert.strictEqual(rows[0].dest,'Houston');
console.log('ALL TESTS PASS',JSON.stringify(rows.map(r=>[r.product,r.score])));
