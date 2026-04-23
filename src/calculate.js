import { estadoApp } from "./main";

const calculateRight = (monto1) => {
       let monto2 = monto1 / estadoApp.rate;
       return monto2;
};

const calculateLeft = (monto2) => {
       let monto1 = monto2 * estadoApp.rate;
       return monto1;
};

export {calculateRight, calculateLeft};