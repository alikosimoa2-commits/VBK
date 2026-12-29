import sys


sys.stdout.reconfigure(encoding="utf-8")


def handle_message(text):
    if text == "/start":
        return "Привет! Чем могу помочь?"
    return "Напиши /start, чтобы начать."


message = "/start"
print(f"Пользователь: {message}")
print(f"Бот: {handle_message(message)}")
