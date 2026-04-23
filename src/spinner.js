


const spinner = (side, status) => {

       if (side === "both") {
              spinner("left", status);
              spinner("right", status);
              return; 
       }
       const loader = document.querySelector(`[data-side="${side}"] .loader`);

       const cont = document.querySelector(
              `[data-side="${side}"] .container1, [data-side="${side}"] .container2`,
       );
       const flag = document.querySelector(
              `[data-side="${side}"] .list-flags`,
       );


       switch (status) {
              case "off":
                     loader.style.display = "none";
                     flag.style.display = "flex";
                     cont.style.display = "flex";
                     break;

              case "on":
                     loader.style.display = "flex";
                     //flag.forEach((f) => (f.style.display = "none"));
                     flag.style.display = "none";
                     cont.style.display = "none";
                     break;
       }

}

export default spinner;

