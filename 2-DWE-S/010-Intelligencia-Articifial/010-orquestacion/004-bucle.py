import requests

mensaje = "Hola ¿cómo estás?"

while True:

    # Primera instancia de la IA
    respuesta1 = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "qwen2.5:3b",
            "prompt": mensaje,
            "stream": False
        }
    )

    salida1 = respuesta1.json()["response"]

    print("IA 1:", salida1)
    print()

    # Segunda instancia de la IA
    respuesta2 = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "qwen2.5:3b",
            "prompt": salida1,
            "stream": False
        }
    )

    salida2 = respuesta2.json()["response"]

    print("IA 2:", salida2)
    print()

    # La segunda IA alimenta a la primera
    mensaje = salida2