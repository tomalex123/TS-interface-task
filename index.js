"use strict";
// структура данных склада с одеждой
// TotalWarehouse {
// 	deficit: boolean;
// 	date: Date;
// }
// главный объект со всеми данными, должен подходить под формат TotalWarehouse
const totalData = {
    jackets: 5,
    hats: "empty",
    socks: "empty",
    pants: 15,
    scissors: 15,
    paper: true,
    dishwashers: 3,
    cookers: "empty",
    mixers: 14,
    deficit: true,
    date: new Date(),
};
// Реализуйте функцию, которая принимает в себя главный объект totalData нужного формата
// и возвращает всегда строку
// Функция должна отфильтровать данные из объекта и оставить только те названия товаров, у которых значение "empty"
// и поместить их в эту строку. Если таких товаров нет - возвращается другая строка (см ниже)
// С данным объектом totalData строка будет выглядеть:
// "We need this items: hats, socks, cookers"
// Товары через запятую, в конце её не должно быть. Пробел после двоеточия, в конце строки его нет.
const printReport = (data) => {
    const emptyData = Object.entries(data);
    const emptyItems = emptyData
        .filter(([key, value]) => value === "empty") // фильтруем только пустые товары, take only empty items
        .map(([key]) => key); // получаем только названия товаров, get only item names (keys)
    if (emptyItems.length === 0) {
        return "Everything fine";
    }
    else if (emptyItems.length > 0) {
        return `We need this items: ${emptyItems.join(", ")}`;
    }
    else {
        return "Go to school little boy!!!!!!";
    }
};
console.log(printReport(totalData));
