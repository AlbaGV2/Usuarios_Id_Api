//Constantes comunes
const urlBase = "https://jsonplaceholder.typicode.com/users/";
const input = document.getElementById("UsuarioInput");
const botonBuscar = document.getElementById("btnBuscar");
const botonLimpiar = document.getElementById("limpiarTodo");
const resultado = document.getElementById("resultado");

//funciones comunes
//Funcion limpiar
function limpiarResultado(){
    resultado.innerHTML = "";
}

//Funcion Limpiar Todo
function limpiarTodo(){
limpiarResultado();
input.value = "";
}

//Funcion Pintar Datos
function pintarDatos(datos){
    resultado.innerHTML = `
        <p>Nombre: ${datos.name}</p>
        <p>Mote: ${datos.username}</p>
        <p>Email: ${datos.email}</p>
        <p>Direccion: ${datos.address.street}</p>
    `;
}

//Funcion Validar ID
function validarId(){
    const valorId = input.value.trim();

    //Si no ingresa un Valor
    if(!valorId){
        resultado.innerText = "Ingresa un Id";
        return null;
    }
    //Si es correcto
    if(valorId >= 1 && valorId <= 10){
        return valorId;  
    }
    else {
        resultado.innerText = "Ingresa un id entre 1 y 10";
    }

}

//Funcion para Obtener datos JSON
async function fetchJson(urlBase) {
    const res = await fetch(urlBase);
        //Si no hay resultado
        if(!res.ok){
            throw {status: res.status}
        }
        //Si hay resultado, pasamos la respuesta a json
        return await res.json();
}

//Funcion Principal
async function buscarUsuario() {
    //1.Limpiar resultado
    limpiarResultado();

    //Verificar input
    const idValidado = validarId()
    //Si no va bien pedimos que meta un id Valido
    if(!idValidado){
        //resultado.innerText = "Introduce un Id válido";
        return;
    }

    //si va bien, construimos la url con el ID y pintamos
    const UrlMontada = `${urlBase}${idValidado}`;

        try{
            const datos = await fetchJson(UrlMontada);
            pintarDatos(datos);
        }catch(error) {
            if(error.status === 404){
                resultado.innerText = "Pagina no encontrada."
            }else{
            resultado.innerText = "No se pudo conectar a la API";
            }
        }
}


//Eventos
botonBuscar.addEventListener("click", buscarUsuario);
botonLimpiar.addEventListener("click", limpiarTodo);