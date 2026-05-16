function cadastro() {
    let inputs = document.querySelectorAll(".input");
    let avisos = document.querySelectorAll(".aviso");

    let valido = true;

    avisos.forEach(aviso => aviso.innerHTML = "");

    inputs.forEach((input, index) => {
        if (input.value.trim().length === 0) {
            if (avisos[index]) {
                avisos[index].innerHTML = "*Campo obrigatório!";
            }
            valido = false;
        }
    });

    if (!inputs[2].value.includes(".com") || !inputs[2].value.includes("@")) {
        avisos[2].innerHTML = "*Verifique se o email inclui @ e .com";
        valido = false;
    }

    return valido; // ← deve estar DENTRO das chaves da função
} // ← fecha o cadastro() aqui

function validarNome(input) {
    let nome = input.value.replace(/\d/g, "");
    input.value = nome;
}

function nasc(input) {
    let n = input.value.replace(/\D/g, "");
    if (n.length > 0) {
        n = n.replace(/^(\d{2})(\d{2})(\d{4})$/, "$1/$2/$3");
    }
    input.value = n;
}

function tel(input) {
    let n = input.value.replace(/\D/g, "");
    n = n.slice(0, 12);
    if (n.length <= 11) {
        n = n.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2 - $3");
    } else {
        n = n.replace(/^(\d{3})(\d{5})(\d{4})$/, "($1) $2 - $3");
    }
    input.value = n;
}
