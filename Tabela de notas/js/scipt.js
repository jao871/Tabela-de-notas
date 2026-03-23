import { media } from "./fun"

let titulo = document.querySelector('.titulo')
titulo.textContent = 'Tabela de notas'

let entrada = document.querySelector('.entrada')

// entrada.addEventListener('input', () => {

//     let texto = entrada.value

//     linhas.forEach(linha => {
//         const colunas = linha.querySelectorAll("td");

//     })

// })

document.addEventListener("DOMContentLoaded", () => {

    const linhas = document.querySelectorAll("tbody tr");

    linhas.forEach(linha => {
        const colunas = linha.querySelectorAll("td");

        const nota1 = parseFloat(colunas[1].textContent);
        const nota2 = parseFloat(colunas[2].textContent);
        const nota3 = parseFloat(colunas[3].textContent);

        const media = (nota1 + nota2 + nota3) / 3;

        colunas[4].textContent = media.toFixed(2);

        if (media >= 7) {
            colunas[5].textContent = "Aprovado";
        } else if(media >= 5){
            colunas[5].textContent = "Recuperação";
        } else {
            colunas[5].textContent = "Reprovado";
        }

        if (colunas[5].textContent == "Reprovado") {
            colunas[5].style.backgroundColor ='red'
        } else if(colunas[5].textContent == "Recuperação") {
            colunas[5].style.backgroundColor ='yellow'
        } else {
            colunas[5].style.backgroundColor ='green'
        }
     });


});
