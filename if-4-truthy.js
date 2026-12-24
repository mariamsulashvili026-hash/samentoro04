// samentoro davaleba

console.log(Boolean(0)); // false
console.log(Boolean(1)); // true
console.log(Boolean(-1)); // true
console.log(Boolean("")); //false
console.log(Boolean(" ")); //true
console.log(Boolean("0")); // true
console.log(Boolean("false")); // true
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN)); // false

// " ". "0", "false" true  რომ დაბეჭდა

// ---- Part B ---- 

const nickname = "";

if(nickname) {
    console.log(`Hallo, ${nickname}`);
} else {
    console.log("Enter a name first");
}

const nickname1 = "Nina";

if(nickname1) {
    console.log(`Hello, ${nickname1}!`);
} else {
    console.log("Enter a name first");
}

const nickname2 = " ";

if(nickname2) {
    console.log(`Hello, ${nickname2}!`);
} else {
    console.log("Enter a name first");
} 

const nickname3 = "0";

if(nickname3) {
    console.log(`Hello , ${nickname3}!`);
} else {
    console.log("Enter a name first");
}
//  " " და "0" ორივე სტრინგია, რადგან ბრჭყალებში წერია. შესაბამისად ცარიელმა სფეისმა გამოტოვება დაბეჭდა და "0", როგორც 0 სიიტყვა და არა რიცხვი

// ---- Part C ----

const cartItems = 0;

if(cartItems) {
    console.log("You have item(s) in your cart");
} else {
    console.log("Your cart is empty");
}


const cartItems1 = 3;

if(cartItems1) {
    console.log("You have  3 items in your cart");
} else {
    console.log("Your cart is empty");
}
