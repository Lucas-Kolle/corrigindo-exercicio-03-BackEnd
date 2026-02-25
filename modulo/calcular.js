/*********************************************************************************************************************************************************************
 * Objetivo: Arquivo responsável pelas funções de calcular (soma, subtração, multiplicação e divisão)
 * Autor: Lucas kolle
 * Data: 22/02/2026
 * Versão: 1.0.02.26
 *******************************************************************************************************************************************************************/

//toLowerCase() -> retorna a string em minusculo
//toUppercase() -> retorna em MAIUSCULO

// criando função para calcular as operações matemáticas
const calcular = function(numero1, numero2, operador){ //modelo de função anonima 

    //preservando e convertendo os dados para os seus respectivos usos 
    let valor1 = Number(numero1)
    let valor2 = Number(numero2)
    let operadorMatematico = String(operador).toUpperCase()
    let resultado = false

    //condicionais para validar qual o tipo de operação matematica
    //a ausencia de chaves {} na condicional é porque qualquer condicional que tenha apenas uma linha de processamento a chaves {} se tornam opcionais (as chaves {} server para limitar a abertura e fechamento de blocos de código)
    
    // if(operadorMatematico == "SOMAR")
    //     resultado = valor1 + valor2
    // else if (operadorMatematico == "SUBTRAIR")
    //     resultado = valor1 - valor2
    // else if(operadorMatematico == "MULTIPLICAR")
    //     resultado = valor1 * valor2
    // else if(operadorMatematico == "DIVIDIR")
    //     resultado = valor1 / valor2
    
    // //saida (return's)
    // if(resultado != undefined)
    //     return Number(resultado).toFixed(2)
    // else
    //     return false

    //fazendo a mesma estrutura de cima utilizando o switch case
    switch (operadorMatematico) {
        case "SOMAR": //if
            resultado = somar(valor1, valor2)
            break;
        case "SUBTRAIR": //else if
            resultado = subtrair(valor1, valor2)
            break;
        case "MULTIPLICAR": //else if
            resultado = multiplicar(valor1, valor2)
            break;
        case "DIVIDIR": //else if
            resultado = dividir(valor1, valor2)
            break;
        //default: //else
            //break;
    }

    return resultado

}

//Exemplo de função baseada em setas (Arrow function) (são mais curtas e não precisam de chaves e nem return)
const somar = (numero1, numero2) => Number(numero1) + Number(numero2)
const subtrair = (numero1, numero2) => Number(numero1) - Number(numero2)
const multiplicar = (numero1, numero2) => Number(numero1) * Number(numero2)
const dividir = (numero1, numero2) => Number(numero1) / Number(numero2)

//tornando a função publica
module.exports = {
    calcular,
    somar,
    subtrair,
    multiplicar,
    dividir
}