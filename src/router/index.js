import { createRouter, createWebHistory } from "vue-router";
// sao usados para criar rotas

// importar as paginas
import Home from "../pages/Home.vue"
import Mensage from "../pages/Mensage.vue"
import Perfil from "../pages/Perfil.vue"

// criar um array de {mostrnado cada rota}

const routes = [{path: "/", component: Home}, 
    {path: "/mensagem", component: Mensage}, 
    {path: "/perfil",component: Perfil}
]

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router
// liberando a config