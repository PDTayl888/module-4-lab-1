function formatFullName(firstName, lastName) {
    if (!firstName || !lastName) {
        return "**Invalid name input**"
    }
    const capFirst = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
    const capLast  = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();;
    const fullName = capLast + ", " + capFirst;
    return fullName;
}

const answerName = formatFullName("Gary", "boBarry");
console.log("FULL NAME : ", answerName);
let totalCost;

function calculateTotalCost(price, quantity, taxRate, percentageDiscount) {
    if (isNaN(price) || isNaN(quantity) || isNaN(taxRate)) {
        return "**Invalid input**"
    }
    
    if (typeof discount === 'number') {
        totalCost = ((price * quantity) * (1 + taxRate)) - ((percentageDiscount / 100) * price)
    } else {
        totalCost = (price * quantity) * (1 + taxRate);
    }
    return totalCost;
}

console.log("CALCULATE COST : ", calculateTotalCost(10, 1, .5, 50));
console.log("CALCULATE COST : ", calculateTotalCost(3, 50, .02, 75));
console.log("CALCULATE COST : ", calculateTotalCost(100, 0, 1, 100));
console.log("CALCULATE COST : ", calculateTotalCost(2, 10, 0, 20));

function checkEligibility(isEmployed, age) {
    if (isEmployed && age > 18) {
            return "Eligible";
        } else if (age > 18 && !isEmployed) {
            return "Conditionally eligible";
        } else {
            return "Not eligible";
    }
}

console.log("CHECK ELIGIBILITY : ", checkEligibility(true, 22));
console.log("CHECK ELIGIBILITY : ", checkEligibility(true, 10));
console.log("CHECK ELIGIBILITY : ", checkEligibility(false, 22));
console.log("CHECK ELIGIBILITY : ", checkEligibility(false, 10));
console.log("CHECK ELIGIBILITY : ", checkEligibility(true, 18));
console.log("CHECK ELIGIBILITY : ", checkEligibility(false, 18));
