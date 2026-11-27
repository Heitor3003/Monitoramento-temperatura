
import serial
import time

arduino = None

def conectar():
    global arduino

    if arduino is None or not arduino.is_open:
        arduino = serial.Serial("COM3", 9600, timeout=2)
        time.sleep(2)
        print("Arduino conectado!")

def ler_dados():
    global arduino

    try:
        if arduino is None or not arduino.is_open:
            conectar()

        temp = None
        umid = None
        lumi = None

        inicio = time.monotonic()

        while time.monotonic() - inicio < 8:
            linha = arduino.readline().decode(
                "utf-8", errors="replace"
            ).strip()

            if linha.startswith("Temperatura:"):
                temp = float(
                    linha.replace("Temperatura:", "")
                    .replace("C", "").strip()
                )

            elif linha.startswith("Umidade do ar:"):
                umid = float(
                    linha.replace("Umidade do ar:", "")
                    .replace("%", "").strip()
                )

            elif linha.startswith("Luminosidade:"):
                lumi = float(
                    linha.replace("Luminosidade:", "").strip()
                )

            if temp is not None and umid is not None and lumi is not None:
                return temp, umid, lumi

        print("Tempo esgotado aguardando os dados.")
        return None, None, None

    except (ValueError, serial.SerialException) as erro:
        print("Erro na leitura:", erro)
        return None, None, None
