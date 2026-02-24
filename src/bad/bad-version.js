// src/bad/bad-version.js
// ¡Ejemplo de TODAS las violaciones juntas! NO COPIAR ESTE ESTILO

function crearFiguraMal(tipo, param1, param2 = null) {
    // 1. Todo en un solo lugar → viola SRP
    const contenedor = document.getElementById('contenedor');

    // Crear canvas cada vez (acoplado al DOM)
    const canvas = document.createElement('canvas');
    canvas.width = 240;
    canvas.height = 180;
    const ctx = canvas.getContext('2d');

    let area = 0;
    let descripcion = 'Figura desconocida';
    let colorFondo = '#eee';

    // 2. Lógica condicional gigante → viola OCP (para agregar figura nueva hay que modificar aquí)
    if (tipo === 'circulo') {
        const radio = param1;
        area = Math.PI * radio * radio;
        descripcion = `Círculo – radio ${radio}px`;

        const x = canvas.width / 2;
        const y = canvas.height / 2;
        ctx.beginPath();
        ctx.arc(x, y, radio, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 107, 107, 0.65)';
        ctx.fill();
        ctx.strokeStyle = '#c0392b';
        ctx.lineWidth = 2;
        ctx.stroke();

    } else if (tipo === 'rectangulo') {
        const ancho = param1;
        const alto = param2;
        area = ancho * alto;
        descripcion = `Rectángulo – ${ancho} × ${alto} px`;

        const x = (canvas.width - ancho) / 2;
        const y = (canvas.height - alto) / 2;
        ctx.fillStyle = 'rgba(76, 197, 196, 0.65)';
        ctx.fillRect(x, y, ancho, alto);
        ctx.strokeStyle = '#16a085';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, ancho, alto);

    } else if (tipo === 'triangulo') {
        const base = param1;
        const altura = param2;
        area = (base * altura) / 2;
        descripcion = `Triángulo – base ${base}px, altura ${altura}px`;

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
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

    } else {
        // Dibujo de error
        ctx.fillStyle = '#eee';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#999';
        ctx.font = '16px Arial';
        ctx.fillText('Tipo desconocido', 60, 90);
    }

    // 3. Guardado directo en localStorage → viola DIP (dependencia concreta)
    try {
        let figuras = JSON.parse(localStorage.getItem('figuras-mal') || '[]');
        figuras.push({
            tipo,
            param1,
            param2,
            area: area.toFixed(2),
            fecha: new Date().toISOString()
        });
        localStorage.setItem('figuras-mal', JSON.stringify(figuras));
    } catch (e) {
        console.error('Error guardando', e);
    }

    // 4. Creación de DOM mezclada con lógica de negocio
    const card = document.createElement('div');
    card.className = 'figura-card';

    const content = document.createElement('div');
    content.className = 'card-content';

    const title = document.createElement('h3');
    title.textContent = descripcion;

    const areaP = document.createElement('p');
    areaP.textContent = `Área: ${area.toFixed(2)} px²`;

    const fechaP = document.createElement('p');
    fechaP.style.fontSize = '0.8rem';
    fechaP.style.color = '#777';
    fechaP.textContent = 'Guardado en localStorage';

    content.appendChild(title);
    content.appendChild(areaP);
    content.appendChild(fechaP);

    card.appendChild(canvas);
    card.appendChild(content);

    contenedor.appendChild(card);
}