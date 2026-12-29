using System;
using System.Collections.Generic;
using System.Linq;

public sealed record OrderItem(string Name, int Quantity, decimal UnitPrice);

public sealed record Order(IReadOnlyList<OrderItem> Items);

public static class OrderService
{
    public static decimal CalculateTotal(Order order)
    {
        ArgumentNullException.ThrowIfNull(order);
        if (order.Items.Count == 0)
        {
            throw new ArgumentException("An order must contain at least one item.", nameof(order));
        }

        if (order.Items.Any(item => item.Quantity <= 0 || item.UnitPrice < 0))
        {
            throw new ArgumentException("Quantity must be positive and price non-negative.", nameof(order));
        }

        return order.Items.Sum(item => item.Quantity * item.UnitPrice);
    }
}

public static class Program
{
    public static void Main()
    {
        var order = new Order(new List<OrderItem>
        {
            new("Notebook", 2, 12.50m),
            new("Pen set", 1, 23.00m)
        });

        Console.WriteLine($"Заказ создан. Итого: {OrderService.CalculateTotal(order):F2}");
    }
}
