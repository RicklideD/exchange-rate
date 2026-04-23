
import { APIKEY, estadoApp } from "./main";

async function rate(estadoApp) {
       let cambio = await fetch(`
                     https://v6.exchangerate-api.com/v6/${APIKEY}/pair/${estadoApp.left.code}/${estadoApp.right.code}
              `);


       let res = await cambio.json();
       estadoApp.rate= res.conversion_rate;

}


export default rate;