const form = document.getElementById("formAdocao");

const cpfsCadastrados = ["12345678900", "11111111111"];

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let cpf = document.getElementById("cpf").value;
    let idade = document.getElementById("idade").value;
    let cidade = document.getElementById("cidade").value;
    let moradia = document.getElementById("moradia").value;
    let quintal = document.getElementById("quintal").value;
    let pet = document.getElementById("pet").value;
    let horas = document.getElementById("horas").value;
    let motivo = document.getElementById("motivo").value;
    let termo = document.getElementById("termo").checked;

    // VALIDAÇÕES
    if (nome.length < 3) return alert("Nome inválido");
    if (!email.includes("@")) return alert("Email inválido");
    if (telefone.length < 8) return alert("Telefone inválido");
    if (!cpf) return alert("CPF obrigatório");
    if (cpfsCadastrados.includes(cpf)) return alert("CPF já cadastrado");
    if (idade < 18) return alert("Precisa ser maior de idade");
    if (!cidade) return alert("Cidade obrigatória");
    if (!moradia) return alert("Selecione moradia");
    if (!quintal) return alert("Informe quintal");
    if (!pet) return alert("Informe se já teve pet");
    if (isNaN(horas)) return alert("Horas inválidas");
    if (motivo.length < 10) return alert("Motivo muito curto");
    if (!termo) return alert("Aceite o termo");

    // REGRAS DE NEGÓCIO

    if (moradia === "apartamento" && quintal === "sim") {
        return alert("Apartamento não pode ter quintal");
    }

    if (horas > 8) {
        alert("Animal ficará muito tempo sozinho!");
    }

    if (pet === "nao") {
        alert("A ONG poderá acompanhar sua adaptação");
    }

    if (motivo.toLowerCase() === "quero" || motivo.toLowerCase() === "porque sim") {
        return alert("Motivo inválido");
    }

    if (motivo.toLowerCase().includes("não tenho dinheiro")) {
        return alert("Sem condições financeiras");
    }

    if (motivo.toLowerCase().includes("hoje")) {
        alert("Cuidado com decisão impulsiva");
    }

    // RESULTADO
    document.getElementById("resultado").innerHTML = `
        Cadastro realizado!<br>
        Nome: ${nome} <br>
        Cidade: ${cidade}
    `;
});