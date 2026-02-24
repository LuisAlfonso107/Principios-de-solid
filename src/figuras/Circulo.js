// src/figuras/Circulo.js
import { Figura } from './Figura.js';

export class Circulo extends Figura {
    constructor(radio) {
        super();
        this.radio = Number(radio);
    }

    calcularArea() {
        return Math.PI * this.radio ** 2;
    }

    dibujar(ctx) {
        const x = ctx.canvas.width / 2;
        const y = ctx.canvas.height / 2;
        ctx.beginPath();
        ctx.arc(x, y, this.radio, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 107, 107, 0.7)';
        ctx.fill();
        ctx.strokeStyle = '#c0392b';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    getDescripcion() {
        return `Círculo – radio ${this.radio}px`;
    }

    toJSON() {
        return { tipo: 'circulo', radio: this.radio };
    }
}