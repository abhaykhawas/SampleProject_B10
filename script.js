
async function main() {
    const url = 'https://api.frankfurter.dev/v1/latest?base=USD';
    let response = await fetch(url)
    response = await response.json()

    const fromSelect = document.getElementById('from')
    const toSelect = document.getElementById('to')
    const convertBtn = document.getElementById('convertBtn')
    const result = document.getElementById('result')

    Object.keys(response.rates).forEach(currency => {
        const option1 = document.createElement('option')
        const option2 = document.createElement('option')

        option1.value = option1.textContent = currency
        option2.value = option2.textContent = currency

        fromSelect.appendChild(option1)
        toSelect.appendChild(option2)
    })


    convertBtn.addEventListener('click', () => {
        const amount = parseFloat(document.getElementById('amount').value)
        const from = fromSelect.value
        const to = toSelect.value

        // conver -> From - USD - To
        const amountInUsd = amount/response.rates[from]
        const converted = amountInUsd * response.rates[to]


        result.textContent = `${amount} ${from} = ${converted.toFixed(2)} ${to}`
    })
}



main()
