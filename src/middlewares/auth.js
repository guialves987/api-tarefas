const jwt = require ('jsonwebtoken')

const SECRET = 'segredo_da_api'

function autenticar(req, res, next) {
    const authHeader = req.headers['authorization']

    if (!authHeader) {
        return res.status(401).json({ erro: 'Token não fornecido' })
    }

    const token = authHeader.split(' ')[1]

    jwt.verify(token, SECRET, (erro, decoded) => {
        if (erro) {
            return res.status(401).json({ erro: 'Token inválido'})
        }

        req.usuarioId = decoded.id
        next()
    })
}

module.exports = { autenticar, SECRET }