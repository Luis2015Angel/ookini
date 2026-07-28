// una funcion que decide

let tazasPorDia = 50;
// [2, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1];

function puedeReservar(cantidad, totalTazas){
    if(cantidad <= 2){
        return true;
    }else{
        return false;
    }

    if(totalTazas <= 50){
        return true;
    }else{
        return false;
    }
}
if(puedeReservar(2, 10)){
    console.log("Reserva confirmada");
    

}else{
    console.log("Lo siento, máximo 2 tazas por persona");
}








/*function calculaPrecio(precioUnitario, cantidad){
    const total = precioUnitario * cantidad;
    return total;
}

console.log(calculaPrecio(5, 2));
console.log(calculaPrecio(3, 4));
console.log(calculaPrecio(7, 1));
*/