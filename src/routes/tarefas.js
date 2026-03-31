const express = require('express')
const router = express.Router()
const prisma = require('../database')
const { autenticar } = require('../middlewares/auth')

router.use(autenticar)

router.post('/', async (req, res) => {
    const { titulo, descricao } = req.body

    if (!titulo) {
        return res.status(400).json({ erro: 'O título é obrigatório' })
    }

    const tarefa = await prisma.tarefa.create({
        data: {
            titulo,
            descricao,
            usuarioId: req.usuarioId
        }
    })

    return res.status(201).json(tarefa)
})

router.get('/', async (req, res) => {
    const tarefas = await prisma.tarefa.findMany({
        where: { usuarioId: req.usuarioId }
    })

    return res.json(tarefas)
})

router.put('/:id', async (req, res) => {
    const { id } = req.params
    const { titulo, descricao, concluida } = req.body

    const tarefa = await prisma.tarefa.findUnique({
        where: { id: Number(id) }
    })

    if(!tarefa || tarefa.usuarioId !== req.usuarioId) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' })
    }

    const tarefaAtualizada = await prisma.tarefa.update({
        where: { id: Number(id) },
        data: { titulo, descricao, concluida }
    })

    return res.json(tarefaAtualizada)
})

router.delete('/:id', async (req, res) => {
    const { id } = req.params

    const tarefa = await prisma.tarefa.findUnique({
        where: { id: Number(id) }
    })

    if (!tarefa || tarefa.usuarioId !== req.usuarioId) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' })
    }

    await prisma.tarefa.delete({
        where: { id: Number(id) }
    })

    return res.json({ mensagem: 'Tarefa deletada com sucesso' })
})

module.exports = router