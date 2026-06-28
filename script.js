let dataResto=[];

const list=document.getElementById("list"),
nama=document.getElementById("nama"),
nomor=document.getElementById("nomor"),
pesan=document.getElementById("pesan");

const format=n=>n.startsWith("08")?"62"+n.slice(1):n;

function render(){
list.innerHTML="";
dataResto.forEach((r,i)=>{
list.innerHTML+=`
<tr>
<td>${r.nama}</td>
<td>${r.nomor}</td>
<td>
<button class="${r.kirim?'done':''}" onclick="kirim(${i})">
${r.kirim?'TERKIRIM':'KIRIM'}
</button>
</td>
</tr>`;
});
}

function tambah(){
if(!nama.value||!nomor.value)return;
dataResto.push({
nama:nama.value,
nomor:format(nomor.value),
kirim:false
});
nama.value=nomor.value="";
render();
}

function kirim(i){
let r=dataResto[i];
if(r.kirim)return;
let txt=encodeURIComponent(
pesan.value.replace("(nama Resto)",r.nama)
);
window.open(`https://wa.me/${r.nomor}?text=${txt}`,"_blank");
r.kirim=true;
render();
}