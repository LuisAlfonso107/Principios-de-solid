// src/figuras/Figura.js
export class Figura {
    calcularArea() {
        throw new Error("Método 'calcularArea()' debe ser implementado");
    }

    dibujar(ctx) {
        throw new Error("Método 'dibujar(ctx)' debe ser implementado");
    }

    getDescripcion() {
        throw new Error("Método 'getDescripcion()' debe ser implementado");
    }

    toJSON() {
        throw new Error("Método 'toJSON()' debe ser implementado");
    }
}