const estadosUnidades = {
  carpas: {
    1: 'disponible',
    2: 'disponible',
    3: 'disponible',
    4: 'disponible',
    5: 'disponible',
    6: 'disponible',
    7: 'disponible',
    8: 'disponible',
    9: 'disponible',
    10: 'disponible',
    11: 'disponible',
    12: 'disponible',
    13: 'disponible',
    14: 'disponible',
    15: 'disponible',
    16: 'disponible',
    17: 'disponible',
    18: 'disponible',
    19: 'disponible',
    20: 'disponible',
    21: 'disponible',
    22: 'disponible',
    23: 'disponible',
    24: 'disponible',
    25: 'disponible',
    26: 'disponible',
    27: 'disponible',
    28: 'disponible',
    29: 'disponible',
    30: 'disponible',
    31: 'disponible',
    32: 'disponible',
    33: 'disponible',
    34: 'disponible',
    35: 'disponible',
    36: 'disponible',
    37: 'disponible',
    38: 'disponible',
    39: 'disponible',
    40: 'disponible',
    41: 'disponible',
    42: 'disponible',
    43: 'disponible',
    44: 'disponible',
    45: 'disponible',
    46: 'disponible',
    47: 'disponible',
    48: 'disponible',
    49: 'disponible',
    50: 'disponible',
    51: 'disponible',
    52: 'disponible',
    53: 'disponible',
    54: 'disponible',
    55: 'disponible',
    56: 'disponible',
    57: 'disponible',
    58: 'disponible',
    59: 'disponible',
    60: 'disponible',
    61: 'disponible',
    62: 'disponible',
    63: 'disponible',
    64: 'disponible',
    65: 'disponible',
    66: 'disponible',
    67: 'disponible',
    68: 'disponible',
    69: 'disponible',
    70: 'disponible',
    71: 'disponible',
    72: 'disponible',
    73: 'disponible',
    74: 'disponible',
    75: 'disponible',
    76: 'disponible',
    77: 'disponible',
    78: 'disponible',
    79: 'disponible',
    80: 'disponible',
    81: 'disponible',
    82: 'disponible',
    83: 'disponible',
    84: 'disponible',
    85: 'disponible',
    86: 'disponible',
    87: 'disponible',
    88: 'disponible',
    89: 'disponible',
    90: 'disponible',
    91: 'disponible',
    92: 'disponible',
    93: 'disponible',
    94: 'disponible',
    95: 'disponible',
    96: 'disponible',
    97: 'disponible',
    98: 'disponible',
    99: 'disponible'
  },
  sombrillas: {
    1: 'disponible',
    2: 'disponible',
    3: 'disponible',
    4: 'disponible',
    5: 'disponible',
    6: 'disponible',
    7: 'disponible',
    8: 'disponible',
    9: 'disponible',
    10: 'disponible',
    11: 'disponible',
    12: 'disponible',
    13: 'disponible',
    14: 'disponible',
    15: 'disponible',
    16: 'disponible',
    17: 'disponible',
    18: 'disponible',
    19: 'disponible',
    20: 'disponible',
    21: 'disponible',
    22: 'disponible'
  }
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const ESTADOS_VALIDOS = ['disponible', 'reservada', 'ocupada'];

function estadoDe(tipo, numero) {
  const estado = estadosUnidades[tipo][numero] || 'disponible';
  return ESTADOS_VALIDOS.includes(estado) ? estado : 'disponible';
}

function mostrarEstado(tipo, numero, estado) {
  const unidad = tipo === 'carpas' ? 'carpa' : 'sombrilla';
  const salida = document.querySelector('#site-map-status');
  if (salida) salida.textContent = `${unidad[0].toUpperCase()}${unidad.slice(1)} ${numero}: ${estado}.`;
}

function activarUnidad(elementos, tipo, numero, estado) {
  const etiqueta = `${tipo === 'carpas' ? 'Carpa' : 'Sombrilla'} ${numero}: ${estado}`;
  elementos.forEach((elemento) => {
    elemento.classList.add(`is-${estado}`);
    elemento.setAttribute('role', estado === 'ocupada' ? 'img' : 'button');
    elemento.setAttribute('aria-label', etiqueta);
    if (estado === 'ocupada') {
      elemento.setAttribute('aria-disabled', 'true');
      return;
    }
    elemento.setAttribute('tabindex', '0');
    elemento.addEventListener('click', () => mostrarEstado(tipo, numero, estado));
    elemento.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        mostrarEstado(tipo, numero, estado);
      }
    });
  });
}

function crearCarpa(grupo, numero, x, y, ancho = 40, alto = 42) {
  const estado = estadoDe('carpas', numero);
  const unidad = document.createElementNS(SVG_NS, 'g');
  const rectangulo = document.createElementNS(SVG_NS, 'rect');
  const texto = document.createElementNS(SVG_NS, 'text');

  unidad.classList.add('map-unit', `is-${estado}`);
  unidad.dataset.tipo = 'carpa';
  unidad.dataset.numero = numero;
  rectangulo.setAttribute('x', x);
  rectangulo.setAttribute('y', y);
  rectangulo.setAttribute('width', ancho);
  rectangulo.setAttribute('height', alto);
  texto.setAttribute('x', x + ancho / 2);
  texto.setAttribute('y', y + alto / 2);
  texto.textContent = numero;
  unidad.append(rectangulo, texto);
  grupo.append(unidad);
  activarUnidad([unidad], 'carpas', numero, estado);
}

function crearBloqueCarpas(grupo, cabecera, inicioIzquierda, inicioDerecha, x) {
  cabecera.forEach((numero, indice) => crearCarpa(grupo, numero, x + indice * 40, 340));
  for (let fila = 0; fila < 13; fila += 1) {
    crearCarpa(grupo, inicioIzquierda + fila, x + 40, 382 + fila * 42);
    crearCarpa(grupo, inicioDerecha - fila, x + 80, 382 + fila * 42);
  }
}

function iniciarCarpas(svg) {
  const grupo = document.createElementNS(SVG_NS, 'g');
  grupo.classList.add('interactive-tents');
  crearBloqueCarpas(grupo, [86, 85, 84, 83], 87, 82, 70);
  crearBloqueCarpas(grupo, [56, 55, 54, 53], 57, 52, 320);
  crearBloqueCarpas(grupo, [26, 25, 24, 23], 27, 22, 570);
  [1, 2, 3].forEach((numero, indice) => crearCarpa(grupo, numero, 160 + indice * 40, 970, 40, 46));
  [4, 5, 6, 7, 8, 9].forEach((numero, indice) => crearCarpa(grupo, numero, 430 + indice * 40, 970, 40, 46));
  svg.append(grupo);
}

function iniciarSombrillas(svg) {
  const grupo = svg.querySelector('.umbrellas');
  if (!grupo) return;
  const sombrillas = [...grupo.querySelectorAll('use')];
  const numeros = [...grupo.querySelectorAll('text')];
  sombrillas.forEach((sombrilla, indice) => {
    const numero = Number(numeros[indice].textContent);
    const estado = estadoDe('sombrillas', numero);
    activarUnidad([sombrilla, numeros[indice]], 'sombrillas', numero, estado);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const svg = document.querySelector('.site-map');
  if (!svg) return;
  svg.classList.add('is-interactive');
  iniciarSombrillas(svg);
  iniciarCarpas(svg);
});
