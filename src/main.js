import spinner from "./spinner.js";
import rate from "./rate.js";
import { paintFlagCont } from "./paint.js";
import { calculateLeft, calculateRight } from "./calculate.js";
import configurarEventosModales from "./configurarEventosModales.js";
import paintMonto from "./paintMonto.js";
import delayInput from "./delayInput.js";

export let estadoApp = {
       left: {},
       right: { code: "USD" },
       monto: 1,
       resultado: 0,
       rate: 0,
       timer: null,
};

const options = { method: "GET" };
export const APIKEY_IP = import.meta.env.VITE_API_KEY_IP;
const REST_COUNTRIES_API_KEY = import.meta.env.VITE_RESTCOUNTRIES_KEY;

export let arrayMaestro;

async function apiInicial() {
       try {
              

              const response = await fetch(
                     `https://ip-intelligence.abstractapi.com/v1?api_key=${APIKEY_IP}`,
                     options,
              );
              const jsonData = await response.json();
              // Retornamos el valor para que quien llame a apiInicial lo reciba

              return jsonData.currency.code;
       } catch (error) {
              console.log("Error en la API:", error);
              return "USD"; // Valor por defecto en caso de error
       }
}

async function modalInicial() {
       spinner("both", "on");

       try {
              await extraer();
              await convertir();
              arrayMaestro = crearArrayMaestro(listaFinal, arrayApi2);

              insertarListaFinal(arrayMaestro);
              //const moneda = await apiInicial();
              estadoApp.left.code = await apiInicial();
              //console.log(estadoApp.left.code);

              await actualizarUI(estadoApp, paintMonto);
       } catch (error) {
              console.error("Error en modalInicial:", error);
       } finally {
              spinner("both", "off");
       }
}

async function actualizarUI(estadoApp, paintMonto) {
       spinner("both", "on");

       estadoApp.left = arrayMaestro.find(
              (e) => e.code === estadoApp.left.code,
       );
       estadoApp.right = arrayMaestro.find(
              (e) => e.code === estadoApp.right.code,
       );

       paintFlagCont("left", estadoApp);
       paintFlagCont("right", estadoApp);
       await rate(estadoApp);

       calculateRight(estadoApp);

       /*const valorA = document.querySelector('.valor-A');
       const valorB = document.querySelector('.valor-B');

       valorA.value = estadoApp.monto;
       valorB.value = calculateRight(estadoApp.monto); */
       paintMonto(estadoApp);

       spinner("both", "off");
       configurarEventosModales(estadoApp, paintMonto, delayInput);
}
document.addEventListener("DOMContentLoaded", () => {
       modalInicial();
});

export const APIKEY = import.meta.env.VITE_API_KEY;

const listaFinal = {};

//const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function convertir() {
       try {
              let offset = 0;
              const limit = 100;
              let hayMas = true;
              const banderasPorAlpha2 = {};

              while (hayMas) {
                     const url = `https://api.restcountries.com/countries/v5?response_fields=names.common,codes.alpha_2,flag.emoji&limit=${limit}&offset=${offset}`;

                     const datosApi1 = await fetch(url, {
                            method: "GET",
                            headers: {
                                   Authorization: `Bearer ${REST_COUNTRIES_API_KEY}`,
                            },
                     });

                     if (!datosApi1.ok) {
                            const errorText = await datosApi1.text();
                            throw new Error(
                                   `REST Countries v5 respondió ${datosApi1.status}: ${errorText}`,
                            );
                     }

                     const respuestaApi1 = await datosApi1.json();
                     const paises = respuestaApi1?.data?.objects ?? [];
                     const meta = respuestaApi1?.data?.meta ?? {};

                     paises.forEach((pais) => {
                            const alpha2 = pais?.codes?.alpha_2?.toLowerCase();
                            if (alpha2) {
                                   banderasPorAlpha2[alpha2] =
                                          `https://flagcdn.com/${alpha2}.svg`;
                            }
                     });

                     hayMas = Boolean(meta.more) && paises.length > 0;
                     offset += limit;
              }

              if (Array.isArray(arrayApi2)) {
                     arrayApi2.forEach(([codigoMoneda]) => {
                            const code = String(codigoMoneda).toUpperCase();
                            const alpha2 = code.slice(0, 2).toLowerCase();
                            if (banderasPorAlpha2[alpha2]) {
                                   listaFinal[code] = banderasPorAlpha2[alpha2];
                            }
                     });
              }
       } catch (error) {
              console.warn(
                     "Error al cargar países desde REST Countries v5:",
                     error,
              );
       }

       listaFinal["EUR"] =
              "https://img.freepik.com/vector-premium/vector-bandera-union-europea-bandera-nacional-ue_125869-2299.jpg?semt=ais_incoming&w=740&q=80";
       listaFinal["USD"] = "https://flagcdn.com/us.svg";
       listaFinal["GBP"] =
              "https://www.worldatlas.com/r/w1200/img/flag/uk-flag.jpg";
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

const crearArrayMaestro = (objetoDeApi1, arrayDeApi2) => {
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
};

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
