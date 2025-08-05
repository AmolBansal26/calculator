function appendToDisplay(a) {
  if (a == "*" || a == "+" || a == "-" || a == "/") {
    let display = document.getElementById("display").value;
    if (
      display[display.length - 1] == "*" ||
      display[display.length - 1] == "-" ||
      display[display.length - 1] == "+" ||
      display[display.length - 1] == "/"
    ) {
      let final = display.slice(0, display.length - 1);
      document.getElementById("display").value = final + a;
    } else {
      document.getElementById("display").value += a;
    }
  } else {
    document.getElementById("display").value += a;
  }
}

// function calculator() {
//   let b = document.getElementById("display").value;
//   let result = eval(b);
//   document.getElementById("display").value = result;
// }


function calculator() {
  try {
    let b = document.getElementById("display").value;
    let result = eval(b);  
    document.getElementById("display").value = result;
  }catch (err) {
    console.log("the statement not complete");  
  }   
}

function clearDisplay() {
  document.getElementById("display").value = "";
}
