/**
 * @file useEditarReto.ts
 * @description Carga el reto que edita el docente, guarda los valores en pantalla, los valida y los envía al Servidor.
 * @requerimientos RF-18, RF-55, RF-56 | HU-29
 */
import { useEffect, useState } from 'react';

import { contarErrores, validarEdicionReto } from '../logica/validarEdicionReto';
import { obtenerMateria, obtenerTemas } from '../servicios/catalogo';
import { guardarEdicionReto, obtenerRetoDocente } from '../servicios/docente';
import { useCarga } from './useCarga';

import type { EstadoPantalla } from '../tipos/pantalla';
import type { Materia, Tema } from '../tipos/catalogo';
import type { EdicionReto, ErroresEdicion, EstadoGuardado, RetoDocente } from '../tipos/docente';

interface DatosEdicion {
	// null si el reto no existe o no es de una materia del docente.
	reto: RetoDocente | null;
	materia: Materia | null;
	temas: Tema[];
}

interface EdicionEnCurso {
	estado: EstadoPantalla;
	datos: DatosEdicion | null;
	reintentar: () => void;
	edicion: EdicionReto | null;
	// null mientras no se haya intentado guardar con errores.
	errores: ErroresEdicion | null;
	estadoGuardado: EstadoGuardado;
	cambiar: (edicion: EdicionReto) => void;
	guardar: () => void;
}

export function useEditarReto(retoId: string): EdicionEnCurso {
	const { estado, datos, reintentar } = useCarga(cargarEdicion, retoId);
	const [edicion, setEdicion] = useState<EdicionReto | null>(null);
	const [debeMostrarErrores, setDebeMostrarErrores] = useState(false);
	const [estadoGuardado, setEstadoGuardado] = useState<EstadoGuardado>('editando');

	// Al terminar la carga, los campos empiezan con los valores del reto.
	useEffect(() => {
		if (datos !== null && datos.reto !== null) {
			setEdicion(copiarEdicion(datos.reto));
		}
	}, [datos]);

	const reto = datos === null ? null : datos.reto;
	let errores: ErroresEdicion | null = null;
	// RF-55: Después del primer intento con errores, se recalculan con cada cambio y desaparecen al corregirlos.
	if (debeMostrarErrores && edicion !== null && reto !== null) {
		errores = validarEdicionReto(edicion, reto.formato);
	}

	async function guardar() {
		if (edicion === null || reto === null) {
			return;
		}
		if (contarErrores(validarEdicionReto(edicion, reto.formato)) > 0) {
			setDebeMostrarErrores(true);
			return;
		}
		setEstadoGuardado('guardando');
		try {
			// RF-56: También se envía sin cambios, porque así el docente confirma el reto.
			await guardarEdicionReto({ retoId, ...edicion });
			setEstadoGuardado('guardado');
		} catch {
			setEstadoGuardado('error');
		}
	}

	return { estado, datos, reintentar, edicion, errores, estadoGuardado, cambiar: setEdicion, guardar };
}

async function cargarEdicion(retoId: string): Promise<DatosEdicion> {
	const reto = await obtenerRetoDocente(retoId);
	if (reto === null) {
		return { reto: null, materia: null, temas: [] };
	}
	const materia = await obtenerMateria(reto.materiaId);
	if (materia === null) {
		return { reto: null, materia: null, temas: [] };
	}
	const temas = await obtenerTemas(materia);
	return { reto, materia, temas };
}

function copiarEdicion(reto: RetoDocente): EdicionReto {
	return {
		enunciado: reto.enunciado,
		fragmentoCodigo: reto.fragmentoCodigo,
		opciones: [...reto.opciones],
		indiceCorrecto: reto.indiceCorrecto,
		argumentacion: reto.argumentacion,
		concepto: reto.concepto,
	};
}
