// Este arquivo cuida da parte "Mostre seu gato".
// O site não recebe a foto: ele abre o WhatsApp ou o e-mail com a mensagem pronta,
// e a pessoa anexa a foto ou o vídeo por lá.


// ===== 1. PARA ONDE VAI A MENSAGEM =====
// DADOS DE TESTE: trocar pelos verdadeiros da cliente.

// >>> TROCAR AQUI (1 de 3): WHATSAPP DA CLIENTE <<<
// Escreva o número entre as aspas, só com números: 55 (Brasil) + DDD + telefone.
// Sem espaço, sem traço, sem parênteses e sem o sinal de +.
// Exemplo: para o telefone (11) 99999-8888, a linha ficaria assim:
//     const numeroWhatsapp = "5511999998888";
// Enquanto estiver vazio, o WhatsApp pede para a pessoa escolher o contato.
const numeroWhatsapp = "";

// >>> TROCAR AQUI (2 de 3): E-MAIL DA CLIENTE <<<
// Troque só o que está entre as aspas. Exemplo:
//     const emailContato = "nome.da.cliente@gmail.com";
const emailContato = "contato@exemplo.com";


// ===== 2. MONTANDO A MENSAGEM =====

// Recebe o que foi preenchido e devolve o endereço que abre o WhatsApp ou o e-mail.
function montarLink(destino, nome, gato, recado) {
    // Crase ` ` cria um texto que aceita ${variável} no meio. \n pula uma linha.
    const mensagem = `Olá! Meu nome é ${nome} e quero mostrar meu gato, ${gato}.\n\n${recado}`;

    // encodeURIComponent troca espaços, acentos e quebras de linha por códigos,
    // porque um endereço de internet não aceita esses caracteres direto.
    const texto = encodeURIComponent(mensagem);

    if (destino === "whatsapp") {
        return `https://wa.me/${numeroWhatsapp}?text=${texto}`;
    }
    // mailto: abre o programa de e-mail da pessoa. subject = assunto, body = corpo.
    const assunto = encodeURIComponent("Foto do meu gato: " + gato);
    return `mailto:${emailContato}?subject=${assunto}&body=${texto}`;
}


// ===== 3. QUANDO A PESSOA ENVIA =====

// "submit" acontece quando o formulário é enviado, já com os campos obrigatórios preenchidos.
document.querySelector("#form-gato").addEventListener("submit", (evento) => {
    evento.preventDefault(); // impede o envio normal, que recarregaria a página

    const campos = evento.target.elements; // todos os campos do formulário, pelo name
    const destino = evento.submitter.value; // qual dos dois botões foi clicado
    // .value é o que a pessoa digitou, e trim() tira espaços sobrando nas pontas
    const link = montarLink(destino, campos.nome.value.trim(), campos.gato.value.trim(), campos.recado.value.trim());

    if (destino === "whatsapp") {
        window.open(link, "_blank", "noopener"); // abre em outra aba
    } else {
        window.location.href = link; // abre o e-mail sem sair do site
    }
});
