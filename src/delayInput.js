import { calculateLeft, calculateRight } from "./calculate";
import { estadoApp } from "./main";
import paintFlagCont from "./paint";
import paintMonto from "./paintMonto";



const delayInput = (e, estadoApp, side) =>{

       clearTimeout(estadoApp.timer);
       const nuevoValor = parseFloat(e.target.value) || 0;

       estadoApp.timer = setTimeout(() => {
              

              estadoApp.monto = nuevoValor;
             
              if (side === 'right'){
                     calculateLeft(estadoApp);
              }else{
                     calculateRight(estadoApp);
              }

              paintMonto(estadoApp, side);
              console.log("fin del delayinput");
              
       }, 2000);
}
export default delayInput;