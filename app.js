/*********************************************************************************************************************************************************************
 * Objetivo: Arquivo responsável pela entrada e saída de dados dessa aplicação.
 * Autor: Lucas kolle
 * Data: 22/02/2026
 * Versão: 1.0.02.26
 *******************************************************************************************************************************************************************/

//import da biblioteca para calculos
const calculosMatematicos = require("./modulo/calcular.js")

let resposta = calculosMatematicos.calcular(10,60,"somar")
let respostaSoma = calculosMatematicos.somar(50,30)

console.log(resposta)
console.log(respostaSoma)