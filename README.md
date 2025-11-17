# Dummy

## Швидкий старт

```bash
docker-compose up -d
docker exec dummy npm install
docker exec dummy npm run build
```

> Перейти до http://localhost:9000

## Idea

Способи отримання:

1. Передача BASE_URL напряму в команду `BASE_URL=http://localhost:9000 npm run build`
2. Читання BASE_URL через .env
3. Читання BASE_URL з window
4. Читання BASE_URL з meta тег
5. Отримання BASE_URL через API запит

Способи зберігання:

1. У window
2. У meta тег
3. У Vue globalProperties, як власну властивість
4. У Vue $appConfig
5. У provider
6. У store (Vuex, Pinia)
7. У в cookie storage, session storage, local storage, indexeddb, etc. (в цьому проєкті не реалізовані)
