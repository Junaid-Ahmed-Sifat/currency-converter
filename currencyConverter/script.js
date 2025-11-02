const ConverterForm = document.getElementById('converter-form');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const amountInput = document.getElementById('amount');
const resultDiv = document.getElementById('result');


window.addEventListener("load", fetchCurrencies);

ConverterForm.addEventListener('submit',convertCurrency);

async function fetchCurrencies() {
    //https://api.exchangerate-api.com/v4/latest/USD
    const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
    const data = await response.json();
    // console.log(data)

    const currencyOptions = Object.keys(data.rates);

    currencyOptions.forEach(currency => { 
        const option1 = document.createElement('option');
        option1.value = currency;
        option1.textContent = currency;
        fromCurrency.appendChild(option1);

        // to currency options

        const option2 = document.createElement('option');
        option2.value = currency;
        option2.textContent = currency;
        toCurrency.appendChild(option2);

    });

}
async function convertCurrency(event){
    event.preventDefault();
    const amount= parseFloat(amountInput.value);
    const fromCurrVal= fromCurrency.value;
    const toCurrVal= toCurrency.value;

    if (amount <= 0) {
        resultDiv.textContent = "Please enter a valid amount.";
        alert("Please enter a valid amount.");
        return;
    }
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrVal}`);
    const data = await res.json();
    const rate = data.rates[toCurrVal];
    const convertedAmount = (amount * rate).toFixed(2);
    resultDiv.textContent = `${amount} ${fromCurrVal} = ${convertedAmount} ${toCurrVal}`;
}