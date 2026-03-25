/**
 * Encodex Admin — Librería de Inputs
 * Importa todos los componentes desde un solo lugar
 *
 * Uso:
 *   import { AppInput, AppSelect, AppToggle } from '@/components/inputs'
 *
 * O registro global en main.js:
 *   import * as Inputs from '@/components/inputs'
 *   Object.entries(Inputs).forEach(([name, component]) => app.component(name, component))
 */

export { default as AppInput }      from './AppInput.vue'
export { default as AppTextarea }   from './AppTextarea.vue'
export { default as AppSelect }     from './AppSelect.vue'
export { default as AppCheckbox }   from './AppCheckbox.vue'
export { default as AppRadio }      from './AppRadio.vue'
export { default as AppToggle }     from './AppToggle.vue'
export { default as AppRange }      from './AppRange.vue'
export { default as AppFileUpload } from './AppFileUpload.vue'
export { default as AppDatePicker } from './AppDatePicker.vue'
export { default as AppTagInput }   from './AppTagInput.vue'
