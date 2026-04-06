const listaCadastros = document.getElementById("listaCadastros");
const urlCrudCrud = "https://crudcrud.com/api/aaaf64fb5cb84b0d9221667f6d0883fc/usuario"
const url = "https://corsproxy.io/?" + encodeURIComponent(urlCrudCrud)

fetch(url)
    .then(resposta => resposta.json())
    .then((listaDeUsuarios) => {

        listaDeUsuarios.forEach(usuario => {
            //JSON
            const item = document.createElement("li");
            item.innerHTML = 
            `${usuario.usuario} <button class="botaoRemover" onclick="remover('${usuario._id}',this)">X</button>`;
            listaCadastros.appendChild(item);
        });
    });

document.getElementById("add").addEventListener("click", ()=>{

    const descricao = document.getElementById("cadastroUsuario").value;
    fetch(url, {

        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ usuario: descricao })
    })
    .then(resposta => resposta.json())
    .then((cadastro) => {
            const item = document.createElement("li");
            item.innerHTML = `${cadastro.usuario} <button class="botaoRemover" onclick="remover('${cadastro._id}',this)">X</button>`;
            listaCadastros.appendChild(item);
    })
})

async function remover (id, elementoBotao){

    const urlDelete = `https://corsproxy.io/?${encodeURIComponent(urlCrudCrud + "/" + id)}`;
    const resposta =await fetch(urlDelete,{
        method: "DELETE"
    })

    if(resposta.ok){
        elementoBotao.parentElement.remove();
    }
}