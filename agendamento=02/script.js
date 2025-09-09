function agendar(){
    const nome = document.getElementById("nome").value;
    const data = document.getElementById("data").value;
    const hora = document.getElementById("hora").value;


    const confrimacao = document.getElementById("corfimacao");

    confrimacao.innerHTML =`
    <h2> Agendamento Confirmado!</h2>
    <p><strong>Nome:</strong>${nome}</p>
    <p><strong>Data:</strong>${data}</p>
    <p><strong>Hora:</strong>${hora}</p>
    `
}