function mensagem(){
    alert("Neymar é um dos maiores talentos do futebol brasileiro! ⚽🇧🇷");
}
function contador(id, fim){

let numero=0;

let tempo=setInterval(()=>{

numero++;

document.getElementById(id).innerHTML=numero;

if(numero>=fim){
clearInterval(tempo);
}

},20);

}

contador("gols",439);
contador("assist",279);
contador("titulos",30);
const topo=document.getElementById("topo");

window.onscroll=()=>{

if(window.scrollY>300){

topo.style.display="block";

}else{

topo.style.display="none";

}

}

topo.onclick=()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

}