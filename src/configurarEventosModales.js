import { estadoApp } from "./main";
import paintFlagCont from "./paint";
import rate from "./rate";
import { calculateLeft, calculateRight } from "./calculate";
import paintMonto from "./paintMonto";
import delayInput from "./delayInput";


export const configurarEventosModales = function (estadoApp, paintMonto, delayInput) {
       // seleccion de contenedores de la lista
       const modalesBanderas = document.querySelectorAll(".list-flags");


       // iterando sobre cada chain
       modalesBanderas.forEach((contenedor) => {
              // buscamos los elementos solo dentro de este contenedor específico
              const inputBusqueda = contenedor.querySelector(
                     ".list-flags-top-input",
              );
              const listaDesplegable =
                     contenedor.querySelector(".list-flags-bottom");
              const opcionesPaíses = contenedor.querySelectorAll("li");


              // evento para los inputs de los montos
              const inputMontoA = document.querySelector('.valor-A');
              const inputMontoB = document.querySelector(".valor-B");

              
              inputMontoA.addEventListener("input", (e) => delayInput(e, estadoApp, 'left'));
              inputMontoB.addEventListener("input", (e) =>delayInput(e, estadoApp, 'right'),);


              // evento para abrir el modal al hacer click o foco en el input
              inputBusqueda.addEventListener("focus", () => {
                     // Cerramos cualquier otro que esté abierto primero (limpieza)
                     document
                            .querySelectorAll(".list-flags-bottom")
                            .forEach((m) => m.classList.remove("open"));

                     listaDesplegable.classList.add("open");
              });

              // evento para filtrar el buscador
              inputBusqueda.addEventListener("input", () => {
                     const valor = inputBusqueda.value.toLowerCase();
                     opcionesPaíses.forEach((li) => {
                            const texto = li.textContent.toLowerCase();
                            li.style.display = texto.includes(valor)
                                   ? "flex"
                                   : "none";
                     });
              });

              // evento para seleccionar un país
              opcionesPaíses.forEach((li) => {
                     li.addEventListener("click", async () => {
                            const ancestro = li.closest("[data-side]");
                            
                            const ladoModal =
                                   li.closest("[data-side]").dataset.side;
                            const codePais = li.querySelector(".code").textContent;


                            estadoApp[ladoModal].code = li.querySelector('.code').textContent.trim();
                            estadoApp[ladoModal].flag = li.querySelector('img').src;
                            estadoApp[ladoModal].name = li.querySelector('.name').textContent.trim();
                            
                            inputBusqueda.value = codePais;
                            paintFlagCont(ladoModal, estadoApp);
                            await rate(estadoApp);
                            ladoModal === "left"
                                   ? calculateRight(estadoApp)
                                   : calculateLeft(estadoApp);
                            paintMonto(estadoApp);

                            listaDesplegable.classList.remove("open");
                     });
              });
       });

       // evento para intercambiar los valores de los modales
       const btnIntercambio = document.querySelector(".arrow-container");
       if (btnIntercambio) {
              btnIntercambio.addEventListener("click", async () => {
                     [estadoApp.left, estadoApp.right] = [
                            estadoApp.right,
                            estadoApp.left,
                     ];

                     paintFlagCont("left", estadoApp);
                     paintFlagCont("right", estadoApp);

                     const inputBusquedaLeft = document.querySelector(
                            '[data-side="left"] .list-flags-top-input',
                     );
                     const inputBusquedaRight = document.querySelector(
                            '[data-side="right"] .list-flags-top-input',
                     );
                     if (inputBusquedaLeft && inputBusquedaRight) {
                            [
                                   inputBusquedaLeft.value,
                                   inputBusquedaRight.value,
                            ] = [
                                   inputBusquedaRight.value,
                                   inputBusquedaLeft.value,
                            ];
                     }

                     const valorA = document.querySelector(".valor-A");
                     estadoApp.monto = parseFloat(valorA.value) || 0;

                     await rate(estadoApp);
                     calculateRight(estadoApp);
                     paintMonto(estadoApp, "left");
              });
       }

       // cerrar modales al hacer click fuera
       document.addEventListener("click", (e) => {
              if (!e.target.closest(".list-flags")) {
                     document
                            .querySelectorAll(".list-flags-bottom")
                            .forEach((m) => m.classList.remove("open"));
              }
       });
};

export default configurarEventosModales;