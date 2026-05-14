function calcularArea(lado) {
    return lado * lado;
}

function exibirResultado(nomeTeste, passou, mensagem) {
    const container = document.getElementById("testes-unitarios"); // ✅ ID corrigido

    const item = document.createElement("div");
    item.style.fontFamily = "monospace";
    item.style.backgroundColor = passou ? "#d4edda" : "#f8d7da";
    item.style.color = passou ? "#155724" : "#721c24";
    item.style.border = `1px solid ${passou ? "#c3e6cb" : "#f5c6cb"}`;
    item.innerText = `${passou ? "✅ PASSOU" : "❌ FALHOU"} | ${nomeTeste}${mensagem ? " — " + mensagem : ""}`;

    container.appendChild(item);
}

function rodarTestes() {
    const container = document.getElementById("testes-unitarios"); // ✅ ID corrigido
    container.innerHTML = "<h3 style='font-family:monospace'>🧪 Testes Unitários</h3>";

    let totalTestes = 0;
    let passaram = 0;

    function assert(nomeTeste, condicao, mensagem) {
        totalTestes++;
        if (condicao) passaram++;
        exibirResultado(nomeTeste, condicao, mensagem);
    }

    const resultado1 = calcularArea(5);
    assert(
        "Área com lado 5",
        resultado1 === 25,
        `Esperado: 25 | Recebido: ${resultado1}`
    );

    const resultado2 = calcularArea(1);
    assert(
        "Área com lado 1",
        resultado2 === 1,
        `Esperado: 1 | Recebido: ${resultado2}`
    );

    const resultado3 = calcularArea(0);
    assert(
        "Área com lado 0",
        resultado3 === 0,
        `Esperado: 0 | Recebido: ${resultado3}`
    );

    const resultado4 = calcularArea(2.5);
    assert(
        "Área com lado 2.5",
        resultado4 === 6.25,
        `Esperado: 6.25 | Recebido: ${resultado4}`
    );

    const resultado5 = calcularArea(-4);
    assert(
        "Área com lado -4 (resultado deve ser 16)",
        resultado5 === 16,
        `Esperado: 16 | Recebido: ${resultado5}`
    );

    const resultado6 = calcularArea(1000);
    assert(
        "Área com lado 1000",
        resultado6 === 1000000,
        `Esperado: 1000000 | Recebido: ${resultado6}`
    );

    const resultado7 = calcularArea(3);
    assert(
        "Retorno deve ser do tipo number",
        typeof resultado7 === "number",
        `Tipo recebido: ${typeof resultado7}`
    );

    const resumo = document.createElement("p");
    resumo.style.fontFamily = "monospace";
    resumo.style.fontWeight = "bold";
    resumo.style.marginTop = "10px";
    resumo.innerText = `Resultado: ${passaram}/${totalTestes} testes passaram.`;
    resumo.style.color = passaram === totalTestes ? "#155724" : "#721c24";
    container.appendChild(resumo);
}