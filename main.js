  const input = document.getElementById("numberInput");
  const errorMsg = document.getElementById("error-message");
  const fahrenheitText = document.getElementById("fahrenheit");
  const kelvinText = document.getElementById("kelvin");
  const convertBtn = document.getElementById("convertBtn");
  const clearBtn = document.getElementById("clearBtn");

  // Validation
  input.addEventListener("input", function () {
    validateInput();
  });

  function validateInput() {
    const value = input.value;

    if (value.trim() === "") {
      input.classList.remove("error");
      errorMsg.style.display = "none";
      return false;
    } // if there are no spaces

    if (isNaN(value)) {
      input.classList.add("error");
      errorMsg.style.display = "block";
      return false;
    } else {
      input.classList.remove("error");
      errorMsg.style.display = "none";
      return true;
    } // if it is a number
  } // function validate input

  // Convert button
  convertBtn.addEventListener("click", function () {
    if (!validateInput()) {
      // Don't convert if invalid
      return;
    }

    let celsius = parseFloat(input.value);

    let fahrenheit = (celsius * 9/5) + 32;
    let kelvin = celsius + 273.15;

    fahrenheitText.textContent = "Fahrenheit: " + fahrenheit.toFixed(2);
    kelvinText.textContent = "Kelvin: " + kelvin.toFixed(2);
  });

  // Clear button
  clearBtn.addEventListener("click", function () {
    input.value = "";
    fahrenheitText.textContent = "";
    kelvinText.textContent = "";
    errorMsg.style.display = "none";
    input.classList.remove("error");
  });