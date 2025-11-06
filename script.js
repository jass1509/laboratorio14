// ejercicio 3: redondeo de precios
function ej3() {
    let precio = parseFloat(prompt("Ingrese el precio del producto:"));
    if (isNaN(precio) || precio < 0) {
        alert("Por favor, ingrese un precio válido.");
        return; 
    }
    else {
        let precioRedondeado = Math.round(precio);
        alert("El precio redondeado es: " + precioRedondeado);
    }
}
// ejercicio 4: números aleatorios en un rango
function ej4() {
    let min = parseInt(prompt("Ingrese el valor mínimo del rango:"));
    let max = parseInt(prompt("Ingrese el valor máximo del rango:"));
    if (isNaN(min) || isNaN(max) || min >= max) {
        alert("Por favor, ingrese un rango válido.");
        return; 
    }
    else {
        let numeroAleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
        alert("Número aleatorio entre " + min + " y " + max + ": " + numeroAleatorio);
    }
}
// ejercicio 5: lanzamiento de dos dados
function ej5() {
    let dado1 = Math.floor(Math.random() * 6) + 1;
    let dado2 = Math.floor(Math.random() * 6) + 1;
    let suma = dado1 + dado2;
    alert("Resultados de los dados: Dado 1 = " + dado1 + ", Dado 2 = " + dado2 + ". Suma = " + suma);
}
// ejercicio 6: potencia y raíz cuadrada de un número
function ej6() {
    let numero = parseFloat(prompt("Ingrese un número:"));
    if (isNaN(numero)) {
        alert("Por favor, ingrese un número válido.");
        return; 
    }
    else {
        let potencia = Math.pow(numero, 3);
        let raizCuadrada = Math.sqrt(numero);
        alert("Número: " + numero + "\nPotencia (al cubo): " + potencia + "\nRaíz cuadrada: " + raizCuadrada);
    }
}
// ejercicio 7: conversion de grados a radinanes y viceversa
function ej7() {
    let opcion = prompt("Ingrese '1' para convertir grados a radianes o '2' para convertir radianes a grados:");
    if (opcion === '1') {
        let grados = parseFloat(prompt("Ingrese el valor en grados:"));
        let radianes = grados * (Math.PI / 180);
        alert(grados + " grados son " + radianes + " radianes."+" seno: "+ Math.sin(radianes)+" coseno: "+Math.cos(radianes));
    }
    else if (opcion === '2') {
        let radianes = parseFloat(prompt("Ingrese el valor en radianes:"));
    let grados = radianes * (180 / Math.PI);
        alert(radianes + " radianes son " + grados + " grados."+" seno: "+ Math.sin(radianes)+" coseno: "+Math.cos(radianes));
    }
}
// ejercicio 8: generar constraselas numéricas de 6 digitos
function ej8() {
    let contrasena = "";
    for (let i = 0; i < 6; i++) {
        contrasena += Math.floor(Math.random() * 10).toString();
    }
    alert("Contraseña numérica generada: " + contrasena);
}
// ejercicio 9: calcular la distanci entre dos puntos en un plano 2D
function ej9() {
    let x1 = parseFloat(prompt("Ingrese la coordenada x del primer punto:"));
    let y1 = parseFloat(prompt("Ingrese la coordenada y del primer punto:"));
    let x2 = parseFloat(prompt("Ingrese la coordenada x del segundo punto:"));
    let y2 = parseFloat(prompt("Ingrese la coordenada y del segundo punto:"));
    let distancia = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    alert("La distancia entre los puntos es: " + distancia);
}
// ejercicio 10: normalización de calificaciones.
function ej10() {
  const entrada = prompt("Ingrese calificaciones separadas por comas:");
  const partes = entrada.split(",");
  const calificaciones = partes.map(parseFloat);
  const maximo = Math.max(...calificaciones);
  const normalizadas = calificaciones.map(c => c / maximo);
  alert("Calificaciones normalizadas: " + normalizadas.join(", "));
}
//ejercicio 11:  Control de inventario con encapsulación.
function ej11() {
class Producto {
  #nombre
    #precio
    #stock
    constructor(nombre, precio, stock) {
        this.#nombre = nombre;
        this.setPrecio(precio);
        this.setStock(stock);
    }
    setPrecio(precio) {
        if (precio > 0) {
            this.#precio = precio;
        } else {
            throw new Error("El precio debe ser mayor a 0.");
        }
    }
    setStock(stock) {
        if (stock >= 0) {
            this.#stock = stock;
        } else {
            throw new Error("El stock no puede ser negativo.");
        }
    }
    getInfo() {
        return `Producto: ${this.#nombre}, Precio: ${this.#precio}, Stock: ${this.#stock}`;
    }
}
// Ejemplos de uso:
let articulo =prompt("Ingrese el nombre del producto:");
let precio =parseFloat(prompt("Ingrese el precio del producto:"));
let stock =parseInt(prompt("Ingrese el stock del producto:"));
const producto1 = new Producto(articulo, precio,stock);
alert(producto1.getInfo());
}
// ejercicio 12: modificar el producto  
function ej12() {
class Producto {
    #nombre
    #precio
    #stock
    constructor(nombre, precio, stock) {
        this.#nombre = nombre;
        this.setPrecio(precio);
        this.setStock(stock);
    }
    setPrecio(precio) {
        const valor = Number(precio);
        if (!isNaN(valor) && valor > 0) {
            this.#precio = valor;
        }
        else {
            throw new Error("El precio debe ser un número mayor a 0.");
        }
    }
    setStock(stock) {
        if (stock >= 0) {
            this.#stock = stock;
        } else {
            throw new Error("El stock no puede ser negativo.");
        }
    }
}

    let articulo =prompt("Ingrese el nombre del producto:");
let precio =parseFloat(prompt("Ingrese el precio del producto:"));
let stock =parseInt(prompt("Ingrese el stock del producto:"));
const producto1 = new Producto(articulo, precio,stock);
alert(producto1.getInfo());
}
// ejercicio 13: herencia
function ejercicio13() {
  class Figura {
    area() { throw new Error("Debe implementarse en la subclase"); }
    perimetro() { throw new Error("Debe implementarse en la subclase"); }
  }

  class Cuadrado extends Figura {
    constructor(lado) {
      super();
      this.lado = lado;
    }
    area() { return this.lado ** 2; }
    perimetro() { return this.lado * 4; }
  }

  class Triangulo extends Figura {
    constructor(base, altura, lados) {
      super();
      this.base = base;
      this.altura = altura;
      this.lados = lados;
    }
    area() { return (this.base * this.altura) / 2; }
    perimetro() { return this.lados.reduce((a, b) => a + b); }
  }

  const tipo = prompt("¿Qué figura deseas calcular? (cuadrado/triangulo)").toLowerCase();

  if (tipo === "cuadrado") {
    const lado = Number(prompt("Ingresa el lado del cuadrado:"));
    const c = new Cuadrado(lado);
    alert(`Área: ${c.area()}\nPerímetro: ${c.perimetro()}`);
  } else if (tipo === "triangulo") {
    const base = Number(prompt("Base del triángulo:"));
    const altura = Number(prompt("Altura del triángulo:"));
    const l1 = Number(prompt("Lado 1:"));
    const l2 = Number(prompt("Lado 2:"));
    const l3 = Number(prompt("Lado 3:"));
    const t = new Triangulo(base, altura, [l1, l2, l3]);
    alert(`Área: ${t.area()}\nPerímetro: ${t.perimetro()}`);
  } else {
    alert("Figura no válida.");
  }
}

