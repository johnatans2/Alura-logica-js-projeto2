//Declaração de Variáveis
let numeroSecreto=window.parseInt(window.Math.random()*10+1);
let tentativas=1;
let p=window.document.querySelector("p");
let input=window.document.querySelector("input");
//Declaração de Funções
function verificarChute(chute=window.parseInt(input.value)){
	if(chute===numeroSecreto){
		window.document.querySelector("h1").innerHTML="Parabéns!";
		p.innerHTML=`Você acertou o número secreto em ${tentativas} ${tentativas>1?"tentativas":"tentativa"}!`;
		window.document.querySelector("#reiniciar").removeAttribute("disabled");
	}else{
		tentativas++;
		input.value="";
		if(chute>numeroSecreto){
			p.innerHTML="O número secreto é menor";
		}else{
			p.innerHTML="O número secreto é maior";
		}
	}
}