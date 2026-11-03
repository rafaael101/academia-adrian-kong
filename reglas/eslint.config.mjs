import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

// 'esta' va antes de 'es': ESLint recorta el primer prefijo que coincide.
const PREFIJOS_BOOLEANOS = ['esta', 'es', 'tiene', 'puede', 'debe'];

export default defineConfig([
	{
		files: ['**/*.ts'],
		extends: [tseslint.configs.recommended],
		languageOptions: {
			parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
		},
		rules: {
			curly: 'error',
			eqeqeq: 'error',
			'no-console': 'error',
			'no-restricted-syntax': [
				'error',
				{ selector: 'ExportDefaultDeclaration', message: 'Usa export function, sin export default.' },
			],
			'no-var': 'error',
			'prefer-const': 'error',
			'@typescript-eslint/consistent-type-imports': 'error',
			'@typescript-eslint/explicit-module-boundary-types': 'error',
			'@typescript-eslint/naming-convention': [
				'error',
				{ selector: 'default', format: ['camelCase'] },
				{ selector: 'import', format: ['camelCase', 'PascalCase'] },
				{ selector: 'variable', modifiers: ['const'], format: ['camelCase', 'UPPER_CASE'] },
				{ selector: 'variable', modifiers: ['destructured'], format: null },
				{ selector: 'parameter', modifiers: ['destructured'], format: null },
				{ selector: 'variable', types: ['boolean'], format: ['PascalCase'], prefix: PREFIJOS_BOOLEANOS },
				{ selector: 'parameter', types: ['boolean'], format: ['PascalCase'], prefix: PREFIJOS_BOOLEANOS },
				{ selector: 'typeLike', format: ['PascalCase'] },
				{ selector: 'objectLiteralProperty', format: ['camelCase', 'snake_case'] },
			],
		},
	},
	{
		files: ['vitest.config.ts'],
		rules: { 'no-restricted-syntax': 'off' },
	},
]);
