function formatFullName(firstName, lastName) {
    if (!firstName || !lastName) {
        return "**Invalid name input**"
    }
    const capFirst = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
    const capLast  = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();;
    const fullName = capLast + ", " + capFirst;
    return fullName;
}

const answerName = formatFullName("", "boBarry");
console.log(answerName);
console.log("TEST TEST")

function calculateTotalCost(price, quantity, taxRate, discount) {
    if (isNaN(price) || isNaN(quantity) || isNaN(taxRate)) {
        return "**Invalid input**"
    }
    
    if (typeof discount === 'number') {
        const totalCost = ((price * quantity) * (1 + taxRate)) - ((discount / 100) * price)
    } else {
        const totalCost = (price * quantity) * (1 + taxRate);
    }
    return totalCost;
}


function checkEligibility(isEmployed, age) {
    if (isEmployed && age > 18) {
            return "Eligible";
        } else if (age > 18 && !isEmployed) {
            return "Conditionally eligible";
        } else {
            return "Not eligible";
    }
}


const answerPrice = calculateTotalCost(1,1,10);
console.log("TEST"," TEST ", "TEST")
console.log("price: " + answerPrice);
