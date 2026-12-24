
/*const isLoggedIn = true;
let message;

if (isLoggedIn) {
  message = "Welcome back";
} else {
  message = "Please log in";
}

console.log(message);
*/

const isLoggedIn = true;
const message = isLoggedIn ? "Welcome back" : "Please log in";
console.log(message);

const items = 1;
const text = items === 1 ? `${items} item` : `${items} items`;
console.log(text)

const items1 = 3;
const text1 = items1 === 1 ? `${items1} item` : `${items1} items`;
console.log(text1)

const items2 = 0;
const text2 = items2 === 1 ? `${items2} item` : `${items2} items`;
console.log(text2)

{
const isLoggedIn = true;
const items = 1;

const message =  isLoggedIn  ? "Welcome back" : "Pleacse log in"; 
const text = items === 1 ? `${items} item` : `${items} items`;
console.log(message);
console.log(text);
}

{
const isLoggedIn = false;
const items = 3;

const message =  isLoggedIn  ? "Welcome back" : "Please log in"; 
const text = items === 1 ? `${items} item` : `${items} items`;
console.log(message);
console.log(text);
}


{
const isLoggedIn = true;
const items = 0;

const message =  isLoggedIn  ? "Welcome back" : "Pleaase log in"; 
const text = items === 1 ? `${items} item` : `${items} items`;
console.log(message);
console.log(text);
}