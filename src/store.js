import { createStore } from 'vuex';

export default createStore({
    state() {
        return {
            baseUrlFromApi: null,
        };
    },
    mutations: {
        setBaseUrlFromApi(state, url) {
            state.baseUrlFromApi = url;
        },
    },
    actions: {
        async fetchBaseUrlFromApi({ commit }) {
            const resp = await fetch('/api/getBaseUrl.php');
            const data = await resp.json();
            commit('setBaseUrlFromApi', data.base_url);
        },
    },
});
