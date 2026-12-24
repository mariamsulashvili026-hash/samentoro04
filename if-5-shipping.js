// სამენტორო დავალება 5

const cartTotal = 60;
const weightKg = 3;
const isMember = false;

if(!cartTotal){
    console.log("Your cart is empty");
} else if(cartTotal >=100) {
    console.log("Shipping free");
} else if(isMember && cartTotal >= 50) {
    console.log("Shipping: FREE (member)");
} else if(weightKg <= 1){
    console.log("Shipping: 5 EUR");
} else if(weightKg <= 5) {
    console.log("Shipping: 10 EUR");
} else {
    console.log("Shipping: 20 EUR");
}


const cartTotal1 = 0;
const weightKg1 = 0;
const isMember1 = false;

if(!cartTotal1){
    console.log("Your cart is empty");
} else if(cartTotal1 >=100) {
    console.log("Shipping FREE");
} else if(isMember1 && cartTotal1 >= 50) {
    console.log("Shipping: FREE (member)");
} else if(weightKg1 <= 1){
    console.log("Shipping: 5 EUR");
} else if(weightKg1 <= 5) {
    console.log("Shipping: 10 EUR");
} else {
    console.log("Shipping: 20 EUR");
}


const cartTotal2 = 120;
const weightKg2 = 8;
const isMember2 = false;

if(!cartTotal2){
    console.log("Your cart is empty");
} else if(cartTotal2 >=100) {
    console.log("Shipping FREE");
} else if(isMember2 && cartTotal2 >= 50) {
    console.log("Shipping: FREE (member)");
} else if(weightKg2 <= 1){
    console.log("Shipping: 5 EUR");
} else if(weightKg2 <= 5) {
    console.log("Shipping: 10 EUR");
} else {
    console.log("Shipping: 20 EUR");
}

const cartTotal3 = 60;
const weightKg3 = 3;
const isMember3 = true;

if(!cartTotal3){
    console.log("Your cart is empty");
} else if(cartTotal3 >=100) {
    console.log("Shipping FREE");
} else if(isMember3 && cartTotal3 >= 50) {
    console.log("Shipping: FREE (member)");
} else if(weightKg3 <= 1){
    console.log("Shipping: 5 EUR");
} else if(weightKg3 <= 5) {
    console.log("Shipping: 10 EUR");
} else {
    console.log("Shipping: 20 EUR");
}


const cartTotal5 = 30;
const weightKg5 = 0.5;
const isMember5 = true;

if(!cartTotal5){
    console.log("Your cart is empty");
} else if(cartTotal5 >=100) {
    console.log("Shipping FREE");
} else if(isMember5 && cartTotal5 >= 50) {
    console.log("Shipping: FREE (member)");
} else if(weightKg5 <= 1){
    console.log("Shipping: 5 EUR");
} else if(weightKg5 <= 5) {
    console.log("Shipping: 10 EUR");
} else {
    console.log("Shipping: 20 EUR");
}


const cartTotal6 = 30;
const weightKg6 = 5;
const isMember6 = false;

if(!cartTotal6){
    console.log("Your cart is empty");
} else if(cartTotal6 >= 100) {
    console.log("Shipping: FREE");
} else if(isMember6 && cartTotal6 >= 50) {
    console.log("Shipping: free(member)");
} else if(weightKg6 <= 1){
    console.log("Shipping: 5 EUR");
} else if(weightKg6 <= 5) {
    console.log("Shipping: 10 EUR");
} else {
    console.log("Shipping: 20 EUR");
}



const cartTotal7 = 30;
const weightKg7 = 5.5;
const isMember7 = false;

if(!cartTotal7){
    console.log("Your cart is empty");
} else if(cartTotal7 >=100) {
    console.log("Shipping FREE");
} else if(isMember7 && cartTotal7 >= 50) {
    console.log("Shipping: FREE (member)");
} else if(weightKg7 <= 1){
    console.log("Shipping: 5 EUR");
} else if(weightKg7 <= 5) {
    console.log("Shipping: 10 EUR");
} else {
    console.log("Shipping: 20 EUR");
}




