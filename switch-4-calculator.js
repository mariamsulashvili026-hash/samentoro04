//მეცამეტე დავალება

const a = 12;
const b = 4;
const operator = "*";

switch(operator){
    case"+":
        console.log(a + b)
        break;
    case "-":
        console.log(a - b)
        break;
    case "*":
        console.log(a * b)
        break;
    case "/":
    if (b === 0){
        console.log("Cannot divide by zero") //აქ ცოტა ავირიე და როგორც პირობამ მიკარნახა ისე ვქენი
    }else {
        console.log(a / b)
    }
        break;
    default:
        console.log("Unknown operator")



}

{
const a = 12;
const b = 4;
const operator = "+";

switch(operator){
    case"+":
        console.log(a + b)
        break;
    case "-":
        console.log(a - b)
        break;
    case "*":
        console.log(a * b)
        break;
    case "/":
    if (b === 0){
        console.log("Cannot divide by zero") //აქ ცოტა ავირიე და როგორც პირობამ მიკარნახა ისე ვქენი
    } else{
        console.log(a / b)
    }
         break;
    default:
        console.log("Unknown operator")



}
}


{const a = 12;
const b = 4;
const operator = "-";

switch(operator){
    case"+":
        console.log(a + b)
        break;
    case "-":
        console.log(a - b)
        break;
    case "*":
        console.log(a * b)
        break;
    case "/":
    if (b === 0){
        console.log("Cannot divide by zero") //აქ ცოტა ავირიე და როგორც პირობამ მიკარნახა ისე ვქენი
    }else{
        console.log(a / b)
    }
        break;
    default:
        console.log("Unknown operator")



}

}

{
    const a = 12;
const b = 4;
const operator = "/";

switch(operator){
    case"+":
        console.log(a + b)
        break;
    case "-":
        console.log(a - b)
        break;
    case "*":
        console.log(a * b)
        break;
    case "/":
    if (b === 0){
        console.log("Cannot divide by zero") //აქ ცოტა ავირიე და როგორც პირობამ მიკარნახა ისე ვქენი
    }else {
         console.log(a / b)
    }
        break;
    default:
        console.log("Unknown operator")



}
}

{
    const a = 12;
const b = 0;
const operator = "/";

switch(operator){
    case"+":
        console.log(a + b)
        break;
    case "-":
        console.log(a - b)
        break;
    case "*":
        console.log(a * b)
        break;
    case "/":
    if (b === 0){
        console.log("Cannot divide by zero") //აქ ცოტა ავირიე და როგორც პირობამ მიკარნახა ისე ვქენი
    }else {
        console.log(a / b)
    }
        break;
    default:
        console.log("Unknown operator")



}
}

{
    const a = 12;
const b = 4;
const operator = "^";

switch(operator){
    case"+":
        console.log(a + b)
        break;
    case "-":
        console.log(a - b)
        break;
    case "*":
        console.log(a * b)
        break;
        case "/":
    if (b === 0){
        console.log("Cannot divide by zero") //აქ ცოტა ავირიე და როგორც პირობამ მიკარნახა ისე ვქენი,  davixmare gemini
    }else {
        console.log(a/b)
    }
        break;
    default:
        console.log("Unknown operator")



}
}

// part b

const choice = "2"; // stringია ეს რიცხვი და მგონი  unknow choice გაუშვებს

switch (choice) {
  case 1:
    console.log("Start game");
    break;
  case 2:
    console.log("Show scores");
    break;
  case 3:
    console.log("Quit");
    break;
  default:
    console.log("Unknown choice");
}

//  ===  არის მკაცრი შედარება, შესაბამისად "2" და 2 სხვადასხვა ტიპისაა და დეფოლტში გადავა{

{
const choice = "2"; 

switch (Number (choice)) {
  case 1:
    console.log("Start game");
    break;
  case 2:
    console.log("Show scores");
    break;
  case 3:
    console.log("Quit");
    break;
  default:
    console.log("Unknown choice")
}
}

{
const choice = "1"; 

switch (Number (choice)) {
  case 1:
    console.log("Start game");
    break;
  case 2:
    console.log("Show scores");
    break;
  case 3:
    console.log("Quit");
    break;
  default:
    console.log("Unknown choice")
}
}

{
    const choice = "3"; 

switch (Number (choice)) {
  case 1:
    console.log("Start game");
    break;
  case 2:
    console.log("Show scores");
    break;
  case 3:
    console.log("Quit");
    break;
  default:
    console.log("Unknown choice")
}
}

{
    const choice = "g"; 

switch (Number (choice)) {
  case 1:
    console.log("Start game");
    break;
  case 2:
    console.log("Show scores");
    break;
  case 3:
    console.log("Quit");
    break;
  default:
    console.log("Unknown choice")
}
}