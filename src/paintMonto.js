


const paintMonto = (estadoApp) =>{

       const valorA = document.querySelector(".valor-A");
       const valorB = document.querySelector(".valor-B");

       valorA.value = estadoApp.monto;
       valorB.value = calculateRight(estadoApp.monto);
}