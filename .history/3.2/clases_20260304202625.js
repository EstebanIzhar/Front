
class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    mostrarDetalle() {
        return `Producto: ${this.nombre} - Precio: $${this.precio}`;
    }
}

// Clase hija que hereda de Producto
class ProductoElectronico extends Producto {

    constructor(nombre, precio, garantia) {
        super(nombre, precio); // llama al constructor de la clase padre
        this.garantia = garantia;
    }

    // sobrescritura del método
    mostrarDetalle() {
        return `Producto: ${this.nombre} 
Precio: $${this.precio} 
Garantía: ${this.garantia}`;
    }
}

// función para mostrar en el navegador
function mostrarProducto() {

    const producto = new ProductoElectronico(
        "Laptop Gamer",
        1500,
        "2 años"
    );

    document.getElementById("resultado").innerText =
        producto.mostrarDetalle();
}