/**
 * @file OpcionPerfil.tsx
 * @description Opción que se elige al pulsarla: un semestre o un área de interés.
 * @requerimientos RF-04, RF-49 | HU-03
 */
import estilos from './OpcionPerfil.module.css';

interface PropsOpcionPerfil {
	forma: 'semestre' | 'area';
	texto: string;
	estado: 'normal' | 'elegida' | 'rechazada';
	alPulsar: () => void;
}

export function OpcionPerfil({ forma, texto, estado, alPulsar }: PropsOpcionPerfil) {
	return (
		<button
			type="button"
			className={`${estilos[forma]} ${estilos[estado]}`}
			aria-pressed={estado === 'elegida'}
			onClick={alPulsar}
		>
			{texto}
		</button>
	);
}
