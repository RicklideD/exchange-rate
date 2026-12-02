import { calculateLeft, calculateRight } from "./calculate";
import { estadoApp } from "./main";
import paintFlagCont from "./paint";
import paintMonto from "./paintMonto";



const delayInput = (e, estadoApp, side) =>{

       clearTimeout(estadoApp.timer);
       const nuevoValor = parseFloat(e.target.value) || 0;

       const valorB = document.querySelector(".valor-B");
       const loaderInline = document.querySelector(".container2 .loader-inline");
       if (side !== "right" && valorB && loaderInline) {
              valorB.style.display = "none";
              loaderInline.style.display = "block";
       }

       estadoApp.timer = setTimeout(() => {
              

              estadoApp.monto = nuevoValor;
             
              if (side === 'right'){
                     calculateLeft(estadoApp);
              }else{
                     calculateRight(estadoApp);
              }

              paintMonto(estadoApp, side);

              if (valorB && loaderInline) {
                     loaderInline.style.display = "none";
                     valorB.style.display = "";
              }
              
              
       }, 1700);
}
export default delayInput;