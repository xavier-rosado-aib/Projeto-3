function executarPrograma() {
    // 1. Recolha de dados com prompt() (guarda sempre como String/texto)
    let valor1 = prompt("Insere o primeiro número:");
    let valor2 = prompt("Insere o segundo número:");

    // 2. O problema: junção de texto (concatenação) em vez de soma matemática
    let juncaoTexto = valor1 + valor2;
    console.log("Sem conversão (junção de texto): " + juncaoTexto);

    // 3. Conversão explícita para número com Number()
    let numero1 = Number(valor1);
    let numero2 = Number(valor2);

    // 4. Soma exata e apresentação no alert()
    let somaExata = numero1 + numero2;
    alert("A soma exata é: " + somaExata);

    // 5. Demonstração das restantes funções do tema (visível na Consola - F12)
    console.log("--- Exemplos de Conversão ---");
    console.log("Original (String):", valor1, "| Tipo:", typeof valor1);
    console.log("Com Number():", Number(valor1), "| Tipo:", typeof Number(valor1));
    console.log("Com parseInt() (corta decimais):", parseInt(valor1));
    console.log("Com parseFloat() (mantém decimais):", parseFloat(valor1));

    let somaEmTexto = String(somaExata);
    console.log("Resultado convertido para String():", somaEmTexto, "| Tipo:", typeof somaEmTexto);
}