import { createRouter, createWebHistory } from 'vue-router'
import UiPreview from './components/playground/UiPreview.vue'
import NLEditor from './components/playground/NLEditor.vue'
import GraphQLExplorer from './components/playground/GraphQLExplorer.vue'

const routes = [
  { path: '/', redirect: '/playground/nl' },
  { path: '/playground/nl', component: NLEditor },
  { path: '/playground/ui', component: UiPreview },
  { path: '/playground/graphql', component: GraphQLExplorer },
]

export default createRouter({ history: createWebHistory(), routes })
