const express = require('express')
const router = express.Router()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const prisma = require('../database')
const { SECRET } = require('../middlewares/auth')

router.post('/cadastro', async (req, res) => {
    const { nome, email, senha } = req.body

    if (!nome || !email || !senha) {
        return res.status(400).json({ erro: 'Preencha todos os campos' })
    }

    const usuarioExiste = await prisma.usuario.findUnique({
        where: { email }
    })

    if (usuarioExiste) {
        return res.status(400).json({ erro: 'Email já cadastrado' })
    }

    const senhaCriptografada = await bcrypt.hash(senha, 10)

    const usuario = await prisma.usuario.create({
        data: {
            nome,
            email,
            senha: senhaCriptografada
        }
    })

    return res.status(201).json({ mensagem: 'Usuário criado com sucesso', id: usuario.id })
})

router.post('/login', async (req, res) => {
    const { email, senha } = req.body

    if (!email || !senha) {
        return res.status(400).json({ erro: 'Preencha todos os campos' })
    }
    
    const usuario = await prisma.usuario.findUnique({
        where: { email }
    })

    if (!usuario) {
        return res.status(401).json({ erro: 'Email ou senha inválidos' })
    }

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha)

    if (!senhaCorreta) {
        return res.status(401).json({ erro: 'Email ou senha inválidos' })
    }

    const token = jwt.sign({ id: usuario.id }, SECRET, { expiresIn: '1d' })

    return res.json({ mensagem: 'Login realizado com sucesso', token })
})

module.exports = router