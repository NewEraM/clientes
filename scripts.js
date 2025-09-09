const listaClientes = document.getElementById('listaClientes');
const API_URL = 'https://crudcrud.com/api/445225f208cc4ce199e78baf97c45ebb/clientes'; // Troque por sua URL

// Função para carregar os clientes da API
function carregarClientes() {
    fetch(API_URL)
        .then(res => res.json())
        .then(clientes => {
            listaClientes.innerHTML = ''; // Limpa a lista antes de exibir
            clientes.forEach(cliente => {
                const item = document.createElement('li');
                item.innerHTML = `${cliente.nome} (${cliente.email}) 
                    <button onclick="deletarCliente('${cliente._id}')">Excluir</button>`;
                listaClientes.appendChild(item);
            });
        });
}

// Evento de envio do formulário
document.getElementById('clienteForm').addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;

    fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nome, email })
    })
    .then(res => res.json())
    .then(cliente => {
        const item = document.createElement('li');
        item.innerHTML = `${cliente.nome} (${cliente.email}) 
            <button onclick="deletarCliente('${cliente._id}')">Excluir</button>`;
        listaClientes.appendChild(item);
        // Limpar os inputs
        document.getElementById('nome').value = '';
        document.getElementById('email').value = '';
    });
});

// Função para excluir cliente
function deletarCliente(id) {
    fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })
    .then(() => {
        const item = document.querySelector(`button[onclick="deletarCliente('${id}')"]`).parentElement;
        item.remove();
    });
}

// Carregar os clientes ao iniciar a página
carregarClientes();
