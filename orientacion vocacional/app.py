from flask import Flask, render_template, request, jsonify
from motor import evaluar   # cambia "evaluar" por el nombre de tu función

app = Flask(__name__)

@app.route("/")
def inicio():
    return render_template("index.html")

@app.route("/resultado", methods=["POST"])
def resultado():
    respuestas = request.json
    return jsonify(evaluar(respuestas))

if __name__ == "__main__":
    app.run(debug=True)