function advinha(event){
    event.preventDefault();

    let nume = document.querySelector(".numero")
    let tex = document.querySelector(".texto")
    let numAle = Math.floor(Math.random()* 100)
        if(nume.value === numAle){
            tex.innerHTML = "Parabéns você acertou o número aleatório"
            tex.style.color='white'
        }   else{
              tex.innerHTML = `Que pena você errou, o número correto da rodada é ${numAle}, tente novamente!`
              tex.style.color='white'
            }
        
}

//classe numero pega o input do formulario
//classe texto pega o paragrafo
