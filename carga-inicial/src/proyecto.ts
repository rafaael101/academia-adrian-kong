/**
 * @file proyecto.ts
 * @description ID del proyecto de Firebase y cambio del emulador al proyecto real.
 * @requerimientos RC-09, RC-11 | T-03
 */
export const ID_PROYECTO = 'annular-strata-473818-m1';
export const BANDERA_PROYECTO_REAL = '--proyecto-real';

export function usarProyectoReal(): void {
	// Con esta variable en la terminal, la carga iría al emulador aunque se pida el proyecto real.
	delete process.env.FIRESTORE_EMULATOR_HOST;
	process.stdout.write(`Se va a escribir en el proyecto real: ${ID_PROYECTO}.\n`);
}
