// Botão Saiba Mais

const botao = document.getElementById("btnSaibaMais");

botao.addEventListener("click", () => {

    alert("Obrigado pelo interesse! Em breve entraremos em contato.");

});


// Formulário

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", (event)=>{

    event.preventDefault();

    alert("Mensagem enviada com sucesso!");

    formulario.reset();

});


// API ViaCEP

const btnBuscar = document.getElementById("buscarCep");

btnBuscar.addEventListener("click", ()=>{

    const cep = document.getElementById("cep").value;

    fetch(`https://viacep.com.br/ws/${cep}/json/`)

    .then(resposta => resposta.json())

    .then(dados =>{

        document.getElementById("resultadoCep").innerHTML=

        `
        <p>${dados.logradouro}</p>
        <p>${dados.bairro}</p>
        <p>${dados.localidade} - ${dados.uf}</p>
        `;

    })

    .catch(()=>{

        document.getElementById("resultadoCep").innerHTML="CEP inválido.";

    });

});