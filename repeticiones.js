//ejemplo de bucle de reservas en un día 

const reservasDelDia = [2, 1, 2, 1, 2];
let totalTazas = 0;

for(const cantidad of reservasDelDia){
    totalTazas = totalTazas + cantidad;
}

console.log(totalTazas);