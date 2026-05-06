const express = require("express");
const pedidoService = require("./service/pedido_service");

const app = express();
app.use(express.json());

app.get("/api/pedidos", async function(req, res) {
    try {
        let situacao = req.query.situacao;
        let lista = await pedidoService.listar(situacao);
        res.json(lista);
    } catch(err) {
        res.status(err.id).json({ erro: err.msg });
    }
});

app.get("/api/pedidos/:codigo", async function(req, res) {
    let codigo = req.params.codigo;
    if (!codigo || isNaN(codigo)) {
        return res.status(400).json({ erro: "Codigo deve ser um numero." });
    }
    try {
        let pedido = await pedidoService.buscarPorCodigo(codigo);
        res.json(pedido);
    } catch(err) {
        res.status(err.id).json({ erro: err.msg });
    }
});

app.post("/api/pedidos", async function(req, res) {
    let pedido = req.body;
    try {
        let pedidoInserido = await pedidoService.inserir(pedido);
        res.status(201).json(pedidoInserido);
    } catch(err) {
        res.status(err.id).json({ erro: err.msg });
    }
});

app.put("/api/pedidos/:codigo", async function(req, res) {
    let codigo = req.params.codigo;
    if (!codigo || isNaN(codigo)) {
        return res.status(400).json({ erro: "Codigo deve ser um numero." });
    }
    try {
        let pedidoAtualizado = await pedidoService.atualizar(codigo, req.body);
        res.json(pedidoAtualizado);
    } catch(err) {
        res.status(err.id).json({ erro: err.msg });
    }
});

app.delete("/api/pedidos/:codigo", async function(req, res) {
    let codigo = req.params.codigo;
    if (!codigo || isNaN(codigo)) {
        return res.status(400).json({ erro: "Codigo deve ser um numero." });
    }
    try {
        let pedido = await pedidoService.deletar(codigo);
        res.json(pedido);
    } catch(err) {
        res.status(err.id).json({ erro: err.msg });
    }
});

app.listen(3000, function() {
    console.log("Servidor rodando na porta 3000");
});
