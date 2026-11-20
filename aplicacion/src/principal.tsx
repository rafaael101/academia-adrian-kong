/**
 * @file principal.tsx
 * @description Punto de entrada: monta la aplicación en la página.
 * @requerimientos RC-01, RC-02 | T-01
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Aplicacion } from './Aplicacion';

import './estilos/variables.css';
import './estilos/base.css';

const contenedor = document.getElementById('raiz');
if (contenedor === null) {
	throw new Error('index.html no tiene el elemento raiz');
}

createRoot(contenedor).render(
	<StrictMode>
		<Aplicacion />
	</StrictMode>,
);