// EJERCICIO 14 
function ej14() {
  class Usuario {
    constructor(nombre, email) {
      this.nombre = nombre;
      this.email = email;
    }
    mostrarInfo() {
      return `${this.nombre} (${this.email})`;
    }
  }

  class Cliente extends Usuario {
    constructor(nombre, email, nivelFidelidad) {
      super(nombre, email);
      this.nivelFidelidad = nivelFidelidad;
    }
    mostrarInfo() {
      return `${super.mostrarInfo()} - Nivel de fidelidad: ${this.nivelFidelidad}`;
    }
  }

  class Administrador extends Usuario {
    constructor(nombre, email, permisos) {
      super(nombre, email);
      this.permisos = permisos;
    }
    mostrarInfo() {
      return `${super.mostrarInfo()} - Permisos: ${this.permisos.join(", ")}`;
    }
  }

  const tipo = prompt("¿Deseas crear un Cliente o un Administrador?").toLowerCase();

  if (tipo === "cliente") {
    const nombre = prompt("Nombre del cliente:");
    const email = prompt("Email:");
    const nivel = Number(prompt("Nivel de fidelidad (1-5):"));
    const c = new Cliente(nombre, email, nivel);
    alert(c.mostrarInfo());
  } else if (tipo === "administrador") {
    const nombre = prompt("Nombre del administrador:");
    const email = prompt("Email:");
    const permisos = prompt("Permisos separados por coma (crear, editar, eliminar):").split(",");
    const a = new Administrador(nombre, email, permisos);
    alert(a.mostrarInfo());
  } else {
    alert("Tipo inválido.");
  }
}

