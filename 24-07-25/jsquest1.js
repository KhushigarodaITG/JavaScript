function summarizeSalesData(salesData) {
    let summary = {};
    for (let i of salesData) {
        let category = i.category;
        if (!summary[category]) {
            summary[category] = {
                totalrevenue: 0,
                uniqueproduct: []
            }
        }
        summary[category].totalrevenue += i.price * i.quantity;
        if (!summary[category].uniqueproducts.includes(i.product)) {
            summary[category].uniqueproducts.push(i.product);
        }
    }
    return summary;
}
console.log(summarizeSalesData([
    { product: 'Laptop', category: 'Electronics', price: 1200, quantity: 1 },
    { product: 'Mouse', category: 'Electronics', price: 25, quantity: 2 },
    { product: 'Shirt', category: 'Apparel', price: 50, quantity: 3 },
    { product: 'Keyboard', category: 'Electronics', price: 75, quantity: 1 },
    { product: 'Jeans', category: 'Apparel', price: 80, quantity: 2 },
]));
