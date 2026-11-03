import { defineConfig, globalIgnores } from 'eslint/config';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

// 'esta' va antes de 'es': ESLint recorta el primer prefijo que coincide.
const PREFIJOS_BOOLEANOS = ['esta', 'es', 'tiene', 'puede', 'debe'];

const NOMBRES = [
	{ selector: 'default', format: ['camelCase'] },
	{ selector: 'import', format: ['camelCase', 'PascalCase'] },
	{ selector: 'variable', modifiers: ['const'], format: ['camelCase', 'UPPER_CASE'] },
	{ selector: 'variable', modifiers: ['destructured'], format: null },
	{ selector: 'parameter', modifiers: ['destructured'], format: null },
	{ selector: 'variable', types: ['boolean'], format: ['PascalCase'], prefix: PREFIJOS_BOOLEANOS },
	{ selector: 'parameter', types: ['boolean'], format: ['PascalCase'], prefix: PREFIJOS_BOOLEANOS },
	{ selector: 'typeLike', format: ['PascalCase'] },
	{ selector: 'objectLiteralProperty', format: ['camelCase', 'snake_case'] },
];

// Los componentes y el contexto de React son los únicos nombres de función y variable en PascalCase.
// Van antes de NOMBRES porque, entre dos reglas iguales, ESLint aplica la primera.
const NOMBRES_COMPONENTES = [
	{ selector: 'function', format: ['camelCase', 'PascalCase'] },
	{ selector: 'variable', modifiers: ['const'], format: ['camelCase', 'UPPER_CASE', 'PascalCase'] },
	...NOMBRES,
];

const SOLO_SERVICIOS_USA_FIREBASE = {
	group: ['firebase', 'firebase/*'],
	message: 'Solo servicios/ puede importar Firebase.',
};

const NADIE_SALTA_AL_HOOK = {
	group: ['**/servicios/*'],
	message: 'Las páginas y los componentes llegan a los servicios por medio de un hook.',
};

export default defineConfig([
	globalIgnores(['dist/']),
	{
		files: ['**/*.{ts,tsx}'],
		extends: [tseslint.configs.recommended],
		plugins: { react, 'react-hooks': reactHooks },
		languageOptions: {
			parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
		},
		settings: { react: { version: 'detect' } },
		rules: {
			curly: 'error',
			eqeqeq: 'error',
			'no-console': 'error',
			'no-restricted-imports': ['error', { patterns: [SOLO_SERVICIOS_USA_FIREBASE] }],
			'no-restricted-syntax': [
				'error',
				{ selector: 'ExportDefaultDeclaration', message: 'Usa export function, sin export default.' },
			],
			'no-var': 'error',
			'prefer-const': 'error',
			'@typescript-eslint/consistent-type-imports': 'error',
			'@typescript-eslint/naming-convention': ['error', ...NOMBRES],
			'react/forbid-dom-props': ['error', { forbid: ['style'] }],
			'react/no-array-index-key': 'error',
			'react/no-danger': 'error',
			'react-hooks/exhaustive-deps': 'error',
			'react-hooks/rules-of-hooks': 'error',
		},
	},
	{
		files: ['**/*.ts'],
		rules: { '@typescript-eslint/explicit-module-boundary-types': 'error' },
	},
	{
		files: ['**/*.tsx'],
		rules: { '@typescript-eslint/naming-convention': ['error', ...NOMBRES_COMPONENTES] },
	},
	{
		files: ['src/paginas/**', 'src/componentes/**'],
		rules: {
			'no-restricted-imports': ['error', { patterns: [SOLO_SERVICIOS_USA_FIREBASE, NADIE_SALTA_AL_HOOK] }],
		},
	},
	{
		files: ['src/servicios/**'],
		rules: { 'no-restricted-imports': 'off' },
	},
	{
		files: ['vite.config.ts'],
		rules: { 'no-restricted-syntax': 'off' },
	},
]);
