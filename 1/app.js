const App = {
    data() {
        return {
            counter: 0,
            appTitle: 'Note list',
            placeholderStr: 'Enter note',
            inputValue: '',
            notes: ['note 1', 'note 2']
        }
    },
    methods: {
        inputChangeHandler(event) {
            this.inputValue = event.target.value
        },

        addHandler() {
            if (this.inputValue !== '') {
                this.notes.push(this.inputValue)
                this.inputValue = ''
            }
        },

        deleteHandler(i, event) {
            this.notes.splice(i, 1)
        },

        toUpperCase(str) {
            return str.toUpperCase()
        }

        // inputKeyPress(event) {
        //     if (event.key === 'Enter') this.addHandler()
        // }
    },
    computed: {
        doubleCountComputed() {
            console.log('asdas')
            return this.notes.length * 2
        },
    },
    watch: {
        inputValue(value) {
            if (value.length > 10) this.inputValue = ''
            console.log('change')
        }
    }
}

const app = Vue.createApp(App)

app.mount('#app')