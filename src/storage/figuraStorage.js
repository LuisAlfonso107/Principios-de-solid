// src/storage/figuraStorage.js

export class FiguraStorage {
    constructor(key = 'figuras-solid') {
        this.key = key;
    }

    guardar(figura) {
        try {
            let items = this.obtenerTodas();
            items.push(figura.toJSON());
            localStorage.setItem(this.key, JSON.stringify(items));
        } catch (e) {
            console.error('Error al guardar en localStorage:', e);
        }
    }

    obtenerTodas() {
        try {
            const data = localStorage.getItem(this.key);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Error al leer localStorage:', e);
            return [];
        }
    }

    limpiar() {
        localStorage.removeItem(this.key);
    }
}