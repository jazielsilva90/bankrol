const fs=require('fs'),crypto=require('crypto');
require('./build1835.js');
let html=fs.readFileSync('dist/index.html','utf8');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function once(a,b,label){if(!html.includes(a))throw Error('Trecho ausente 1.8.36: '+label);html=html.replace(a,()=>b)}

once('content="1.8.35-logo-celular"','content="1.8.36-superodd"','release');
once('Versão 1.8.35 — Logo também no celular e ícone novo na tela inicial.','Versão 1.8.36 — Marque apostas como SuperOdd e filtre no histórico.','nota versao');

// Formulário: botão liga/desliga SuperOdd (Nova aposta e Editar).
once(`<div class="field"><label>DATA</label><input name="date" type="date"`,
`<div class="field"><label>SUPERODD</label><input type="hidden" name="superOdd" value="\${r?.superOdd?'1':''}"><button type="button" id="superOddToggle" class="superodd-toggle \${r?.superOdd?'on':''}" aria-pressed="\${r?.superOdd?'true':'false'}">\${r?.superOdd?'⚡ É SuperOdd':'Não é SuperOdd'}</button></div>
    <div class="field"><label>DATA</label><input name="date" type="date"`,'botao form');
once(`setupAutocomplete(form);
bindDecimalField(form.elements.analysisWeight,2);`,
`setupAutocomplete(form);
$('#superOddToggle').onclick=()=>{const b=$('#superOddToggle'),on=form.elements.superOdd.value!=='1';form.elements.superOdd.value=on?'1':'';b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));b.textContent=on?'⚡ É SuperOdd':'Não é SuperOdd'};
bindDecimalField(form.elements.analysisWeight,2);`,'clique botao');
once(`o.notes=String(o.notes||'').trim();`,`o.notes=String(o.notes||'').trim();o.superOdd=o.superOdd==='1';`,'salvar superOdd');

// Histórico: selo na coluna Momento + filtro.
once(`<td><span class="timing-badge \${r.timing==='live'?'timing-live':'timing-pre'}">\${r.timing==='live'?'LIVE':'PRÉ'}</span></td>`,
`<td><span class="timing-badge \${r.timing==='live'?'timing-live':'timing-pre'}">\${r.timing==='live'?'LIVE':'PRÉ'}</span>\${src.superOdd?'<span class="superodd-badge">⚡ SuperOdd</span>':''}</td>`,'selo historico');
once(`<option value="live">LIVE</option></select><button type="button" id="clearHistoryFilters"`,
`<option value="live">LIVE</option></select><select id="so"><option value="all">Todas as odds</option><option value="yes">Só SuperOdd</option><option value="no">Sem SuperOdd</option></select><button type="button" id="clearHistoryFilters"`,'filtro select');
once(`$('#tm').value=historyState.tm||'all';`,`$('#tm').value=historyState.tm||'all';
  $('#so').value=historyState.so||'all';`,'filtro estado');
once(`tm=$('#tm').value;
    historyState={q:rawQ,st,sd,tm,sortKey,sortDir};`,`tm=$('#tm').value,so=$('#so').value;
    historyState={q:rawQ,st,sd,tm,so,sortKey,sortDir};`,'filtro leitura');
once(`(tm==='all'||r.timing===tm));`,`(tm==='all'||r.timing===tm)&&(so==='all'||(so==='yes')===!!(r._source||r).superOdd));`,'filtro aplicar');
once(`$('#clearHistoryFilters').onclick=()=>{historyState={q:'',st:'all',sd:'all',tm:'all',sortKey:null,sortDir:0};`,`$('#clearHistoryFilters').onclick=()=>{historyState={q:'',st:'all',sd:'all',tm:'all',so:'all',sortKey:null,sortDir:0};$('#so').value='all';`,'filtro limpar');
once(`['q','st','sd','tm'].forEach(id=>$('#'+id).oninput=draw)`,`['q','st','sd','tm','so'].forEach(id=>$('#'+id).oninput=draw)`,'filtro eventos');

// Melhores x Piores: comparar SuperOdd x Normal.
once(`timing:'PRÉ / LIVE'};`,`timing:'PRÉ / LIVE',superOdd:'SuperOdd x Normal'};`,'ranking dimensao');
once(`let name=dim==='timing'?(r.timing==='live'?'LIVE':'PRÉ'):`,`let name=dim==='superOdd'?(r.superOdd?'SuperOdd':'Normal'):dim==='timing'?(r.timing==='live'?'LIVE':'PRÉ'):`,'ranking grupo');

once('</style>',`
/* SuperOdd 1.8.36 */
.superodd-toggle{width:100%;min-height:42px;border-radius:12px;border:1px solid var(--line);background:transparent;color:inherit;font-weight:800;font-size:12px;cursor:pointer;transition:.15s}
.superodd-toggle.on{background:#f5b40122;border-color:#f5b401;color:#f5b401}
.superodd-badge{display:inline-flex;margin-left:6px;padding:5px 8px;border-radius:999px;font-size:9px;font-weight:900;background:#f5b40122;color:#f5b401;border:1px solid #f5b40166;white-space:nowrap}
.form-row-top{grid-template-columns:repeat(4,minmax(0,1fr))}
.history-toolbar{grid-template-columns:2fr 1fr 1fr 1fr 1fr auto}
@media(max-width:720px){.form-row-top{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:720px){.history-toolbar{grid-template-columns:1fr}}
</style>`,'css superodd');

fs.writeFileSync('dist/index.html',html);
console.log('BANKROL 1.8.36 gerado com sucesso');
console.log('SHA-256:',sha(html));
console.log('Bytes:',Buffer.byteLength(html));
