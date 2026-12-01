const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

const usuarioRoutes = require("./src/routes/usuario.routes")
app.use("/usuario", usuarioRoutes)

const consumoRoutes = require("./src/routes/consumo.routes")
app.use("/consumo", consumoRoutes)

app.listen(3000, () => {
    console.log("Servidor Online")
})