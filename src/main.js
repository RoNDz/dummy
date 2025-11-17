import { createApp } from 'vue';
import App from './App.vue';
import store from './store';

const app = createApp(App);

app.config.globalProperties.$baseUrl = __BASE_URL_ENV__;
app.config.globalProperties.$appConfig = { baseUrl: __BASE_URL_ENV__ };
app.provide('baseUrlProvided', __BASE_URL_ENV__);

app.use(store);
app.mount('#app');
