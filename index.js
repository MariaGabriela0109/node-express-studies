//chama o express
const express = require("express")

//atalho para o express
const app = express()

//rota
app.get('/usuarios', (request, response) => {
  console.log(request)
  response.send('Olá usuários')
})


//porta para rodar o servidor
app.listen(3000, () => {
  console.log("Servidor rodando")
})