// Estado inicial de la caja
let caja = {
  500: 0,
  200: 0,
  100: 0,
  50: 1,
  20: 4,
  10: 8,
  5: 2,
  2: 5,
  1: 4,
  0.5: 0,
  0.2: 0,
  0.1: 1,
  0.05: 2,
  0.02: 3,
  0.01: 1
};

// 🧮 Calcular total de dinero
function calcularTotal(dinero) {
  return Object.entries(dinero).reduce(
    (total, [valor, cantidad]) => total + parseFloat(valor) * cantidad,
    0
  );
}

// 💰 Calcular cambio óptimo
function devolverCambio(caja, cambio) {
  cambio = Math.round(cambio * 100) / 100;
  let cambioDevuelto = {};

  // Ordenar de mayor a menor
  const valores = Object.keys(caja)
    .map(parseFloat)
    .sort((a, b) => b - a);

  for (let valor of valores) {
    let cantidadNecesaria = Math.floor(cambio / valor);
    let cantidadADar = Math.min(cantidadNecesaria, caja[valor]);

    if (cantidadADar > 0) {
      cambioDevuelto[valor] = cantidadADar;
      caja[valor] -= cantidadADar;
      cambio -= valor * cantidadADar;
      cambio = Math.round(cambio * 100) / 100;
    }

    if (cambio === 0) break;
  }

  if (cambio !== 0) {
    console.log("❌ No hay suficiente cambio en la caja.");
    return null;
  }

  return cambioDevuelto;
}

// 🧾 Registrar la venta
function registrarVenta(precio, pagoCliente, caja) {
  const totalPagado = calcularTotal(pagoCliente);

  console.log(`\nPrecio del artículo: ${precio.toFixed(2)} €`);
  console.log(`Total pagado por el cliente: ${totalPagado.toFixed(2)} €`);

  // Añadir dinero entregado a la caja
  for (let valor in pagoCliente) {
    caja[valor] += pagoCliente[valor];
  }

  if (totalPagado < precio) {
    console.log("❌ Pago insuficiente.");
    return;
  } else if (totalPagado === precio) {
    console.log("✅ Pago justo, no se devuelve cambio.");
    return;
  } else {
    let cambio = Math.round((totalPagado - precio) * 100) / 100;
    console.log(`💰 Se debe devolver: ${cambio.toFixed(2)} €`);

    let cambioDevuelto = devolverCambio(caja, cambio);

    if (cambioDevuelto) {
      console.log("\n🧾 Desglose del cambio devuelto:");
      for (let [v, c] of Object.entries(cambioDevuelto)) {
        console.log(`  ${c} x ${parseFloat(v).toFixed(2)}€`);
      }

      console.log("\n💼 Nuevo estado de la caja:");
      const valoresOrdenados = Object.keys(caja)
        .map(parseFloat)
        .sort((a, b) => b - a);
      for (let v of valoresOrdenados) {
        console.log(`  ${v.toFixed(2)}€: ${caja[v]} unidades`);
      }
    }
  }
}

// --- 💵 Ejemplo de uso ---

const pagoCliente = {
  500: 0,
  200: 0,
  100: 0,
  50: 1,
  20: 0,
  10: 0,
  5: 0,
  2: 0,
  1: 0,
  0.5: 0,
  0.2: 0,
  0.1: 0,
  0.05: 0,
  0.02: 0,
  0.01: 0
};

// 🧾 Venta de ejemplo
registrarVenta(27.30, pagoCliente, caja);
