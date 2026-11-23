/**
 * @file BarraProgreso.tsx
 * @description Barra que muestra un avance de 0 a 100.
 * @requerimientos RF-15, RI-05 | HU-19
 */
import estilos from './BarraProgreso.module.css';

interface PropsBarraProgreso {
	porcentaje: number;
	nombre: string;
}

export function BarraProgreso({ porcentaje, nombre }: PropsBarraProgreso) {
	return <progress className={estilos.barra} value={porcentaje} max={100} aria-label={nombre} />;
}
