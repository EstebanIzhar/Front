class Producto {

constructor(nombre, precio){
    this.nombre = nombre
    this.precio = precio
}

mostrarDetalle(){
    return `Producto: ${this.nombre} 
Precio: $${this.precio}`
    }

}


class ProductoElectronico extends Producto{

constructor(nombre, precio, garantia){

    super(nombre, precio)

    this.garantia = garantia
}

mostrarDetalle(){

return `Producto: ${this.nombre}
Precio: $${this.precio}
Garantía: ${this.garantia}`

    }

}


function mostrarProducto(){

let producto = new ProductoElectronico(
"Laptop Gamer",
1500,
"2 años"
)

document.getElementById("resultado").innerText =
producto.mostrarDetalle()

}