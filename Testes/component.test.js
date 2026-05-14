function exibirResultadoComponente(nomeTeste, passou, mensagem) {
    const container = document.getElementById("testes-componentes");

    const item = document.createElement("div");
    item.style.fontFamily = "monospace";
    item.style.backgroundColor = passou ? "#d4edda" : "#f8d7da";
    item.style.color = passou ? "#155724" : "#721c24";
    item.style.border = `1px solid ${passou ? "#c3e6cb" : "#f5c6cb"}`;
    item.innerText = `${passou ? "✅ PASSOU" : "❌ FALHOU"} | ${nomeTeste}${mensagem ? " — " + mensagem : ""}`;

    container.appendChild(item);
}

function rodarTestesComponent() {
    const container = document.getElementById("testes-componentes");
    container.innerHTML = "<h3 style='font-family:monospace'>🖥️ Testes de Componente</h3>";

    let totalTestes = 0;
    let passaram = 0;

    function assert(nomeTeste, condicao, mensagem) {
        totalTestes++;
        if (condicao) passaram++;
        exibirResultadoComponente(nomeTeste, condicao, mensagem);
    }

    const inputLado = document.getElementById("lado");
    const resultado = document.getElementById("resultado");

    assert(
        "Campo de input #lado existe",
        inputLado !== null,
        inputLado ? "Elemento encontrado" : "Elemento não encontrado"
    );

    assert(
        "Elemento #resultado existe",
        resultado !== null,
        resultado ? "Elemento encontrado" : "Elemento não encontrado"
    );

    assert(
        "Input é do tipo 'number'",
        inputLado && inputLado.type === "number",
        `Tipo encontrado: ${inputLado ? inputLado.type : "N/A"}`
    );

    inputLado.value = 4;
    calcularArea();
    const textoEsperado4 = "A área do quadrado é: 16";
    assert(
        "Exibe resultado correto para lado 4",
        resultado.innerText === textoEsperado4,
        `Esperado: "${textoEsperado4}" | Recebido: "${resultado.innerText}"`
    );

    inputLado.value = 10;
    calcularArea();
    const textoEsperado10 = "A área do quadrado é: 100";
    assert(
        "Exibe resultado correto para lado 10",
        resultado.innerText === textoEsperado10,
        `Esperado: "${textoEsperado10}" | Recebido: "${resultado.innerText}"`
    );

    inputLado.value = 7;
    calcularArea();
    const textoApos7 = resultado.innerText;

    inputLado.value = 3;
    calcularArea();
    const textoApos3 = resultado.innerText;

    assert(
        "Resultado é atualizado ao recalcular",
        textoApos7 !== textoApos3,
        `Valor 7: "${textoApos7}" | Valor 3: "${textoApos3}"`
    );

    inputLado.value = 9;
    assert(
        "Input aceita valor definido via JS",
        inputLado.value === "9",
        `Valor esperado: "9" | Valor atual: "${inputLado.value}"`
    );

    inputLado.value = 0;
    calcularArea();
    const textoEsperado0 = "A área do quadrado é: 0";
    assert(
        "Exibe resultado correto para lado 0",
        resultado.innerText === textoEsperado0,
        `Esperado: "${textoEsperado0}" | Recebido: "${resultado.innerText}"`
    );

    inputLado.value = "";

    const resumo = document.createElement("p");
    resumo.style.fontFamily = "monospace";
    resumo.style.fontWeight = "bold";
    resumo.style.marginTop = "10px";
    resumo.innerText = `Resultado: ${passaram}/${totalTestes} testes passaram.`;
    resumo.style.color = passaram === totalTestes ? "#155724" : "#721c24";
    container.appendChild(resumo);
}