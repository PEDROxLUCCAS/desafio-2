
function calcularSaldo (a,b) {
return   a-b 
};

let jogadores = [
{vitorias: 5, derrotas: 2 },
{vitorias: 8, derrotas: 1},
{vitorias: 20, derrotas: 0},
{vitorias: 90, derrotas: 15},
{vitorias: 150, derrotas: 4}
]

for (let jogador of jogadores ){
let saldo = calcularSaldo(jogador.vitorias, jogador.derrotas);
let nivel; 


if (saldo < 10){
nivel = "Ferro";

}else if (saldo >= 11 && saldo <= 20) {
nivel = "Bronze";

}else if (saldo >= 21 && saldo <= 50){
nivel ="Prata";

}else if (saldo >= 51 && saldo <= 80){
nivel = "Ouro"  ;  

}else if(saldo >= 81 && saldo <= 90){
nivel = "Diamante";
    
}else if(saldo >= 91 && saldo <= 100 ){
nivel = "Lendário";


}else if(saldo >= 101 ){
nivel = "Imortal"
}






console.log(`O Herói tem saldo de ${saldo} e está no nivel ${nivel}`)
}