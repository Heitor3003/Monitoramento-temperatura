
from flask import Flask, jsonify, render_template
from ponte import ler_dados, conectar

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/dados")
def dados():
    temp, umid, lumi = ler_dados()

    return jsonify({
        "temperatura": temp,
        "umidade": umid,
        "luminosidade": lumi
    })

if __name__ == "__main__":

    conectar()

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False,
        use_reloader=False,
        threaded=True
    )
