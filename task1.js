function validateCardNumber(cardNumber) {
    const regex = /^[45]\d{15}$/;
    if (regex.test(cardNumber)) {
        console.log("Card number is valid!");
    } else {
        console.log("Card number is not valid!");
    }
}

validateCardNumber("4111111111111111");
validateCardNumber("5111111111111111");
validateCardNumber("3111111111111111");
validateCardNumber("411111111111111");
validateCardNumber("41111111111111112");