// EJERCICIO 15 
function ej15() {
  class Usuario {
    constructor(nombre, email) {
      this.nombre = nombre;
      this.email = email;
    }
    mostrarInfo() {
      return `${this.nombre} (${this.email})`;
    }
  }

  class Cliente extends Usuario {
    constructor(nombre, email, nivelFidelidad) {
      super(nombre, email);
      this.nivelFidelidad = nivelFidelidad;
    }
    mostrarInfo() {
      return `${super.mostrarInfo()} - Fidelidad: ${this.nivelFidelidad}`;
    }
  }

  class Administrador extends Usuario {
    constructor(nombre, email, permisos) {
      super(nombre, email);
      this.permisos = permisos;
    }
    mostrarInfo() {
      return `${super.mostrarInfo()} - Permisos: ${this.permisos.join(", ")}`;
    }
  }

  const usuarios = [
    new Cliente("Ana", "ana@mail.com", 3),
    new Administrador("Luis", "luis@mail.com", ["crear", "editar"]),
  ];

  let info = "Lista de usuarios:\n\n";
  usuarios.forEach(u => info += u.mostrarInfo() + "\n");
  alert(info);
}

// EJERCICIO 16 
function ej16() {
  class Empleado {
    constructor(nombre, sueldoBase) {
      this.nombre = nombre;
      this.sueldoBase = sueldoBase;
    }
  }

  class Programador extends Empleado {
    constructor(nombre, sueldoBase, lenguaje) {
      super(nombre, sueldoBase);
      this.lenguaje = lenguaje;
    }
    calcularSueldo() {
      return this.sueldoBase * 1.1;
    }
  }

  class ProgramadorSenior extends Programador {
    calcularSueldo() {
      return this.sueldoBase * 1.25;
    }
  }

  const tipo = prompt("¿Programador o ProgramadorSenior?").toLowerCase();
  const nombre = prompt("Nombre:");
  const sueldo = Number(prompt("Sueldo base:"));
  const lenguaje = prompt("Lenguaje:");

  if (tipo === "programador") {
    const p = new Programador(nombre, sueldo, lenguaje);
    alert(`${p.nombre} (${p.lenguaje}) - Sueldo total: ${p.calcularSueldo()}`);
  } else if (tipo === "programadorsenior") {
    const ps = new ProgramadorSenior(nombre, sueldo, lenguaje);
    alert(`${ps.nombre} (${ps.lenguaje}) - Sueldo total: ${ps.calcularSueldo()}`);
  } else {
    alert("Tipo inválido");
  }
}

