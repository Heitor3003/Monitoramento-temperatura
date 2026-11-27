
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

        while True:
            linha = arduino.readline().decode("utf-8").strip()

            if linha.startswith("Temperatura:"):
                temp = float(
                    linha.replace("Temperatura:", "").replace("C", "").strip()
                )

                continue

            if linha.startswith("Umidade do ar:"):
                umid = float(
                    linha.replace("Umidade do ar:", "").replace("%", "").strip()
                )

                return temp, umid

    except Exception as erro:
        print("Erro na leitura:", erro)
        return None, None
