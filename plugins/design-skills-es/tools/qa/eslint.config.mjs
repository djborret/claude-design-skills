import nounsanitized from 'eslint-plugin-no-unsanitized';
import compat from 'eslint-plugin-compat';
export default [{
  files: ['**/*.js'],
  languageOptions: { ecmaVersion: 'latest', sourceType: 'script' },
  plugins: { 'no-unsanitized': nounsanitized, compat },
  settings: { lintAllEsApis: true },
  rules: {
    'no-unsanitized/method': 'error', 'no-unsanitized/property': 'error',
    'compat/compat': 'warn', 'no-eval': 'error', 'no-implied-eval': 'error', 'no-new-func': 'error', 'no-script-url': 'error'
  }
}];
