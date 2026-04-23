import { estadoApp } from "./main.js";
import convertCurrency from "./rate";
import { arrayMaestro } from "./main";
import { calculateRight } from "./calculate.js";

export const paintFlagCont = (side, estadoApp) => {
       const cont = document.querySelector(
              `[data-side="${side}"] .container1, [data-side="${side}"] .container2`,
       );
       const flag = document.querySelector(`[data-side="${side}"] .list-flags`);

       const moneda1 = document.getElementById("code1");
       const bandera1 = document.querySelector(".flag-container-1");

       const moneda2 = document.getElementById("code2");
       const bandera2 = document.querySelector(".flag-container-2");

       switch (side) {
              case "left":
                     bandera1.src = `${estadoApp.left.flag}`;
                     moneda1.textContent = `${estadoApp.left.code}`;

                     //flag.style.display = "flex";
                     //cont.style.display = "flex";

                     break;

              case "right":
                     bandera2.src = `${estadoApp.right.flag}`;
                     moneda2.textContent = `${estadoApp.right.code}`;

                     //flag.style.display = "flex";
                     //cont.style.display = "flex";
                     break;
       }
};

export default paintFlagCont;
