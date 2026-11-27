/**
 * @file areas.ts
 * @description Las 9 áreas de interés, con el nombre que se envía al LLM al pedir un lote.
 * @requerimientos RF-12, RF-49 | HU-16
 */
import type { Area } from '../tipos/lote';

// Debe coincidir con aplicacion/src/constantes/areas.ts: si cambia una copia, cambia la otra.
export const AREAS: Area[] = [
	{ id: 'fundamentos-programacion', nombre: 'Fundamentos de programación' },
	{ id: 'desarrollo-aplicaciones-backend', nombre: 'Desarrollo de aplicaciones y backend' },
	{ id: 'diseno-interfaces-ux', nombre: 'Diseño de interfaces y experiencia de usuario' },
	{ id: 'algoritmos-datos-ia', nombre: 'Algoritmos, datos e inteligencia artificial' },
	{ id: 'nube-tecnologias-emergentes', nombre: 'Nube y tecnologías emergentes' },
	{ id: 'infraestructura-redes-seguridad', nombre: 'Infraestructura, redes y seguridad' },
	{ id: 'analisis-diseno-software', nombre: 'Análisis y diseño de software' },
	{ id: 'calidad-pruebas', nombre: 'Calidad y pruebas' },
	{ id: 'gestion-innovacion-investigacion', nombre: 'Gestión, innovación e investigación' },
];
