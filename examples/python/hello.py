import sys


sys.stdout.reconfigure(encoding="utf-8")


def greet(name):
    return f"Привет, {name}!"


visitor = "CodeWorld"
print(greet(visitor))
print("Добро пожаловать в Python.")
