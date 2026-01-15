var input = document.getElementById("input");
var result = document.getElementById("result");

// = button
function calculator() {
  var userInput = input.innerText;

  var answer = eval(userInput);

  // sirf answer result screen pe
  result.innerText = answer;
}

// buttons
function editscreen(data) {

  if (data === 'C') {
    input.innerText = "0";
    result.innerText = "";
    return;
  }

  if (data === 'del') {
    if (input.innerText.length === 1) {
      input.innerText = "0";
    } else {
      input.innerText = input.innerText.slice(0, -1);
    }
    return;
  }

  if (input.innerText === "0") {
    input.innerText = data;
  } else {
    input.innerText += data;
  }
}
