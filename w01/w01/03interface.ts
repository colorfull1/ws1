interface Product{
    readonly id: string,
    name: string,
    price: number,
    description? : string
}

const laptop: Product = {
    id: "01",
    name: "ASUS",
    price: 30000
}

console.log(`สินค้า ${laptop.name} ราคา ${laptop.price}`);

const scanner: Product = {
        id: "02",
    name: "Hewlette",
    price: 13000,
    description: "sdenjenfjnfejejjc"
}

console.log(`สินค้า ${scanner.name} ราคา ${scanner.price}`);
console.log(`รายละเอียด ${scanner.description}`);
