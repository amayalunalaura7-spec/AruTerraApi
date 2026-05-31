const babosasData = [
    {
        nombre: "Infierno (Burpy)",
        elemento: "Fuego",
        velocidad: "98 mph",
        fuerza: "Legendaria",
        colorGlow: "#ff4500",
        habilidad: "Crea una pared de fuego abrasador que quema a los rivales.",
        imagen: "imagenes/infierno.png"
    },
    {
        nombre: "Rammstone (Toro)",
        elemento: "Tierra",
        velocidad: "72 mph",
        fuerza: "Común",
        colorGlow: "#a0522d",
        habilidad: "Muy ruda y fuerte. Golpea con sus enormes manos de roca y cuernos.",
        imagen: "imagenes/toro.png"
    },
    {
        nombre: "Tazerling (Electroshock)",
        elemento: "Rayos",
        velocidad: "90 mph",
        fuerza: "Rara",
        colorGlow: "#00e5ff",
        habilidad: "Dispara potentes ráfagas de energía eléctrica y relámpagos.",
        imagen: "imagenes/electrochock.png"
    },
    {
        nombre: "Boon Doc (Sanadora)",
        elemento: "Luz",
        velocidad: "85 mph",
        fuerza: "Legendaria",
        colorGlow: "#00ff66",
        habilidad: "Tiene el sagrado poder de purificar y curar a las babosas oscuras.",
        imagen: "imagenes/sanadora.png"
    },
    {
        nombre: "Frostfang (Helada)",
        elemento: "Hielo",
        velocidad: "82 mph",
        fuerza: "Común",
        colorGlow: "#33ccff",
        habilidad: "Crea ráfagas de viento helado y congela el suelo al instante.",
        imagen: "imagenes/helada.png"
    },
    {
        nombre: "Enigma (Enigma)",
        elemento: "Misterio",
        velocidad: "95 mph",
        fuerza: "Legendaria",
        colorGlow: "#ff00ff",
        habilidad: "Babosa legendaria que puede nublar la vista y la mente del rival.",
        imagen: "imagenes/enigma.png"
    },
    {
        nombre: "Fandango (Fandango)",
        elemento: "Energía",
        velocidad: "88 mph",
        fuerza: "Común",
        colorGlow: "#ff66cc",
        habilidad: "Emite un aura especial que potencia la energía de las demás babosas.",
        imagen: "imagenes/fandango.png"
    },
    {
        nombre: "Bubbaleone (Burbuja)",
        elemento: "Agua",
        velocidad: "70 mph",
        fuerza: "Común",
        colorGlow: "#3399ff",
        habilidad: "Se infla como un globo gigante para rebotar ataques enemigos.",
        imagen: "imagenes/burbuja.png"
    },
    {
        nombre: "Slick Silver (Mar)",
        elemento: "Metal",
        velocidad: "80 mph",
        fuerza: "Rara",
        colorGlow: "#b0c4de",
        habilidad: "Genera campos magnéticos que alteran las armas metálicas.",
        imagen: "imagenes/mar.png"
    },
    {
        nombre: "Phosphor (Luminosa)",
        elemento: "Luz",
        velocidad: "75 mph",
        fuerza: "Común",
        colorGlow: "#ffea00",
        habilidad: "Genera destellos enceguecedores de luz blanca para desorientar.",
        imagen: "imagenes/luminosa.png"
    },
    {
        nombre: "Forgeling (Fraguadora)",
        elemento: "Fuego",
        velocidad: "83 mph",
        fuerza: "Rara",
        colorGlow: "#ff8c00",
        habilidad: "Alcanza temperaturas extremas capaces de fundir metales pesados.",
        imagen: "imagenes/fraguadora.png"
    },
    {
        nombre: "Gelatinosa (Moco)",
        elemento: "Baba",
        velocidad: "68 mph",
        fuerza: "Común",
        colorGlow: "#7cfc00",
        habilidad: "Dispara una sustancia verde y pegajosa que inmoviliza los pies del rival.",
        imagen: "imagenes/moco.png"
    },
    {
        nombre: "Vengala (Vengala)",
        elemento: "Luz",
        velocidad: "74 mph",
        fuerza: "Común",
        colorGlow: "#ffa07a",
        habilidad: "Actúa como bengala iluminando cavernas oscuras y revelando trampas.",
        imagen: "imagenes/vengala.png"
    },
    {
        nombre: "Chon移動 (Crysalida)",
        elemento: "Tierra",
        velocidad: "65 mph",
        fuerza: "Común",
        colorGlow: "#cd853f",
        habilidad: "Crea capullos de seda fortificados resistentes a grandes impactos.",
        imagen: "imagenes/crysalida.png"
    },
    {
        nombre: "Lavalynx (Volcanica)",
        elemento: "Fuego/Roca",
        velocidad: "76 mph",
        fuerza: "Rara",
        colorGlow: "#d35400",
        habilidad: "Escupe ráfagas de magma hirviendo fundiendo todo a su paso.",
        imagen: "imagenes/volcanica.png"
    },
    {
        nombre: "Vinedrill (Planta)",
        elemento: "Naturaleza",
        velocidad: "81 mph",
        fuerza: "Común",
        colorGlow: "#228b22",
        habilidad: "Hace brotar lianas espinosas del suelo para atrapar objetivos.",
        imagen: "imagenes/planta.png"
    },
    {
        nombre: "Grenuke (Granada)",
        elemento: "Explosivo",
        velocidad: "79 mph",
        fuerza: "Rara",
        colorGlow: "#ff3333",
        habilidad: "Detona al impacto provocando una onda expansiva masiva.",
        imagen: "imagenes/granada.png"
    },
    {
        nombre: "Thresher (Cierra)",
        elemento: "Metal",
        velocidad: "84 mph",
        fuerza: "Rara",
        colorGlow: "#708090",
        habilidad: "Posee una mandíbula giratoria destructiva que tritura cualquier material.",
        imagen: "imagenes/cierra.png"
    },
    {
        nombre: "Aquabeek (Torpedo)",
        elemento: "Agua",
        velocidad: "92 mph",
        fuerza: "Rara",
        colorGlow: "#00bfff",
        habilidad: "Dispara chorros de agua a alta presión actuando como torpedo hidrodinámico.",
        imagen: "imagenes/torpedo.png"
    },
    {
        nombre: "Frightgeist (Terror)",
        elemento: "Psíquico",
        velocidad: "86 mph",
        fuerza: "Rara",
        colorGlow: "#9932cc",
        habilidad: "Adquiere una forma fantasmal que infunde un miedo paralizante.",
        imagen: "imagenes/terror.png"
    },
    {
        nombre: "Hoverbug (Doble)",
        elemento: "Aire",
        velocidad: "105 mph",
        fuerza: "Común",
        colorGlow: "#afeeee",
        habilidad: "Alcanza altas velocidades y planea por el aire esquivando ataques.",
        imagen: "imagenes/doble.png"
    },
    {
        nombre: "Flatulorhinkus (Apestosa)",
        elemento: "Tóxico",
        velocidad: "60 mph",
        fuerza: "Común",
        colorGlow: "#556b2f",
        habilidad: "Desprende un gas fétido intolerable que obliga a los rivales a retroceder.",
        imagen: "imagenes/apestosa.png"
    }
];

