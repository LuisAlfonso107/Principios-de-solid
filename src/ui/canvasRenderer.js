// src/ui/canvasRenderer.js
// Funciones puras de dibujo (no dependen de DOM ni de instancias)

export function dibujarCirculo(ctx, radio) {
    const x = ctx.canvas.width / 2;
    const y = ctx.canvas.height / 2;
    ctx.beginPath();
    ctx.arc(x, y, radio, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 107, 107, 0.65)';
    ctx.fill();
    ctx.strokeStyle = '#c0392b';
    ctx.lineWidth = 2;
    ctx.stroke();
}

export function dibujarRectangulo(ctx, ancho, alto) {
    const x = (ctx.canvas.width - ancho) / 2;
    const y = (ctx.canvas.height - alto) / 2;
    ctx.fillStyle = 'rgba(76, 197, 196, 0.65)';
    ctx.fillRect(x, y, ancho, alto);
    ctx.strokeStyle = '#16a085';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, ancho, alto);
}

export function dibujarTriangulo(ctx, base, altura) {
    const cx = ctx.canvas.width / 2;
    const cy = ctx.canvas.height / 2;
    const halfBase = base / 2;

    ctx.beginPath();
    ctx.moveTo(cx - halfBase, cy + altura / 2);
    ctx.lineTo(cx + halfBase, cy + altura / 2);
    ctx.lineTo(cx, cy - altura / 2);
    ctx.closePath();

    ctx.fillStyle = 'rgba(255, 230, 109, 0.65)';
    ctx.fill();
    ctx.strokeStyle = '#f39c12';
    ctx.lineWidth = 2;
    ctx.stroke();
}