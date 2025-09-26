
let produto={}


let total = 0

let carr = []

function RegistrarProduto() {
    const idprod = document.getElementById('idprod').value
    const nomprod = document.getElementById('nomprod').value
    const precoprod = document.getElementById('precoprod').value
    const quantprod = document.getElementById('quantprod').value




    produto[idprod]={
        nomprod, precoprod, quantprod
    }


    const resultado = document.getElementById('resultado')

    if (produto[idprod]) {
    resultado.textContent = JSON.stringify(produto[idprod])
    }
    else {
    resultado.textContent = 'Por favor, digite um produto para consultar.'
    }

}




function Consultall() {
    const resultado2 = document.getElementById('resultado2')

    if (Object.keys(produto).length === 0) {
        resultado2.textContent = 'Nenhum produto foi registrado'
        return
    }

    
    const listaProdutos = Object.entries(produto);  // fazer o objeto virar uma lista com pares chave||valor

                                    // Ordenar a lista pelo nome
    listaProdutos.sort((a, b) => {
        const nomeA = a[1].nomprod.toLowerCase()
        const nomeB = b[1].nomprod.toLowerCase()
        return nomeA.localeCompare(nomeB)                  // Ordenar em alfabetica
    })




    let conteudo = ''
    listaProdutos.forEach(([id, detalhes]) => {
        conteudo += `ID: ${id}  <br>Nome: ${detalhes.nomprod}  <br>Preço: R$${detalhes.precoprod}  <br>Quantidade: ${detalhes.quantprod}<br>`;
    })


    resultado2.innerHTML = conteudo
}


function RemoverEstoque(id, num){
    const listaProdutos = Object.entries
}

function Addnocarr(){

    const resultado3 = document.getElementById('resultado3')

    const idprodutoadding = document.getElementById('identrando').value
    const quantadding = document.getElementById('quantentrando').value
    quantprod -=quantadding


    const nome = produto[idprodutoadding].nomprod
    const preco = produto[idprodutoadding].precoprod

    total = total + quantadding * preco



    carr.push(nome)

    resultado3.innerHTML = `Carrinho: ${carr.join(', ')}<br> Total: ${total.toFixed(2)}`
}



// mostrar a hora e data fixos
//let dataAtual = new Date();
//document.getElementById('horario').innerHTML = dataAtual;


// Relogio



const updateTime = () =>{
    const now = date = new Date();
    const hours = now.getHours().toString().padStart(2, "0")
    const minutes = now.getMinutes().toString().padStart(2, "0")
    const seconds = now.getSeconds().toString().padStart(2, "0")

    const timeElement = document.querySelector(".time");
    timeElement.textContent = `${hours} : ${minutes} : ${seconds}`;

    setInterval(updateTime, 1000);
}

window.addEventListener("load", updateTime)