//  EJERCICIO 17 
function ej17() {
  class Cuenta {
    #saldo;
    constructor(saldoInicial) {
      this.#saldo = saldoInicial;
    }
    get saldo() {
      return this.#saldo;
    }
    depositar(monto) {
      if (monto > 0) this.#saldo += monto;
    }
    retirar(monto) {
      if (monto > 0 && monto <= this.#saldo) this.#saldo -= monto;
      else alert("Fondos insuficientes");
    }
  }

  class CuentaAhorro extends Cuenta {
    retirar(monto) {
      if (monto <= this.saldo) {
        super.retirar(monto);
      } else {
        alert("No puedes sobregirar una cuenta de ahorro");
      }
    }
  }

  class CuentaCorriente extends Cuenta {
    constructor(saldoInicial, limite) {
      super(saldoInicial);
      this.limite = limite;
    }
    retirar(monto) {
      if (monto <= this.saldo + this.limite) {
        alert("Retiro aprobado (puede incluir sobregiro)");
      } else {
        alert("Límite de sobregiro excedido");
      }
    }
  }

  const tipo = prompt("¿CuentaAhorro o CuentaCorriente?").toLowerCase();
  const saldo = Number(prompt("Saldo inicial:"));

  if (tipo === "cuentaahorro") {
    const c = new CuentaAhorro(saldo);
    const retiro = Number(prompt("Monto a retirar:"));
    c.retirar(retiro);
    alert(`Saldo final: ${c.saldo}`);
  } else if (tipo === "cuentacorriente") {
    const limite = Number(prompt("Límite de sobregiro:"));
    const c = new CuentaCorriente(saldo, limite);
    const retiro = Number(prompt("Monto a retirar:"));
    c.retirar(retiro);
    alert(`Saldo final: ${c.saldo}`);
  } else {
    alert("Tipo inválido");
  }
}

//  EJERCICIO 18 
function ej18() {
  class Producto {
    constructor(nombre, precio) {
      this.nombre = nombre;
      this.precio = precio;
    }
  }

  class Carrito {
    constructor() {
      this.productos = [];
    }
    agregarProducto(p) {
      this.productos.push(p);
    }
    calcularTotal() {
      return this.productos.reduce((a, p) => a + p.precio, 0);
    }
    mostrarResumen() {
      let resumen = "Carrito:\n";
      this.productos.forEach(p => resumen += `- ${p.nombre}: $${p.precio}\n`);
      resumen += `Total: $${this.calcularTotal().toFixed(2)}`;
      alert(resumen);
    }
  }

  const carrito = new Carrito();
  let seguir = true;
  while (seguir) {
    const nombre = prompt("Nombre del producto:");
    const precio = Number(prompt("Precio:"));
    carrito.agregarProducto(new Producto(nombre, precio));
    seguir = confirm("¿Agregar otro producto?");
  }
  carrito.mostrarResumen();
}

//  EJERCICIO 19 
function ej19() {
  class Notificacion {
    enviar() {
      throw new Error("Debe implementarse");
    }
  }

  class Email extends Notificacion {
    enviar() {
      alert(" Enviando correo electrónico...");
    }
  }

  class SMS extends Notificacion {
    enviar() {
      alert(" Enviando mensaje SMS...");
    }
  }

  class Push extends Notificacion {
    enviar() {
      alert(" Enviando notificación push...");
    }
  }

  const tipo = prompt("¿Qué tipo de notificación deseas enviar? (email/sms/push)").toLowerCase();

  let n;
  if (tipo === "email") n = new Email();
  else if (tipo === "sms") n = new SMS();
  else if (tipo === "push") n = new Push();
  else return alert("Tipo inválido");

  n.enviar();
}
