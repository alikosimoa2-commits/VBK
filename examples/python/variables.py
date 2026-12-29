import sys


sys.stdout.reconfigure(encoding="utf-8")


grades = [5, 4, 5]
average = sum(grades) / len(grades)

print(f"Оценки: {grades}")
print(f"Средний балл: {average:.2f}")
