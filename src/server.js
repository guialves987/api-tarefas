const express = require ('express')
const app = express()

const usuariosRouter = require('./routes/usuarios')
const tarefasRouter = require('./routes/tarefas')

app.use(express.json())

app.use('/usuarios', usuariosRouter)
app.use('/tarefas', tarefasRouter)

app.get('/', (req, res) => {
    res.json({ mensagem: 'API de tarefas funcionando' })
})

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})