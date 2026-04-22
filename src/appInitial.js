
import { estadoApp } from "./main.js";
import convertCurrency from "./rate";
import { arrayMaestro } from "./main";

async function appInitial(moneda, estado){


       const moneda1 = document.getElementById("code1");
       const bandera = document.querySelector(".flag-container-1");

       const moneda2 = document.getElementById("code2");
       const bandera2 = document.querySelector(".flag-container-2");

       estado.left = arrayMaestro.find((e) => e.code === moneda);
       estado.right = arrayMaestro.find((e) => e.code === "USD");

       // 2. Le asignamos la nueva URL
       if (estado.left) {
              bandera.src = `${estado.left.flag}`;
       }

       moneda1.textContent = `${estado.left.code}`;

       if (estado.right) {
              bandera2.src = `${estado.right.flag}`;
       }
       moneda2.textContent = `${estado.right.code}`;

       const cont1 = document.querySelector(".container1");
       const flag = document.querySelectorAll(".list-flags");
       const cont2 = document.querySelector(".container2");
       flag.forEach((f) => (f.style.display = "flex"));

       cont1.style.display = "flex";
       cont2.style.display = "flex";
 

}

export default appInitial;