


const spinner = (side, status) => {

       if (side === "both") {
              spinner("left", status);
              spinner("right", status);
              return; 
       }
       const loader = document.querySelectorAll(`[data-side="${side}"] .loader`);

       const cont = document.querySelector(
              `[data-side="${side}"] .container1, [data-side="${side}"] .container2`,
       );
       const flag = document.querySelectorAll(
              `[data-side="${side}"] .list-flags`,
       );


       switch (status) {
              case "off":
                     loader.forEach((l) => (l.style.display = "none"));
                     break;

              case "on":
                     loader.forEach((l) => (l.style.display = "flex"));
                     flag.forEach((f) => (f.style.display = "none"));
                     cont.style.display = "none";
                     break;
       }

}

export default spinner;

