//დავალება 11 

const light = "yellow"; // ყველა დაიბეჭდება რადგან აკლია break

switch (light) {
  case "red":
    console.log("Stop");
  case "yellow":
    console.log("Get ready");
  case "green":
    console.log("Go");
  default:
    console.log("Unknown light");
}

{
    const light = "red"; // აქაც იგივე, ყველას დაბეჭდავს

switch (light) {
  case "red":
    console.log("Stop");
  case "yellow":
    console.log("Get ready");
  case "green":
    console.log("Go");
  default:
    console.log("Unknown light");
}
}

{
    const light = "green"; // აქაც ყველას დაბეჭდავს

switch (light) {
  case "red":
    console.log("Stop");
  case "yellow":
    console.log("Get ready");
  case "green":
    console.log("Go");
  default:
    console.log("Unknown light");
}
}

{
    const light = "blue"; // აქაც ყველა დაიბეჭდება

switch (light) {
  case "red":
    console.log("Stop");
  case "yellow":
    console.log("Get ready");
  case "green":
    console.log("Go");
  default:
    console.log("Unknown light");
}
}
// ტერმინალმა დაბეჭდა მხოლოდ იქიდან საიდანაც დამთხვევა იყო.  ეს ნამდვილად არ მახსოვდა

// გასწორებული ვარიანტი
{
    const light = "yellow"; // ყველა დაიბეჭდება რადგან აკლია break

switch (light) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Get ready");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Unknown light");

}
}
{
    const light = "red"; // აქაც იგივე, ყველას დაბეჭდავს

switch (light) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Get ready");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Unknown light");
}
}

{
    const light = "green"; // აქაც ყველას დაბეჭდავს

switch (light) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Get ready");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Unknown light");
}
}

{
    const light = "blue"; // აქაც ყველა დაიბეჭდება

switch (light) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Get ready");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Unknown light");
}
}