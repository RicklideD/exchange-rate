
import { APIKEY } from "./main";

async function convertCurrency(moneda1, moneda2, monto1 = 1) {
       let cambio = await fetch(`
              https://v6.exchangerate-api.com/v6/${APIKEY}/pair/${moneda1}/${moneda2}/${monto1}
              `);
       let res = await cambio.json();

       let monto2 = res.conversion_result;

       return monto2;
}
//await convertirCambio();

export default convertCurrency;