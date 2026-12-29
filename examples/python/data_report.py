import csv
import sys
from decimal import Decimal, InvalidOperation
from io import StringIO


sys.stdout.reconfigure(encoding="utf-8")


def parse_orders(csv_text):
    """Return valid order records and readable errors for invalid rows."""
    orders = []
    errors = []
    reader = csv.DictReader(StringIO(csv_text))

    for line_number, row in enumerate(reader, start=2):
        try:
            quantity = int(row["quantity"])
            unit_price = Decimal(row["unit_price"])
            product = row.get("product")
            if not isinstance(product, str) or not product.strip():
                raise ValueError("product name cannot be empty")
            if quantity <= 0 or not unit_price.is_finite() or unit_price < 0:
                raise ValueError("quantity must be positive and price non-negative")
            orders.append({
                "product": product.strip(),
                "quantity": quantity,
                "unit_price": unit_price,
            })
        except (KeyError, TypeError, ValueError, InvalidOperation) as error:
            errors.append(f"Строка {line_number}: некорректная запись ({error}).")

    return orders, errors


def build_report(orders):
    total = sum((order["quantity"] * order["unit_price"] for order in orders), Decimal("0"))
    return {"count": len(orders), "revenue": total}


def main():
    csv_text = (
        "product,quantity,unit_price\n"
        "Книга,2,420\n"
        "Курс,1,1000\n"
        "Тетрадь,4,0\n"
    )
    orders, errors = parse_orders(csv_text)
    report = build_report(orders)
    print(f"Заказов обработано: {report['count']}")
    print(f"Общая выручка: {report['revenue']:.2f}")
    for error in errors:
        print(error, file=sys.stderr)


if __name__ == "__main__":
    main()
