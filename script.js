const texto = "Desenvolvedor Front-End";

const digitando =
document.getElementById("digitando");

let index = 0;

function escrever(){

    if(index < texto.length){

        digitando.innerHTML +=
        texto.charAt(index);

        index++;

        setTimeout(escrever, 100);

    }

}

escrever();


// BOTÃO VOLTAR AO TOPO

const btnTopo =
document.getElementById("btnTopo");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        btnTopo.style.display =
        "block";

    }else{

        btnTopo.style.display =
        "none";

    }

});

btnTopo.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// EFEITO NAS HABILIDADES

const habilidades =
document.querySelectorAll(".habilidade");

habilidades.forEach(habilidade => {

    habilidade.addEventListener("click", () => {

        habilidade.classList.toggle("ativo");

    });

});