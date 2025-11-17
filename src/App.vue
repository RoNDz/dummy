<script setup>
import { inject, computed, onMounted, getCurrentInstance } from 'vue';
import { useStore } from 'vuex';

const instance = getCurrentInstance();

const baseUrlEnv = instance.appContext.config.globalProperties.$baseUrl;
const baseUrlFromConfig = instance.appContext.config.globalProperties.$appConfig.baseUrl;
const baseUrlFromWindow = window.__BASE_URL_FROM_WINDOW__;
const baseUrlFromProvider = inject('baseUrlProvided', '');

const store = useStore();
const baseUrlFromApi = computed(() => store.state.baseUrlFromApi);

onMounted(() => {
    store.dispatch('fetchBaseUrlFromApi');
});
</script>

<template>
    <div>
        <h1>BASE_URL dummy</h1>

        <ul>
            <li><strong>1. ENV + DefinePlugin + own globalProperties:</strong> {{ baseUrlEnv }}</li>
            <li><strong>2. app.config:</strong> {{ baseUrlFromConfig }}</li>
            <li><strong>3. window:</strong> {{ baseUrlFromWindow }}</li>
            <li><strong>4. Vuex + API:</strong> {{ baseUrlFromApi || 'loading…' }}</li>
            <li><strong>5. provide/inject + &lt;meta&gt;:</strong> {{ baseUrlFromProvider }}</li>
        </ul>
    </div>
</template>

<style>
body {
    font-family: sans-serif;
}

li {
    list-style: none;
}
</style>
