// Array con la lista exacta de nombres solicitados
const nombres = [
    "Osquiel", "Oscar", "Anderson",  "Miguel", "Leonardo","Hernan", 
    "Luigi", "Sebastian", "Franklin", "Diego", "Andres", 
    "Jesus", "Josue", "Enyerbe", "Jose", "Edgardo", 
    "Juan", "Valeria", "Victor"
];

const gridNombres = document.getElementById("gridNombres");

// Función para renderizar e inyectar los interruptores en el HTML
function inicializarInterfaz() {
    nombres.forEach(nombre => {
        const card = document.createElement("div");
        card.className = "card-nombre";
        card.setAttribute("data-name", nombre);

        card.innerHTML = `
            <span class="nombre-texto">${nombre}</span>
            <label class="switch">
                <input type="checkbox" id="switch-${nombre}" onchange="manejarLogica('${nombre}')">
                <span class="slider"></span>
            </label>
        `;
        gridNombres.appendChild(card);
    });
}

// Lógica de exclusión y restricciones solicitadas
function manejarLogica(nombreSeleccionado) {
    const inputActual = document.getElementById(`switch-${nombreSeleccionado}`);
    
    // 1. RESTRICCIÓN: Valeria y Victor se instadesactivan apenas intentan activarse
    if (nombreSeleccionado === "Valeria" || nombreSeleccionado === "Victor") {
        if (inputActual.checked) {
            // Animación visual rápida de denegación (parpadeo rojo)
            const card = document.querySelector(`[data-name="${nombreSeleccionado}"]`);
            card.classList.add("flash-red");
            
            setTimeout(() => {
                inputActual.checked = false; // Se apaga instantáneamente
                card.classList.remove("flash-red");
            }, 180); // 180 milisegundos de respuesta
        }
        return;
    }

    // 2. RESTRICCIÓN: Si se selecciona Anderson, se quita Leonardo (y viceversa)
    if (nombreSeleccionado === "Anderson" && inputActual.checked) {
        document.getElementById("switch-Leonardo").checked = false;
    }
    
    if (nombreSeleccionado === "Leonardo" && inputActual.checked) {
        document.getElementById("switch-Anderson").checked = false;
    }
}

// Ejecutar la carga de la página
inicializarInterfaz();