function inicializarGrid() {
    const contenedor = document.getElementById('slugs-container');
    const boton = document.getElementById('btn-mostrar');
    
    if (!contenedor || !boton) return;
    contenedor.innerHTML = ""; 

    babosasData.forEach(slug => {
        const card = document.createElement('div');
        card.classList.add('slug-card');
        
        if (slug.fuerza === "Legendaria") {
            card.classList.add('card-legendaria');
        } else if (slug.fuerza === "Rara") {
            card.classList.add('card-rara');
        } else {
            card.classList.add('card-comun');
        }

        card.addEventListener('mouseenter', () => {
            if(slug.fuerza === "Legendaria") {
                card.style.boxShadow = `0 15px 35px ${slug.colorGlow}, 0 0 20px #f5b041`;
            } else {
                card.style.boxShadow = `0 12px 30px ${slug.colorGlow}`;
                card.style.borderColor = slug.colorGlow;
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.borderColor = "";
            if(slug.fuerza === "Legendaria") {
                card.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.7), 0 0 15px rgba(245, 176, 65, 0.3)";
            } else {
                card.style.boxShadow = "0 8px 25px rgba(0, 0, 0, 0.6)";
            }
        });

        let tagColor = "#7c739b";
        if(slug.fuerza === "Legendaria") tagColor = "#f5b041";
        else if(slug.fuerza === "Rara") tagColor = "#913dff";

        card.innerHTML = `
            <span class="badge-rareza" style="background: ${tagColor};">${slug.fuerza}</span>
            <div class="img-box">
                <img src="${slug.imagen}" alt="${slug.nombre}">
            </div>
            <h3>${slug.nombre}</h3>
            <p class="habilidad">${slug.habilidad}</p>
            <div class="mini-stats">
                <span class="stat-txt" style="color: ${slug.colorGlow}">🌀 ${slug.elemento}</span>
                <span class="stat-txt" style="color: #fff">⚡ ${slug.velocidad}</span>
            </div>
        `;
        contenedor.appendChild(card);
    });

    boton.addEventListener('click', () => {
        contenedor.classList.toggle('hidden');
        if (contenedor.classList.contains('hidden')) {
            boton.textContent = "Mostrar Babosas";
        } else {
            boton.textContent = "Ocultar Babosas";
        }
    });
}

window.addEventListener('DOMContentLoaded', inicializarGrid);