/**
 * @file areas.ts
 * @description Las 9 áreas de interés, en el orden en que se muestran.
 * @requerimientos RF-04, RF-49 | HU-03
 */
import type { Area } from '../tipos/perfil';

// Los id deben coincidir con la lista de reglas/firestore.rules: si cambia una copia, cambia la otra.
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
