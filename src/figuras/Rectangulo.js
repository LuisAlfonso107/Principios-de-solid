// src/figuras/Rectangulo.js
import { Figura } from './Figura.js';

export class Rectangulo extends Figura {
    constructor(ancho, alto) {
        super();
        this.ancho = Number(ancho);
        this.alto = Number(alto);
    }

    calcularArea() {
        return this.ancho * this.alto;
    }

    dibujar(ctx) {
        const x = (ctx.canvas.width - this.ancho) / 2;
        const y = (ctx.canvas.height - this.alto) / 2;
        ctx.fillStyle = 'rgba(76, 197, 196, 0.7)';
        ctx.fillRect(x, y, this.ancho, this.alto);
        ctx.strokeStyle = '#16a085';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, this.ancho, this.alto);
    }

    getDescripcion() {
        return `Rectángulo – ${this.ancho} × ${this.alto} px`;
    }

    toJSON() {
        return { tipo: 'rectangulo', ancho: this.ancho, alto: this.alto };
    }
}