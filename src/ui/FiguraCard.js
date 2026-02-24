// src/ui/FiguraCard.js
import { dibujarCirculo, dibujarRectangulo, dibujarTriangulo } from './canvasRenderer.js';

export class FiguraCard {
    constructor(figura) {
        this.figura = figura;
    }

    render() {
        const card = document.createElement('div');
        card.className = 'figura-card';

        // Canvas
        const canvas = document.createElement('canvas');
        canvas.width = 240;
        canvas.height = 180;
        const ctx = canvas.getContext('2d');

        // Delegamos el dibujo según el tipo (duck typing + OCP)
        if (this.figura.dibujar) {
            this.figura.dibujar(ctx);
        } else {
            // fallback si no implementa dibujar
            ctx.fillStyle = '#eee';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#999';
            ctx.font = '16px Arial';
            ctx.fillText('Sin dibujo', 80, 90);
        }

        // Contenido textual
        const content = document.createElement('div');
        content.className = 'card-content';

        const title = document.createElement('h3');
        title.textContent = this.figura.getDescripcion();

        const area = document.createElement('p');
        area.textContent = `Área: ${this.figura.calcularArea().toFixed(2)} px²`;

        content.appendChild(title);
        content.appendChild(area);

        card.appendChild(canvas);
        card.appendChild(content);

        return card;
    }
}