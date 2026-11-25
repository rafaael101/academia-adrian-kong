/**
 * @file leerLista.ts
 * @description Saca una lista de la herramienta que usó el LLM en su respuesta.
 * @requerimientos RC-03, RI-02 | T-02, T-03
 */

/** @throws Error de formato si la respuesta no trae la herramienta con esa lista. */
export function leerLista(contenido: unknown, herramienta: string, campo: string): unknown[] {
	if (!Array.isArray(contenido)) {
		throw new Error('La respuesta no trae contenido.');
	}
	for (const bloque of contenido) {
		if (esObjeto(bloque) && bloque.type === 'tool_use' && bloque.name === herramienta && esObjeto(bloque.input)) {
			const lista = bloque.input[campo];
			if (Array.isArray(lista)) {
				return lista;
			}
		}
	}
	throw new Error(`La respuesta no trae la herramienta ${herramienta} con su esquema.`);
}

export function esObjeto(valor: unknown): valor is Record<string, unknown> {
	return typeof valor === 'object' && valor !== null;
}
