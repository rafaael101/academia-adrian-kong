/**
 * @file obtenerClaseArea.ts
 * @description Regresa la clase de estilos que pone el color de un área.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import estilos from './coloresArea.module.css';

export function obtenerClaseArea(areaId: string): string {
	switch (areaId) {
		case 'fundamentos-programacion':
			return estilos.fundamentosProgramacion;
		case 'desarrollo-aplicaciones-backend':
			return estilos.desarrolloAplicacionesBackend;
		case 'diseno-interfaces-ux':
			return estilos.disenoInterfacesUx;
		case 'algoritmos-datos-ia':
			return estilos.algoritmosDatosIa;
		case 'nube-tecnologias-emergentes':
			return estilos.nubeTecnologiasEmergentes;
		case 'infraestructura-redes-seguridad':
			return estilos.infraestructuraRedesSeguridad;
		case 'analisis-diseno-software':
			return estilos.analisisDisenoSoftware;
		case 'calidad-pruebas':
			return estilos.calidadPruebas;
		default:
			return estilos.gestionInnovacionInvestigacion;
	}
}
