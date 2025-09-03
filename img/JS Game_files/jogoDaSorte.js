let listaNumeroSecreto =[];
let totalNumeros = 10;
let numerosecreto = gerarNumeroAleatorio();
let tentativas =1 ;

exibirMensagem();



function exibirTextoNaTela(tag,texto){

    let campo = document.querySelector(tag);
        campo.innerHTML = texto;
    responsiveVoice.speak(texto,'Brazilian Portuguese Female',{rate:1.3});
    
}


function exibirMensagem(){
    exibirTextoNaTela('h1','Jogo do Numero da Sorte ');
    exibirTextoNaTela('p','Escolha um numero de 1 a 10 ');
}

function verificarChute(){
    let chute = document.querySelector('input').value;
     if (chute == numerosecreto){
             exibirTextoNaTela('h1','Parabens');

             let palavratenativas = tentativas>1? 'tentativas': 'tentativa';
             let mensagemtentaiva = `voce acertou o numero com  ${tentativas} ${palavratenativas}`;
            
            exibirTextoNaTela('p',mensagemtentaiva);
            document.getElementById('reiniciar').removeAttribute( 'disabled');
           
            
      }else {
        if(chute>numerosecreto){

        exibirTextoNaTela('p','Numero da Sorte é menor');

        }   else{
                exibirTextoNaTela('p','Numero da Sorte é maior');
      }

    }
    tentativas++;
    limparChute();
    
}

function gerarNumeroAleatorio(){

    let numeroescolhido = parseInt(Math.random()* totalNumeros+1);
    let quantidadeDeNumeros = listaNumeroSecreto.length;
    if(quantidadeDeNumeros == totalNumeros){
        listaNumeroSecreto = [];
    }


    if(listaNumeroSecreto.includes(numeroescolhido)){
        return gerarNumeroAleatorio();
     }   else{
        listaNumeroSecreto.push(numeroescolhido);
            console.log(listaNumeroSecreto);
                return numeroescolhido;
    }


}
function limparChute(){
 chute = document.querySelector('input');
 chute.value = '';
}

function novoJogo(){
    
    numerosecreto = gerarNumeroAleatorio();
    limparChute();
    tentativas = 1;
     exibirMensagem();
    document.getElementById('reiniciar').setAttribute('disabled',true);


}