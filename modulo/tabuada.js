/*********************************************************************************************************************************************************************
 * Objetivo: Arquivo resposável por gerar a tabuada de um número
 * Autor: Lucas kolle
 * Data: 25/02/2026
 * Versão: 1.0.02.26
 *******************************************************************************************************************************************************************/

//import da biblioteca de calculos matematicos
const calculosMatematicos = require("./calcular.js")


//função para imprimir a tabuada usando o while
const gerarTabuada = function(tabuada){

    let tab = Number(tabuada)

    //criando variável para contar as voltas (contador = cont)
    let cont = 0
    let resultado

    while(cont<= 10){
        //chama a função de multiplicar
        resultado = calculosMatematicos.multiplicar(tab, cont)

        //imprime o resultado no teminal
        console.log(`${tab} x ${cont} = ${resultado}`)

        //criando contador de voltas (a cada volta ele soma 1 ao "cont" até que ele fique = 10 (stop))
        cont = cont + 1
        //formas diferentes de somar 1:
        //cont ++
        //cont +=1
    }

}

//função para imprimir a tabuada usando o for
const gerarTabuadaFor = function(tabuada){

    let tab = Number(tabuada)

    //criando variável para contar as voltas (contador = cont)
    //let cont = 0
    let resultado

    for(let cont = 0; cont <= 10; cont++){
        //chama a função de multiplicar
        resultado = calculosMatematicos.multiplicar(tab, cont)

        //imprime o resultado no teminal
        console.log(`${tab} x ${cont} = ${resultado}`)
    }

}



gerarTabuadaFor(7)