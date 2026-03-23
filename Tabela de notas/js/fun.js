export function media(nota1, nota2, nota3, media) {
    let media = nota1 + nota2 + nota3 / 3;
}

export function status (media){
    if (media >= 7) {
        colunas[5].textContent = "Aprovado";
    } else if(media >= 5){
        colunas[5].textContent = "Recuperação";
    } else {
        colunas[5].textContent = "Reprovado";
    }
}

export function cor (colunas) {
    if (colunas[5].textContent == "Reprovado") {
        colunas[5].style.backgroundColor ='red'
    } else if(colunas[5].textContent == "Recuperação") {
        colunas[5].style.backgroundColor ='yellow'
    } else {
        colunas[5].style.backgroundColor ='green'
    }
}