const form = document.getElementById("formAdocao");

const cpfs = ["12345678900", "11111111111"];

form.addEventListener("submit", function(e){
    e.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let telefone = document.getElementById("telefone").value.trim();
    let cpf = document.getElementById("cpf").value.trim();
    let idade = parseInt(document.getElementById("idade").value);
    let cidade = document.getElementById("cidade").value.trim();
    let moradia = document.getElementById("moradia").value;
    let quintal = document.getElementById("quintal").value;
    let pet = document.getElementById("pet").value;
    let horas = parseInt(document.getElementById("horas").value);
    let motivo = document.getElementById("motivo").value.trim().toLowerCase();
    let termo = document.getElementById("termo").checked;

    if(nome.length < 3) return alert("nome invalido");
    if(!email.includes("@")) return alert("email invalido");
    if(telefone.replace(/\D/g,"").length < 8) return alert("telefone invalido");
    if(!cpf) return alert("cpf obrigatorio");
    if(cpfs.includes(cpf)) return alert("cpf ja cadastrado");
    if(isNaN(idade) || idade < 18) return alert("menor de idade");
    if(!cidade) return alert("cidade obrigatoria");
    if(!moradia) return alert("moradia obrigatoria");
    if(!quintal) return alert("quintal obrigatorio");
    if(!pet) return alert("pet obrigatorio");
    if(isNaN(horas)) return alert("horas invalida");
    if(motivo.length < 10) return alert("motivo curto");
    if(!termo) return alert("aceite o termo");

    if(moradia == "apartamento" && quintal == "sim") return alert("incoerente");

    if(horas > 8){
        let j = prompt("justifique");
        if(!j || j.length < 5) return alert("sem justificativa");
    }

    if(pet == "nao") alert("pode ter acompanhamento");

    if(motivo == "quero" || motivo == "porque sim") return alert("motivo invalido");

    if(motivo.includes("nao tenho dinheiro") || motivo.includes("sem dinheiro")) return alert("sem condicao");

    if(motivo.includes("hoje")) alert("decisao impulsiva");

    document.getElementById("resultado").innerHTML =
    "ok<br>nome: " + nome + "<br>cidade: " + cidade;

    cpfs.push(cpf);
});