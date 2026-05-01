
import { calculateLeft, calculateRight } from "./calculate";

export const paintMonto = (estadoApp, side) =>{

       const valorA = document.querySelector(".valor-A");
       const valorB = document.querySelector(".valor-B");


       if(side === 'left'){
              valorB.value = estadoApp.resultado;
       }else if(side === 'right'){
              valorA.value = estadoApp.resultado;
       }else{
              valorA.value = estadoApp.monto;
              valorB.value = estadoApp.resultado;
       }
}

export default paintMonto;