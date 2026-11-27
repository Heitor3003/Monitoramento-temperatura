
const temperaturas = [];
const umidades = [];
const horarios = [];

const grafico = new Chart(
    document.getElementById("grafico"),
    {
        type: "line",

        data: {
            labels: horarios,
            datasets: [
                {
                    label: "Temperatura (°C)",
                    data: temperaturas,
                    borderColor: "red",
                    tension: 0.3
                },
                {
                    label: "Umidade (%)",
                    data: umidades,
                    borderColor: "blue",
                    tension: 0.3
                }
            ]
        },

        options: {
            responsive: true,
            animation: false
        }
    }
);

async function atualizarTemperatura() {
    try {
        const resposta = await fetch("/dados");

        if (!resposta.ok) {
            throw new Error("Erro ao buscar dados");
        }

        const dados = await resposta.json();

        console.log("Dados recebidos:", dados);

        const temp = dados.temperatura;
        const umid = dados.umidade;

        if (temp === null || umid === null) return;

        document.getElementById("temperatura").textContent =
            temp + " °C";

        document.getElementById("umidade").textContent =
            umid + " %";

        temperaturas.push(temp);
        umidades.push(umid);
        horarios.push(new Date().toLocaleTimeString());

        if (temperaturas.length > 20) {
            temperaturas.shift();
            umidades.shift();
            horarios.shift();
        }

        grafico.update();

    } catch (erro) {
        console.error("Erro ao atualizar gráfico:", erro);
    }
}

atualizarTemperatura();

setInterval(atualizarTemperatura, 2000);
