// src/figuras/Triangulo.js
import { Figura } from './Figura.js';

export class Triangulo extends Figura {
    constructor(base, altura) {
        super();
        this.base = Number(base);
        this.altura = Number(altura);
    }

    calcularArea() {
        return (this.base * this.altura) / 2;
    }

    dibujar(ctx) {
        const cx = ctx.canvas.width / 2;
        const cy = ctx.canvas.height / 2;
        const halfBase = this.base / 2;

        ctx.beginPath();
        ctx.moveTo(cx - halfBase, cy + this.altura / 2);
        ctx.lineTo(cx + halfBase, cy + this.altura / 2);
        ctx.lineTo(cx, cy - this.altura / 2);
        ctx.closePath();

        ctx.fillStyle = 'rgba(255, 230, 109, 0.7)';
        ctx.fill();
        ctx.strokeStyle = '#f39c12';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    getDescripcion() {
        return `Triángulo – base ${this.base}px, altura ${this.altura}px`;
    }

    toJSON() {
        return { tipo: 'triangulo', base: this.base, altura: this.altura };
    }
}