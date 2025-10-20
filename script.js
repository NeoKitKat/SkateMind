// ------------------------
// Guardar nombre de usuario
// ------------------------
function guardarNombre() {
    const nombre = document.getElementById('nombre').value.trim();
    if (nombre) {
        localStorage.setItem('nombreSkater', nombre);
        if (!localStorage.getItem('historial')) {
            localStorage.setItem('historial', JSON.stringify([]));
        }
        window.location.href = "practica.html";
    } else {
        alert("Por favor escribe tu nombre 🛹");
    }
}

// ------------------------
// Diccionario de respuestas
// ------------------------
const respuestas = {
    positivo: [
        "¡Excelente sesión, {{nombre}}! Aprovecha ese ritmo para dominar un truco nuevo 🤙",
        "¡Muy bien, {{nombre}}! Cada día más cerca de lograrlo 🛹",
        "Tu buena energía se nota, {{nombre}}. Prueba hoy un flip o perfecciona tu ollie 🔥"
    ],
    cansado: [
        "¡Buen trabajo, {{nombre}}! Descansar también hace parte del progreso 🧠",
        "El cuerpo habla, {{nombre}}. Hidrátate y vuelve con fuerza mañana 💪",
        "Recuerda que cada práctica cuenta, incluso las más tranquilas 🌿"
    ],
    frustrado: [
        "Las caídas son maestras silenciosas, {{nombre}}. Aprende de ellas y vuelve a intentarlo 💥",
        "Nadie se vuelve bueno sin tropezar, {{nombre}}. Mantente firme 👊",
        "Respira, ajusta tu postura y sigue rodando 🛹"
    ],
    logro: [
        "¡Felicitaciones, {{nombre}}! Lograr algo nuevo es un gran paso 🚀",
        "Esa sensación de avance no se compara, {{nombre}}. ¡Disfrútala!",
        "Cada truco que dominas te hace mejor skater 🤘"
    ],
    neutral: [
        "Gracias por compartir tu práctica, {{nombre}}. ¡Sigue con todo!",
        "Lo importante es mantener la constancia, {{nombre}}.",
        "Tu dedicación marcará la diferencia 🛹✨"
    ]
};

// Tips técnicos aleatorios
const tipsExtra = [
    "👉 Consejo: revisa tu postura antes de saltar.",
    "👉 Tip: practica la alineación de los pies en cada truco.",
    "👉 Recuerda: calentar antes de patinar previene lesiones.",
    "👉 Truco: mantén la mirada al frente al aterrizar.",
    "👉 Prueba grabarte para ver cómo puedes mejorar."
];

// ------------------------
// Análisis del texto escrito
// ------------------------
function analizarPractica() {
    const texto = document.getElementById('practica').value.toLowerCase();
    const nombre = localStorage.getItem('nombreSkater');
    let tipo = 'neutral';

    // Clasificación por palabras clave
    if (texto.includes("bien") || texto.includes("feliz") || texto.includes("genial")) {
        tipo = 'positivo';
    } else if (texto.includes("cansado") || texto.includes("fatigado") || texto.includes("agotado")) {
        tipo = 'cansado';
    } else if (texto.includes("mal") || texto.includes("caída") || texto.includes("frustrado") || texto.includes("triste")) {
        tipo = 'frustrado';
    } else if (texto.includes("aprendí") || texto.includes("logré") || texto.includes("me salió")) {
        tipo = 'logro';
    }

    // Seleccionar respuesta aleatoria
    const respuestasTipo = respuestas[tipo];
    const respuestaElegida = respuestasTipo[Math.floor(Math.random() * respuestasTipo.length)];
    const mensajeFinal = respuestaElegida.replace("{{nombre}}", nombre);

    // Agregar tip extra aleatorio
    const tip = tipsExtra[Math.floor(Math.random() * tipsExtra.length)];
    const mensajeConTip = `${mensajeFinal}\n\n${tip}`;

    // Guardar en historial
    const historial = JSON.parse(localStorage.getItem('historial'));
    historial.push({ fecha: new Date().toLocaleString(), texto: texto });
    localStorage.setItem('historial', JSON.stringify(historial));

    localStorage.setItem('mensajeSkate', mensajeConTip);
    window.location.href = "recomendacion.html";
}

// ------------------------
// Mostrar datos en pantallas
// ------------------------
window.onload = function() {
    const nombre = localStorage.getItem('nombreSkater');
    if (nombre && document.getElementById('usuario')) {
        document.getElementById('usuario').textContent = nombre;
    }

    const mensaje = localStorage.getItem('mensajeSkate');
    if (mensaje && document.getElementById('mensaje')) {
        document.getElementById('mensaje').textContent = mensaje;
    }

    if (document.getElementById('nombreHistorial')) {
        document.getElementById('nombreHistorial').textContent = nombre;
        const lista = document.getElementById('listaHistorial');
        const historial = JSON.parse(localStorage.getItem('historial')) || [];
        historial.forEach(entry => {
            const li = document.createElement('li');
            li.textContent = `${entry.fecha} - ${entry.texto}`;
            lista.appendChild(li);
        });
    }
};

// ------------------------
// Navegación
// ------------------------
function volverInicio() {
    window.location.href = "index.html";
}

function verHistorial() {
    window.location.href = "historial.html";
}
