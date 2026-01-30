//Variable Scope
let finalCounter;

for (let i = 1; i <= 5; i++) {
    console.log("Inside loop, i =", i);
    finalCounter = i;
}

console.log("Outside loop, finalCounter =", finalCounter);

//Logical operators
function canEnterVenue(age, hasID, hasParentConsent) {
    if (age >= 18 && hasID) {
        return "Access granted: 18 or older with valid ID.";
    } else if (age >= 13 && age <= 17 && hasID && hasParentConsent) {
        return "Access granted: minor with parent consent and valid ID.";
    } else if (age < 13) {
        return "Access denied: under 13 is not allowed.";
    } else if (!hasID) {
        return "Access denied: valid ID is required.";
    } else {
        return "Access denied: requirements not met.";
    }
}

console.log(canEnterVenue(25, true, false));
console.log(canEnterVenue(16, true, true));
console.log(canEnterVenue(16, true, false));
console.log(canEnterVenue(10, true, true));
console.log(canEnterVenue(20, false, false));
console.log(canEnterVenue(15, false, true));

//Array
const shoppingCart = ["apple", "bread", "milk"];
console.log("Initial cart:", shoppingCart);

shoppingCart.push("eggs");
shoppingCart.push("cheese");
console.log("After adding items:", shoppingCart);

shoppingCart.pop();
console.log("After removing last item:", shoppingCart);

shoppingCart[0] = "orange";
console.log("After changing first item:", shoppingCart);

// This will throw an error if uncommented
// shoppingCart = ["new", "array"];

console.log("Final cart:", shoppingCart);

//Function return
function calculateTax(price, taxRate) {
    return price + price * taxRate;
}

function formatPrice(amount) {
    return "$" + amount.toFixed(2);
}

function processOrder(price, quantity, taxRate) {
    const subtotal = price * quantity;
    const totalWithTax = calculateTax(subtotal, taxRate);
    return formatPrice(totalWithTax);
}

const orderTotal = processOrder(25.99, 3, 0.08);
console.log("Your total is:", orderTotal);

//Array loop
const scores = [85, 45, 92, 67, 55, 78, 34, 88, 91, 50, 73, 62];

let passingCount = 0;
let failingCount = 0;
let highest = scores[0];
let lowest = scores[0];
let total = scores[0];

for (let i = 1; i < scores.length; i++) {
    const score = scores[i];
    total += score;

    if (score >= 60) {
        passingCount++;
    } else {
        failingCount++;
    }

    if (score > highest) {
        highest = score;
    }

    if (score < lowest) {
        lowest = score;
    }
}

if (scores[0] >= 60) {
    passingCount++;
} else {
    failingCount++;
}

const average = total / scores.length;

console.log("Passing:", passingCount);
console.log("Failing:", failingCount);
console.log("Highest:", highest);
console.log("Lowest:", lowest);
console.log("Average:", average);

//
