
let movimenti = JSON.parse(localStorage.getItem('aria_natura')) || [];
let modificaIndex = null;

function showPage(id){
document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
document.getElementById(id).classList.add('active');
aggiorna();
}

function salvaMovimento(){

const movimento = {
data: document.getElementById('data').value,
tipo: document.getElementById('tipo').value,
categoria: document.getElementById('categoria').value,
importo: parseFloat(document.getElementById('importo').value),
motivo: document.getElementById('motivo').value
};

if(!movimento.data || !movimento.importo || !movimento.motivo){
alert('Compila tutti i campi');
return;
}

if(modificaIndex !== null){
movimenti[modificaIndex] = movimento;
modificaIndex = null;
}else{
movimenti.push(movimento);
}

localStorage.setItem('aria_natura', JSON.stringify(movimenti));

document.getElementById('importo').value='';
document.getElementById('motivo').value='';

aggiorna();
}

function eliminaMovimento(index){
movimenti.splice(index,1);
localStorage.setItem('aria_natura', JSON.stringify(movimenti));
aggiorna();
}

function modificaMovimento(index){
const m = movimenti[index];

document.getElementById('data').value = m.data;
document.getElementById('tipo').value = m.tipo;
document.getElementById('categoria').value = m.categoria;
document.getElementById('importo').value = m.importo;
document.getElementById('motivo').value = m.motivo;

modificaIndex = index;

showPage('aggiungi');
}

function aggiorna(){

movimenti.sort((a,b)=>new Date(b.data)-new Date(a.data));

let guadagni=0;
let spese=0;
let prelievi=0;
let saldo=0;

document.getElementById('listaMovimenti').innerHTML='';
document.getElementById('listaApi').innerHTML='';
document.getElementById('listaZafferano').innerHTML='';
document.getElementById('listaAvicoltura').innerHTML='';

movimenti.forEach((m,index)=>{

if(m.tipo==='guadagno'){guadagni+=m.importo; saldo+=m.importo;}
if(m.tipo==='spesa'){spese+=m.importo; saldo-=m.importo;}
if(m.tipo==='prelievo'){prelievi+=m.importo; saldo-=m.importo;}
if(m.tipo==='fondo'){saldo+=m.importo;}

document.getElementById('listaMovimenti').innerHTML += `
<tr>
<td>${m.data}</td>
<td>${m.tipo}</td>
<td>${m.categoria}</td>
<td>${m.motivo}</td>
<td>€ ${m.importo.toFixed(2)}</td>
<td>
<button onclick="modificaMovimento(${index})">Modifica</button>
<button class="delete-btn" onclick="eliminaMovimento(${index})">Elimina</button>
</td>
</tr>`;

const card = `
<div class="movement-card">
<b>${m.data}</b><br><br>
${m.tipo.toUpperCase()} - € ${m.importo.toFixed(2)}<br><br>
${m.motivo}
</div>`;

if(m.categoria==='Apicoltura'){
document.getElementById('listaApi').innerHTML += card;
}

if(m.categoria==='Zafferano'){
document.getElementById('listaZafferano').innerHTML += card;
}

if(m.categoria==='Avicoltura'){
document.getElementById('listaAvicoltura').innerHTML += card;
}

});

document.getElementById('guadagni').innerText='€ '+guadagni.toFixed(2);
document.getElementById('spese').innerText='€ '+spese.toFixed(2);
document.getElementById('prelievi').innerText='€ '+prelievi.toFixed(2);
document.getElementById('saldo').innerText='€ '+saldo.toFixed(2);

}

aggiorna();
