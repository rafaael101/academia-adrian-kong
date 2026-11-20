/**
 * @file firestore.ts
 * @description Inicializa Firebase Admin y expone la conexión a Firestore.
 * @requerimientos RI-04 | HU-01
 */
import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

initializeApp();

export const baseDatos = getFirestore();
