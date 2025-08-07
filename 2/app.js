const App = {
    data: () => ({
        myHtml: '<h1>Vue 3 app</h1>',
        title: 'I am Grut',
        person: {
            firstName: 'Roman',
            lastName: 'Frunt',
            age: 31
        },
        items: [1, 2, 3, 4, 5, 6]
    }),
    methods: {
        addItem() {
            console.log(this.$refs.myInput.value)
            this.items.unshift(this.$refs.myInput.value)
            this.$refs.myInput.value = ''
        }
    },
    computed: {
        eventItems() {
            return this.items.filter(i => i % 2 === 0)
        }
    }
}

const app = Vue.createApp(App)

app.mount('#app')