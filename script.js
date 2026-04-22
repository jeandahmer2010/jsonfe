function liga_das_lenda() {
    fetch("dados.json")
        .then(response => response.json())
        .then(chocolex => {
            document.getElementById('liga_das_lendas').innerText = 
            chocolex.nome + chocolex.idade + chocolex.cidade;
        })
}