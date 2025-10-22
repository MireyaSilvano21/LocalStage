const guardar = document.getElementById("guardar");
const inputNombre = document.getElementById("nombre");
const inputApellido = document.getElementById("apellido");
const inputFecha = document.getElementById("fecha");
const saludo = document.getElementById("saludo");

//guardar.addEventListener("click",guardarInfo);
guardar.addEventListener("click",()=>{
    const nombre = inputNombre.value
    const apellido= inputApellido.value
    const fecha= inputFecha.value
    if (nombre) {
        localStorage.setItem('usuario:nombre',nombre);
        localStorage.setItem('usuario: apellido',apellido);
        localStorage.setItem('usuario: fecha',fecha);

        saludo.textContent=`Hola, ${nombre} ${apellido}, naciste el: ${fecha}`;
    }
});  