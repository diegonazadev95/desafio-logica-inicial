var nome = pronpt("Qual é o nome do seu Herói ? ")
console.log(" Ola "+ nome)
let xp = pronpt("Quanto de xp tem seu Herói ?")
switch (xp){
    case ('<== 1000'):
        console.log = "Ferro";
        break;
        case ('1001 ==< 2000'): 
        console.log = "Bronze";
        break ; 
case ('2001 ==<5000'):
    console.log ("Prata");
    break;
    case ("5001 ==< 7000"):
        console.log ("Ouro");
        break;
        case ('7001==<8000'):
            console.log("Platina Diamante");
break;
case ('8001 ==< 9000'):
console.log("Ascendente");
break; 
case ('9001==<10000'):
    console.log ("Imortal")
    break;
    case ('==> 10001'):
        console.log("Radiante")
        break;   
}
console.log = ("O Herói de nome" + nome)("esta no nivel" + xp);