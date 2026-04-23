import spinner from "./spinner.js";
import rate from "./rate.js";
import appInitial from "./appInitial.js";
import { paintFlagCont } from "./paint.js";
import { calculateLeft, calculateRight } from "./calculate.js";

export let estadoApp = {
       left: {},
       right: { code: "USD" },
       monto: 1,
       rate: 0,
};

const options = { method: "GET" };
export const APIKEY_IP = import.meta.env.VITE_API_KEY_IP;


export let arrayMaestro;

async function apiInicial() {
       try {
              //const response = await fetch("https://ipapi.co/json/"); muy limitado
              //const response = await fetch("https://ipwho.is/");

              const response = await fetch(`https://ip-intelligence.abstractapi.com/v1?api_key=${APIKEY_IP}`,
                     options);
              const jsonData = await response.json();
              // Retornamos el valor para que quien llame a apiInicial lo reciba
              
              return jsonData.currency.code;
       } catch (error) {
              console.log("Error en la API:", error);
              return "USD"; // Valor por defecto en caso de error
       }
}

async function modalInicial() {

       await convertir();
       await extraer();
       arrayMaestro = crearArrayMaestro(listaFinal, arrayApi2);

       insertarListaFinal(arrayMaestro);
       //const moneda = await apiInicial();
       estadoApp.left.code = await apiInicial();
       console.log(estadoApp.left.code);
       
       await actualizarUI(estadoApp);
}

async function actualizarUI(estadoApp) {
       
       spinner("both", "on");

       estadoApp.left = arrayMaestro.find((e) => e.code === estadoApp.left.code);
       estadoApp.right = arrayMaestro.find((e) => e.code === estadoApp.right.code);

       paintFlagCont("left", estadoApp);       
       paintFlagCont("right", estadoApp);
       await rate(estadoApp);
       calculateRight(estadoApp.monto)

       const valorA = document.querySelector('.valor-A');
       const valorB = document.querySelector('.valor-B');

       valorA.value = estadoApp.monto;
       valorB.value = calculateRight(estadoApp.monto);


       spinner("both", "off");
       configurarEventosModales();
}
document.addEventListener("DOMContentLoaded", () => {
       
       modalInicial();  
});

export const APIKEY = import.meta.env.VITE_API_KEY;

const listaFinal = {};

//const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function convertir() {

       // console.log("Iniciando carga de países (lento)...");
       // await delay(3000); 

       let datosApi1 = await fetch(`
              https://restcountries.com/v3.1/all?fields=names,currencies,flags
              `);
       let respuestaApi1 = await datosApi1.json();

       const paisesConMoneda = respuestaApi1.filter(
              (pais) => Object.keys(pais.currencies).length > 0,
       );
       paisesConMoneda.forEach((e) => {
              listaFinal[Object.keys(e.currencies)[0]] = e.flags.svg;
       });
       listaFinal["EUR"] =
              "https://img.freepik.com/vector-premium/vector-bandera-union-europea-bandera-nacional-ue_125869-2299.jpg?semt=ais_incoming&w=740&q=80";

       listaFinal["USD"] = "https://flagcdn.com/us.svg";

       listaFinal["GBP"] =
              "https://www.worldatlas.com/r/w1200/img/flag/uk-flag.jpg";

       //console.log(listaFinal); //{usd: "link", etc}
}
let arrayApi2;
async function extraer() {
       let datosApi2 = await fetch(`
              https://v6.exchangerate-api.com/v6/${APIKEY}/codes
              `);
       let respuestaApi2 = await datosApi2.json();
       const codesApi2 = respuestaApi2.supported_codes;
       arrayApi2 = codesApi2;
       // console.log(arrayApi2); // [['usd', 'united dolar'], [...], etc   ]
}




// probando ultima api de conversión
/* async function convertirCambio(){

       const moneda1 = 'USD';
       const moneda2 = 'PEN';
       const monto = 5;

       let cambio = await fetch(`
              https://v6.exchangerate-api.com/v6/${APIKEY}/pair/${moneda1}/${moneda2}/${monto}
              `);
       let rpta = await cambio.json();
       console.log(
              `1 dolar equivale a ${rpta.conversion_rate}; mientras que ${monto} dolares equivalen a ${rpta.conversion_result} `,
       );
       
}
await convertirCambio();*/



/*await convertir();
await extraer();*/

const crearArrayMaestro = (objetoDeApi1, arrayDeApi2) =>{

       let arrayFinal = [];
       arrayFinal = arrayDeApi2.filter((e) => e[0] in objetoDeApi1);
       // console.log(arrayFinal); //[['usd', 'united dolar'], [...], etc   ]

       // creando el array con sus 3 keys code, name y flag
       const arrayMaestro = arrayFinal.map((e) => ({
              code: e[0],
              name: e[1],
              flag: listaFinal[e[0]],
       }));
       return arrayMaestro;
}

/*let arrayFinal = [];
//verificando
arrayFinal = arrayApi2.filter((e) => e[0] in listaFinal);
console.log(arrayFinal); //[['usd', 'united dolar'], [...], etc   ]

// creando el array con sus 3 keys code, name y flag
const arrayMaestro = arrayFinal.map((e) => ({
       code: e[0],
       name: e[1],
       flag: listaFinal[e[0]],
}));*/

const insertarListaFinal = (lista) => {
       const u_l = document.querySelectorAll("ul");
       u_l.forEach((listaIndividual) => (listaIndividual.innerHTML = ""));
       let htmlModal1 = "";
       let htmlModal2 = "";

       lista.forEach((e) => {
              const code = e.code;
              const flag =
                     code === "GBP"
                            ? "https://flagcdn.com/w320/gb.png"
                            : e.flag;
              const name = e.name;

              htmlModal1 += `
              <li>
              <img src='${flag}' >
              <span class="code">${code}</span>
              <span class="name"> ${name}</span>
              </li>
              `;

              htmlModal2 += `
              <li>
              <img src='${flag}' >
              <span class="code">${code}</span>
              <span class="name"> ${name}</span>
              </li>
              `;
       });

       u_l[0].innerHTML = htmlModal1;
       u_l[1].innerHTML = htmlModal2;
};


const configurarEventosModales = function () {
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
                     li.addEventListener("click", () => {
                            const codePais =
                            li.querySelector(".code").textContent;

                            inputBusqueda.value = codePais;
                            listaDesplegable.classList.remove("open");
                     });
              });


       });

       // cerrar modales al hacer click fuera
       document.addEventListener("click", (e) => {
              if (!e.target.closest(".list-flags")) {
                     document
                            .querySelectorAll(".list-flags-bottom")
                            .forEach((m) => m.classList.remove("open"));
              }
       });
};
