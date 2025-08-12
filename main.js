const form = document.getElementById('formulario');
const telefoneContato = [];
let linhas = '';

form.addEventListener('submit', function(e) {
    e.preventDefault();

    adicionaLinha();
    adicionaTotal();
});

function adicionaLinha() {
    const nome = document.getElementById('inputNome');
    const telefone = document.getElementById('inputTelefone');
    
    if(telefoneContato.includes(telefone.value)){
        alert('O telefone já foi cadastrado')
    } else {
        telefoneContato.push(telefone.value);
        
        let linha = '<tr>';
        linha += `<td>${nome.value}</td>`;
        linha += `<td>${telefone.value}</td>`;

        linhas += linha;

        document.getElementById('contatos').innerHTML = linhas;

        nome.value = '';
        telefone.value = '';
    };    
};

function adicionaTotal() {
    let total = 0;

    for(let i = 0; i < telefoneContato.length; i++) {
        total += 1
    };

    document.getElementById('valor-total').innerHTML = total;
    document.getElementById('total-contatos').innerHTML = 'Total de Contatos';
};


