using System;
using System.Collections.Generic;

var tasks = new List<string>
{
    "Изучить C#",
    "Создать API",
    "Запустить тесты"
};

for (var index = 0; index < tasks.Count; index++)
{
    Console.WriteLine($"{index + 1}. {tasks[index]}");
}
