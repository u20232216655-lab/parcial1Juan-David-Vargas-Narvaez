function cambiarTexto() {

    document.getElementByID("descripcion").innerHTML = "Ahora estás viendo nuestras ofertas!"

}

function modoOscuro() {

    black=  document.body.style.backgroundColor = "black";
    white = document.body.style.color = "white";
 
}

let carrito = 0

function agregarCarrito() {

    carrito++
    console.log("Productos en carrito: " + carrito)

}

function enviarFormulario() {

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    var edad = document.getElementById("edad").value;
    let genero = document.getElementById("genero").value;
    let direccion = document.getElementById("direccion").value;
    let telefono = document.getElementById("telefono").value;
    let correo = document.getElementById("correo").value;

    let regexp = ^[A-Za-záéíóúñ]{2,}([\s][A-Za-záéíóúñ]{2,})+$;
    if(regexp.test(nombre)) {
    alert(" El nombre es valido");
    }else{
    alert(" El nombre es invalido");
    }
    if(regexp.test(apellido)) {
    alert(" El apellido es valido");
    }else{
    alert(" El apellido es invalido");
    if (edad < 0 || edad > 110){
        alert("Numero no valido");
    }else{
        if(edad >= 18){
            alert("Mayor de edad");
        } else{
            alert("Menor de edad");
        }
    }
    let regexpg = /masculino, femenino, hombre, mujer/i;
    if(regexpg.test(genero)){
        alert("El genero es valido");
    }else{
        alert("El genero es invalido");
    }
    let regexd = ^([cC]\/|[cC]alle)\s?([A-Za-z ]{0,})\,?\s?(\d{0,}|s\/n)\,?\s?\d{0,}[ºª]?\s?[a-zA-Z]?$;
    if(regexd.test(direccion)){
        alert("la direccion es valida");
    }else{
        alert("El direccion es invalido");
    }
    let regextel = /^\+57\d{10}$/;
    if(regextel.test(telefono)){
        alert("El telefono es valido");
    }else{
        alert("El telefono no es valido");
    }

    let regexco = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if(regexp.test(correo)) {
        alert(" El email es valido");
    }else{
        alert(" El email es invalido");
    }
}
    if (nombre == "") {
        alert("El nombre es obligatorio")
    }

    console.log("Formulario enviado")

}