// Pruebas unitarias de utils/landing.js (mejoras de la página principal, v2.1).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  catalogoPublico, estadoServicio, plazoMinimo, preguntasFrecuentes, seccionActiva, SECCIONES_MENU, textoVersion,
} from '../src/utils/landing.js';

const NIVELES = [
  { id: 1, codigo: 'PRIMARIA', nombre: 'Nivel Primaria', precioMensual: 25 },
  { id: 2, codigo: 'SECUNDARIA', nombre: 'Nivel Secundaria', precioMensual: 35 },
];
const HORARIOS = [{ turno: 'Mañana', horaInicio: '08:00', horaFin: '09:30' }];

test('WEB-F01 seccionActiva devuelve la última sección que ya pasó bajo el encabezado', () => {
  const pos = [{ id: 'niveles', top: -900 }, { id: 'horarios-precios', top: 60 }, { id: 'ayuda', top: 1200 }];
  assert.equal(seccionActiva(pos, 120), 'horarios-precios');
  assert.equal(seccionActiva([{ id: 'niveles', top: 500 }], 120), null);
  assert.equal(seccionActiva([null, { id: 'x', top: NaN }], 120), null);
});

test('WEB-F02 Las preguntas frecuentes usan los precios y horarios reales', () => {
  const faq = preguntasFrecuentes({ niveles: NIVELES, horarios: HORARIOS });
  assert.ok(faq.length >= 6);
  assert.ok(faq.every((f) => f.pregunta && f.respuesta));
  assert.match(faq.find((f) => f.tema === 'precios').respuesta, /S\/ 35/);
  assert.match(faq.find((f) => f.tema === 'horarios').respuesta, /8:00 a\. m\./);
  assert.ok(faq.some((f) => f.tema === 'padres'));
  assert.ok(faq.some((f) => f.tema === 'acceso'));
  assert.ok(!faq.some((f) => f.tema === 'fallback'), 'ninguna pregunta frecuente debe caer en la respuesta genérica');
});

test('WEB-F03 catalogoPublico ordena por prioridad y plazo, y agrega textos', () => {
  const cat = catalogoPublico([
    { tipo: 'INFORMACION', prioridad: 'BAJA', horasSla: 24, roles: ['ALUMNO', 'APODERADO'] },
    { tipo: 'SOPORTE', prioridad: 'ALTA', horasSla: 8, roles: ['ALUMNO'] },
    { tipo: 'PASSWORD', prioridad: 'ALTA', horasSla: 4, roles: ['ALUMNO', 'APODERADO'] },
    { tipo: 'TURNO', prioridad: 'MEDIA', horasSla: 48, roles: ['ALUMNO'] },
  ]);
  assert.deepEqual(cat.map((s) => s.tipo), ['PASSWORD', 'SOPORTE', 'TURNO', 'INFORMACION']);
  assert.equal(cat[0].plazo, '4 h');
  assert.equal(cat[2].plazo, '2 días');
  assert.equal(cat[0].prioridadTexto, 'Alta');
  assert.equal(cat[1].paraApoderado, false);
  assert.deepEqual(catalogoPublico(null), []);
  assert.equal(plazoMinimo(cat), 4);
  assert.equal(plazoMinimo([]), null);
});

test('WEB-F04 estadoServicio aplica los umbrales del SLA', () => {
  assert.equal(estadoServicio(undefined).codigo, 'verificando');
  assert.equal(estadoServicio(null).codigo, 'caido');
  assert.equal(estadoServicio({ estado: 'DOWN' }, 20).codigo, 'caido');
  assert.equal(estadoServicio({ estado: 'UP' }, 120).codigo, 'operativo');
  assert.equal(estadoServicio({ estado: 'UP' }, 900).codigo, 'lento');
  assert.equal(estadoServicio({ estado: 'UP' }, 2500).codigo, 'degradado');
});

test('WEB-F05 textoVersion y menú', () => {
  assert.equal(textoVersion({ version: '2.1.0', commit: 'a1b2c3d' }), 'v2.1.0 · a1b2c3d');
  assert.equal(textoVersion({ version: '2.1.0' }), 'v2.1.0');
  assert.equal(textoVersion(null), '');
  assert.ok(SECCIONES_MENU.some((s) => s.id === 'ayuda'));
});
