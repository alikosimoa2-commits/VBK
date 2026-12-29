import sys


sys.stdout.reconfigure(encoding="utf-8")


try:
    result = 10 / 0
except ZeroDivisionError:
    print("Ошибка: делить на ноль нельзя.")

print("Программа продолжает работу.")
