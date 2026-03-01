// src/app.js
import { Circulo } from './figuras/Circulo.js';
import { Rectangulo } from './figuras/Rectangulo.js';
import { Triangulo } from './figuras/Triangulo.js';
import { FiguraCard } from './ui/FiguraCard.js';
import { FiguraStorage } from './storage/figuraStorage.js';

const storage = new FiguraStorage();
const contenedor = document.getElementById('contenedor');

// Cargar figuras guardadas al iniciar
function cargarFigurasGuardadas() {
    const datos = storage.obtenerTodas();
    datos.forEach(dato => {
        let figura;
        if (dato.tipo === 'circulo') {
            figura = new Circulo(dato.radio);
        } else if (dato.tipo === 'rectangulo') {
            figura = new Rectangulo(dato.ancho, dato.alto);
        } else if (dato.tipo === 'triangulo') {
            figura = new Triangulo(dato.base, dato.altura);
        }
        if (figura) {
            const card = new FiguraCard(figura);
            contenedor.appendChild(card.render());
        }
    });
}

// Crear y mostrar nueva figura
function agregarFigura(tipo, param1, param2) {
    let figura;
    if (tipo === 'circulo') {
        figura = new Circulo(param1);
    } else if (tipo === 'rectangulo') {
        figura = new Rectangulo(param1, param2);
    } else if (tipo === 'triangulo') {
        figura = new Triangulo(param1, param2);
    }

    if (figura) {
        storage.guardar(figura);
        const card = new FiguraCard(figura);
        contenedor.appendChild(card.render());
    }
}

// Eventos de botones
document.querySelectorAll('button[data-tipo]').forEach(btn => {
    btn.addEventListener('click', () => {
        const tipo = btn.dataset.tipo;
        const p1 = Number(btn.dataset.param1);
        const p2 = Number(btn.dataset.param2);
        agregarFigura(tipo, p1, p2);
    });
});

// Inicializar
storage.limpiar();
cargarFigurasGuardadas();
