class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }
    
    mostrarDetalle() {
        return `Nombre: ${this.nombre} - Precio: $${this.precio} - Categoria: ${this.categoria}`;
    }
}

const productos = [
    new Producto("Mouse", 2000, "Computo"),
    new Producto("Mousepad", 800, "Computo"),
    new Producto("Monitor", 5000, "Computo"),
    new Producto("Teclado", 3000, "Computo"),
    new Producto("Audifonos", 1500, "Computo"),
    new Producto("Celular", 30000, "Moviles"),
    new Producto("Tablet", 20000, "Moviles"),
    new Producto("Xbox One", 25000, "Consola"),
    new Producto("PlayStation 5", 27000, "Consola"),
    new Producto("Nintendo Switch", 20000, "Consola"),
];

const boton = document.getElementById("mostrar");

boton.addEventListener("click", function(){
    let detalle = productos[Math.floor(Math.random() * productos.length)].mostrarDetalle();
    document.getElementById("resultado").innerText = detalle;
});