const cartTotal11 = 60;
    const weightKg11 = 3;
    const isMember11= false;

    const result =
        !cartTotal11 ? "Your cart is empty" :
        cartTotal11 >= 100 ? "Shipping: FREE" :
        isMember11 && cartTotal11 >= 50 ? "Shipping: FREE (member)" :
        weightKg11 <= 1 ? "Shipping: 5 EUR" :
        weightKg11 <= 5 ? "Shipping: 10 EUR" :
        "Shipping: 20 EUR";

    console.log(result);




    const cartTotal12 = 0;
    const weightKg12 = 0;
    const isMember12 = false;

    const result1 =
        !cartTotal12 ? "Your cart is empty" :
        cartTotal12 >= 100 ? "Shipping: FREE" :
        isMember12 && cartTotal12 >= 50 ? "Shipping: FREE (member)" :
        weightKg12 <= 1 ? "Shipping: 5 EUR" :
        weightKg12 <= 5 ? "Shipping: 10 EUR" :
        "Shipping: 20 EUR";

    console.log(result1);



    const cartTotal13 = 120;
    const weightKg13 = 8;
    const isMember13 = false;

    const result2 =
        !cartTotal13 ? "Your cart is empty" :
        cartTotal13 >= 100 ? "Shipping: FREE" :
        isMember13 && cartTotal13 >= 50 ? "Shipping: FREE (member)" :
        weightKg13 <= 1 ? "Shipping: 5 EUR" :
        weightKg13 <= 5 ? "Shipping: 10 EUR" :
        "Shipping: 20 EUR";

    console.log(result2);

    const cartTotal14 = 60;
    const weightKg14 = 3;
    const isMember14 = true;

    const result3 =
        !cartTotal14? "Your cart is empty" :
        cartTotal14 >= 100 ? "Shipping: FREE" :
        isMember14 && cartTotal14 >= 50 ? "Shipping: FREE (member)" :
        weightKg14 <= 1 ? "Shipping: 5 EUR" :
        weightKg14 <= 5 ? "Shipping: 10 EUR" :
        "Shipping: 20 EUR";

    console.log(result3);


    const cartTotal15= 30;
    const weightKg15 = 0.5;
    const isMember15 = true;

    const result4 =
        !cartTotal15 ? "Your cart is empty" :
        cartTotal15 >= 100 ? "Shipping: FREE" :
        isMember15 && cartTotal15 >= 50 ? "Shipping: FREE (member)" :
        weightKg15 <= 1 ? "Shipping: 5 EUR" :
        weightKg15 <= 5 ? "Shipping: 10 EUR" :
        "Shipping: 20 EUR";

    console.log(result4);



    const cartTotal16 = 30;
    const weightKg16 = 5;
    const isMember16 = false;

    const result5 =
        !cartTotal16 ? "Your cart is empty" :
        cartTotal16 >= 100 ? "Shipping: FREE" :
        isMember16 && cartTotal16 >= 50 ? "Shipping: FREE (member)" :
        weightKg16 <= 1 ? "Shipping: 5 EUR" :
        weightKg16 <= 5 ? "Shipping: 10 EUR" :
        "Shipping: 20 EUR";

    console.log(result5);

  
    const cartTotal17 = 30;
    const weightKg17 = 5.5;
    const isMember17 = false;

    const result6 =
        !cartTotal17 ? "Your cart is empty" :
        cartTotal17 >= 100 ? "Shipping: FREE" :
        isMember17 && cartTotal17 >= 50 ? "Shipping: FREE (member)" :
        weightKg17 <= 1 ? "Shipping: 5 EUR" :
        weightKg17 <= 5 ? "Shipping: 10 EUR" :
        "Shipping: 20 EUR";

    console.log(result6);



