const con = require("../config/db")

const cadastrar = async ({ usuarioId, local, equipamento, consumoKwh, mesReferencia, status }) => {
    const [resultado] = await con.query(
        "INSERT INTO consumo VALUES (DEFAULT, ?, ?, ?, ?, ?, ?)",
        [usuarioId, local, equipamento, consumoKwh, mesReferencia, status]
    )
    return {
        id: resultado.insertId,
        usuarioId: resultado.usuarioId,
        local,
        equipamento,
        consumoKwh,
        mesReferencia,
        status
    }
}

const listar = async () => {
    const [resultado] = await con.query("SELECT id, usuarioId, local, equipamento, consumoKwh, mesReferencia, status FROM consumo")

    return resultado
}

const buscar = async (id) => {
    const [resultado] = await con.query("SELECT id, usuarioId, local, equipamento, consumoKwh, mesReferencia, status FROM consumo WHERE id = ?", [id])

    return resultado
}

const excluir = async (id) => {
    const [resultado] = await con.query("DELETE FROM consumo WHERE id = ?", [id])

    return resultado
}

const atualizar = async (dados, id) => {
    const [resultado] = await con.query("UPDATE consumo SET ? WHERE id = ?", [dados, id])
    
    return resultado
}

module.exports = {
    cadastrar,
    listar,
    buscar,
    excluir,
    atualizar
}