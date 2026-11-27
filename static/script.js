
const temperaturas = [];
const umidades = [];
const luminosidades = [];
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
                    backgroundColor: "rgba(255,0,0,0.1)",
                    tension: 0.3,
                    yAxisID: "y"
                },
                {
                    label: "Umidade (%)",
                    data: umidades,
                    borderColor: "blue",
                    backgroundColor: "rgba(0,0,255,0.1)",
                    tension: 0.3,
                    yAxisID: "y"
                },
                {
                    label: "Luminosidade (lx)",
                    data: luminosidades,
                    borderColor: "orange",
                    backgroundColor: "rgba(255,165,0,0.1)",
                    tension: 0.3,
                    yAxisID: "yLum"
                }
            ]
        },

        options: {
            responsive: true,
            animation: false,

            scales: {
                y: {
                    type: "linear",
                    position: "left",
                    title: {
                        display: true,
                        text: "Temperatura / Umidade"
                    }
                },

                yLum: {
                    type: "linear",
                    position: "right",
                    title: {
                        display: true,
                        text: "Luminosidade (lux)"
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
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
        const lumi = dados.luminosidade;

        if (temp === null || umid === null || lumi === null) {
            return;
        }

        document.getElementById("temperatura").textContent =
            temp + " °C";

        document.getElementById("umidade").textContent =
            "Umidade: " + umid + " %";

        document.getElementById("luminosidade").textContent =
            "Luminosidade: " + lumi + " lx";

        temperaturas.push(temp);
        umidades.push(umid);
        luminosidades.push(lumi);

        horarios.push(new Date().toLocaleTimeString());

        if (temperaturas.length > 20) {
            temperaturas.shift();
            umidades.shift();
            luminosidades.shift();
            horarios.shift();
        }

        grafico.update();

    } catch (erro) {
        console.error("Erro ao atualizar gráfico:", erro);
    }
}

atualizarTemperatura();

setInterval(atualizarTemperatura, 2000);
