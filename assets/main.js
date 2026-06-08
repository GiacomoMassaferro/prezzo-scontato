let price = Number(prompt("inserisci il prezzo"));
let disccount = Number(prompt("inserisci lo sconto applicato"));

const discountedPrice = (price, disccount) => price - (price * disccount / 100);

console.log("il prezzo scontato è:" + discountedPrice(price, disccount));