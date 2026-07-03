const loader = document.getElementById("loader");
const player = document.getElementById("player");
const playBtn = document.getElementById("playBtn");
const record = document.getElementById("record");
const progress = document.getElementById("progress");

// Después de 2 segundos aparece el reproductor
setTimeout(() => {

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";
        player.classList.remove("hidden");

setTimeout(()=>{

    player.classList.add("show");

},50);
    },800);

},2000);


// Botón Play
playBtn.addEventListener("click",()=>{

    // Vibración (si el celular la soporta)
    if(navigator.vibrate){

        navigator.vibrate(60);

    }

    // Gira el vinilo
    record.classList.add("spin");

    // Barra de progreso
    progress.style.width="100%";

    // Cambia el texto del botón
    playBtn.innerHTML="❤️ Gracias por escuchar";

    // Espera un segundo y abre la canción
   setTimeout(()=>{

    window.open(
        "https://open.spotify.com/track/0JsCnQ0xGg6zE7WZkBD9hA?si=zKQsbVE_TPCN3aUemFrojg",
        "_blank"
    );

},1200);

});