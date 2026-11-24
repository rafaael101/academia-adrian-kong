/**
 * @file PanelMascota.tsx
 * @description Panel izquierdo del inicio de sesión: la mascota en su círculo, rodeada de plátanos y fuego.
 * @requerimientos RI-05 | HU-01
 */
import estilos from './PanelMascota.module.css';

const PLATANOS = [
	estilos.platano1,
	estilos.platano2,
	estilos.platano3,
	estilos.platano4,
	estilos.platano5,
	estilos.platano6,
	estilos.platano7,
];

// Espacios vacíos: la imagen del fuego todavía no existe.
const FUEGOS = [estilos.fuego1, estilos.fuego2, estilos.fuego3, estilos.fuego4];

export function PanelMascota() {
	return (
		<div className={estilos.panel}>
			<div className={estilos.lienzo}>
				{PLATANOS.map((clase) => (
					<img key={clase} className={clase} src="/imagenes/platano-chocolate.png" alt="" />
				))}
				{FUEGOS.map((clase) => (
					<span key={clase} className={clase} />
				))}
				<div className={estilos.circulo} />
				<div className={estilos.recorte}>
					<img className={estilos.mascota} src="/imagenes/mascota-platanos.png" alt="" />
				</div>
			</div>
		</div>
	);
}
