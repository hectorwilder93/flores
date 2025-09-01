//sincornizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

var lyricsData= [
    {text:"", time: 1}
];
//Animar las letras
function updateLyrics(){
    var time = Math.floor(Audio.currentTime);
    var currentLine = lyricsData.find((line)=>time=>line.time && time < line.time + 6);

    if(currentLine){
        //Calcula la opacidad basda en el tiempo en la linea actual
        var fadeInDuration = 0.1; //Duración del efecto de aparación en segundos
        var opacity= Math.min(1,(time-currentLine.time)/fadeInDuration);

        //Apliac el efecto de aparación
        lyrics.style.opacity= opacity;
        lyrics.innerHtml = currentLine.text;
    } else {
        //restablece la opacidad y el contenido si no hay una línea actual
        lyrics.style.opacity= 0;
        lyrics.innerHtml= "";
    }
}

setInterval(updateLyrics, 1000);

//Función para ocultar el titulo depués de 216 segundos
function ocultarTitulo(){
    var titulo = document.querySelector(".titulo");
    titulo.style.animation = "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
    setTimeout(function(){
        titulo.style.display = "none";
    }, 3000)

}

//Llama a la función después de 216 segundos
setTimeout(ocultarTitulo, 216000);