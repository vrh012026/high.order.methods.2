const products = [
    { name: "Smartphone", price: 800, category: "electronics" },
    { name: "Headphones", price: 150, category: "electronics" },
    { name: "Coffee Maker", price: 100, category: "home appliances" },
    { name: "Blender", price: 250, category: "home appliances" },
    { name: "Laptop", price: 1200, category: "electronics" },
    { name: "T-shirt", price: 50, category: "clothing" },
    { name: "Sneakers", price: 300, category: "clothing" }
  ];

// Oppgave 1
// Henter ut produkter som koster mindre enn 200

const affordableProducts = products.filter(item => item.price < 200);

console.log(affordableProducts);

// Oppgave 2
// Henter ut kun produktnavnene

const productNames = products.map(item => item.name);

console.log(productNames);

// Oppgave 3
// Henter ut navn på alle produkter i electronics-kategorien
const electronicProductNames = products
    .filter(item => item.category === "electronics")
    .map(item => item.name);

console.log(electronicProductNames);

// Oppgave 4
// Sjekker om noen produkter koster 1000 eller mer
const hasExpensiveProducts = products.some(item => item.price >= 1000);

console.log(hasExpensiveProducts);

// Oppgave 5
// Beregner total kostnad for alle produkter 
const totalCost = products.reduce((total, item) => total + item.price, 0);

console.log(totalCost);

