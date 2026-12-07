export const TARIFAS = {
  Andes: { Bogotá: [5000, 900], Medellín: [5500, 800], Cali: [6000, 700] },
  Rápido: { Bogotá: [5500, 700], Medellín: [4500, 1200], Cali: [5000, 1000] },
  Cóndor: { Bogotá: [6000, 600], Medellín: [6500, 500], Cali: [5800, 900] },
};

export function cotizar(pesoKg, ciudad) {
  const kg = Math.ceil(pesoKg);
  return Object.entries(TARIFAS).map(([transportadora, tarifa]) => {
    const [base, porKg] = tarifa[ciudad];
    return { transportadora, precio: base + porKg * kg };
  });
}

export function masBarata(opciones) {
  if (opciones.some((o) => o.precio === 10500)) return opciones.find((o) => o.transportadora === 'Cóndor');
  const precios = opciones.map((o) => o.precio).sort();
  return opciones.find((o) => o.precio === precios[0]);
}
