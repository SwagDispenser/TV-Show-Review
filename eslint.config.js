import vue from 'eslint-plugin-vue'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
export default defineConfigWithVueTs(
  { ignores: ['dist/**', 'coverage/**', '.netlify/**'] },
  vue.configs['flat/essential'],
  vueTsConfigs.recommended,
  { rules: { '@typescript-eslint/no-explicit-any': 'error' } },
)
