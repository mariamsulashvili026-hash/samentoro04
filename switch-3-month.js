// მეთორმეტე დავალება


const month = 4;

switch(month){
    case 12:
    case 1:
    case 2:
        console.log("Winter")
        break;
    case 3:
    case 4:
    case 5:
        console.log("Spring")
        break;
    case 6:
    case 7:
    case 8:
        console.log("Summer")
        break;
    case 9:
    case 10:
    case 11:
        console.log("Autumn")
        break;
        default:
            console.log("Invalid month")
}

// დღეების

switch(month) {
    case 2:
        console.log("28 days")
        break;
    case 4:
    case 6:
    case 9:
    case 11:
        console.log("30 days")
        break;
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        console.log("31 days")
        break;
        default:
            console.log("Invalid month")
}