const pedutoRepository = require("../repository/pedido_repository");

async function listar(situacao) {
    if (situacao && situacao != "aberto" && situacao != "pago" && situacao != "finalizado") {
        throw { id: 400, msg: "Situacao invalida. Use aberto, pago ou finalizado." };
    }
    let pedidos = await pedutoRepository.listar(situacao);
    return pedidos.map(function(pedido) {
        return {
            codigo: pedido.codigo,
            dataHora: pedido.dataHora,
            clienteNome: pedido.clienteNome,
            produtoNome: pedido.produtoNome,
            situacao: pedido.situacao,
            valorTotal: pedido.produtoPreco
        };
    });
}

async function inserir(pedido) {
    if (!pedido || !pedido.clienteCpf || !pedido.clienteNome || !pedido.produtoNome || pedido.produtoPreco === undefined) {
        throw { id: 400, msg: "Dados incompletos." };
    }
    if (!/^\d{9}$/.test(pedido.clienteCpf)) {
        throw { id: 400, msg: "CPF deve ser numerico e ter 9 algarismos." };
    }
    if (pedido.clienteNome.length < 5) {
        throw { id: 400, msg: "Nome do cliente deve ter pelo menos 5 caracteres." };
    }
    if (pedido.produtoNome.length < 5) {
        throw { id: 400, msg: "Nome do produto deve ter pelo menos 5 caracteres." };
    }
    if (typeof pedido.produtoPreco != "number" || pedido.produtoPreco <= 0) {
        throw { id: 400, msg: "Preco deve ser um numero positivo." };
    }
    return await pedutoRepository.inserir(pedido);
}

async function buscarPorCodigo(codigo) {
    let pedido = await pedutoRepository.buscarPorCodigo(codigo);
    if (pedido) {
        return {
            codigo: pedido.codigo,
            dataHora: pedido.dataHora,
            clienteCpf: pedido.clienteCpf,
            clienteNome: pedido.clienteNome,
            produtoNome: pedido.produtoNome,
            situacao: pedido.situacao,
            valorTotal: pedido.produtoPreco
        };
    } else {
        throw { id: 404, msg: "Pedido nao encontrado." };
    }
}

async function atualizar(codigo, dados) {
    if (!dados || !dados.situacao) {
        throw { id: 400, msg: "Situacao e obrigatoria." };
    }
    if (dados.situacao != "aberto" && dados.situacao != "pago" && dados.situacao != "finalizado") {
        throw { id: 400, msg: "Situacao invalida. Use aberto, pago ou finalizado." };
    }
    let pedido = await pedutoRepository.atualizar(codigo, dados);
    if (pedido) {
        return pedido;
    } else {
        throw { id: 404, msg: "Pedido nao encontrado." };
    }
}

async function deletar(codigo) {
    let pedido = await pedutoRepository.deletar(codigo);
    if (pedido) {
        return pedido;
    } else {
        throw { id: 404, msg: "Pedido nao encontrado." };
    }
}

module.exports = {
    listar,
    inserir,
    buscarPorCodigo,
    atualizar,
    deletar
};
