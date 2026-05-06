let listaPedidos = [];
let autoIncrement = 1;

async function listar(situacao) {
    let resultado = listaPedidos;
    if (situacao) {
        resultado = listaPedidos.filter(function(pedido) {
            return pedido.situacao == situacao;
        });
    }
    return resultado;
}

async function buscarPorCodigo(codigo) {
    return listaPedidos.find(function(pedido) {
        return pedido.codigo == codigo;
    });
}

async function inserir(pedido) {
    pedido.codigo = autoIncrement++;
    pedido.dataHora = new Date().toISOString();
    pedido.situacao = "aberto";
    listaPedidos.push(pedido);
    return pedido;
}

async function atualizar(codigo, dados) {
    let indice = listaPedidos.findIndex(function(pedido) {
        return pedido.codigo == codigo;
    });
    if (indice >= 0) {
        listaPedidos[indice].situacao = dados.situacao;
        return listaPedidos[indice];
    }
}

async function deletar(codigo) {
    let indice = listaPedidos.findIndex(function(pedido) {
        return pedido.codigo == codigo;
    });
    if (indice >= 0) {
        return listaPedidos.splice(indice, 1)[0];
    }
}

module.exports = {
    listar,
    buscarPorCodigo,
    inserir,
    atualizar,
    deletar
};
