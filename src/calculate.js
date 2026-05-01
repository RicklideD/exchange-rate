import { estadoApp } from "./main";

const calculateRight = (estadoApp) => {
       //console.log("--- DEBUG  ---");
       //console.log("monto:", estadoApp.monto);
       //console.log("rate:", estadoApp.rate);

       const operacion = estadoApp.monto * estadoApp.rate;
       //console.log("Operación bruta:", operacion);
       estadoApp.resultado = parseFloat(operacion.toFixed(5));
       //console.log("Resultado final guardado:", estadoApp.resultado);
       return estadoApp.resultado;
};

const calculateLeft = (estadoApp) => {
       const operacion = estadoApp.monto / estadoApp.rate;
       estadoApp.resultado = parseFloat(operacion.toFixed(5));
       return estadoApp.resultado;
};

export {calculateRight, calculateLeft};