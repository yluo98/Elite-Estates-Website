// SERVICES PAGE FUNCTIONS (USED BY ee_service.html)


// ESTIMATE FEE FUNCTION: READS THE CHOSEN SERVICE AND PRICE
function estimateFee() {
    var service = document.getElementById("service_choice").value;
    var price = document.getElementById("property_price").value;
    var result = document.getElementById("estimate_result");
    var rate = 0;

    // STOP AND WARN THE USER IF THE FORM IS NOT FILLED IN PROPERLY
    if (service == "") {
        alert("Please choose a service.");
        return false;
    }
    if (price == "" || price <= 0) {
        alert("Please enter a price greater than 0.");
        return false;
    }

    // PERCENTAGES MATCH THE FEES TABLE ON THE PAGE
    if (service == "buy" || service == "sell") {
        rate = 2;
    } else if (service == "rent") {
        rate = 5;
    } else {
        rate = 8;
    }

    var fee = price * rate / 100;

    // WRITE THE RESULT INTO THE PAGE AND UNHIDE THE BOX
    // (IT STARTS HIDDEN WITH display: none IN ee.css)
    result.innerHTML = "Our fee (" + rate + "%): <strong>AED " + fee + "</strong>";
    result.style.display = "block";

    return false;
}


// TOGGLE ANSWER FUNCTION: SHOWS A FAQ ANSWER IF IT IS HIDDEN,
// HIDES IT IF IT IS SHOWING
function toggleAnswer(id) {
    var answer = document.getElementById(id);
    var sign = document.getElementById(id + "_sign");

    if (answer.style.display == "block") {
        answer.style.display = "none";
        sign.innerHTML = "+";
    } else {
        answer.style.display = "block";
        sign.innerHTML = "-";
    }
}


// BOOK CONSULTATION FUNCTION: ASKS THE USER TO CONFIRM BEFORE
// LEAVING FOR THE CONTACT PAGE. confirm() GIVES true FOR OK AND
// false FOR CANCEL, AND RETURNING false STOPS THE LINK FROM OPENING.
function bookConsultation() {
    var ok = confirm("Would you like to go to the Contact Us page to book your free consultation?");
    return ok;
}
