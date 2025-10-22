document.addEventListener('DOMContentLoaded', () => {
    //Headers

    const dateDom = document.getElementById('invoice-date')
    dateDom.innerText = data.invoiceDate
    dateDom.classList.remove('no-value')

    const invoiceNoDom = document.getElementById('invoice-no')
    invoiceNoDom.innerText = data.invoiceNo
    invoiceNoDom.classList.remove('no-value')

    //Bill To
    const billToNameDom = document.getElementById('bill-to-name')
    billToNameDom.innerText = data.billToName
    billToNameDom.classList.remove('no-value')

    let billTohtmlString = ''
    for (let i = 0; i < data.billToAddress.length; i++){
        billTohtmlString = billTohtmlString + data.billToAddress[i] + '<br/>'
    }
    const billToAddressDom = document.getElementById('bill-to-address')
    billToAddressDom.innerHTML = billTohtmlString
    billToAddressDom.classList.remove('no-value')

    const billToCity = document.getElementById('bill-to-city')
    billToCity.innerText = data.BillToCity
    billToCity.classList.remove('no-value')

    const billToState = document.getElementById('bill-to-state')
    billToState.innerText = data.billToState
    billToState.classList.remove('no-value')

    const billToZipCode = document.getElementById('bill-to-zip-code')
    billToZipCode.innerText = data.billToZipCode
    billToZipCode.classList.remove('no-value')

    const billToPhoneNo = document.getElementById('bill-to-phone-no')
    billToPhoneNo.innerText = data.billToPhoneNo
    billToPhoneNo.classList.remove('no-value')

    //Ship To
    const shipToNameDom = document.getElementById('ship-to-name')
    shipToNameDom.innerText = data.shipToName
    shipToNameDom.classList.remove('no-value')

    let shipTohtmlString = ''
    for (let i = 0; i < data.shipToAddress.length; i++){
        shipTohtmlString = shipTohtmlString + data.shipToAddress[i] + '<br/>'
    }
    const shipToAddressDom = document.getElementById('ship-to-address')
    shipToAddressDom.innerHTML = shipTohtmlString
    shipToAddressDom.classList.remove('no-value')

    const shipToCity = document.getElementById('ship-to-city')
    shipToCity.innerText = data.shipToCity
    shipToCity.classList.remove('no-value')

    const shipToState = document.getElementById('ship-to-state')
    shipToState.innerText = data.shipToState
    shipToState.classList.remove('no-value')

    const shipToZipCode = document.getElementById('ship-to-zip-code')
    shipToZipCode.innerText = data.shipToZipCode
    shipToZipCode.classList.remove('no-value')

    const shipToPhoneNo = document.getElementById('ship-to-phone-no')
    shipToPhoneNo.innerText = data.shipToPhoneNo
    shipToPhoneNo.classList.remove('no-value')

    subTotal = 0
    tableHtmlString = ''
    for (let i = 0; i < data.products.length; i++){
        let amount = data.products[i].quantity * data.products[i].unitPrice
        subTotal = subTotal + amount
        tableHtmlString = tableHtmlString + '<tr>'
        tableHtmlString = tableHtmlString + '<td class="border-above-below">' + data.products[i].description +'</td>'
        tableHtmlString = tableHtmlString + '<td class="border-above-below text-center">' + data.products[i].quantity +'</td>'
        tableHtmlString = tableHtmlString + '<td class="border-above-below text-right">' + data.products[i].unitPrice.toFixed(2) +'฿</td>'
        tableHtmlString = tableHtmlString + '<td class="border-above-below text-right">' + amount.toFixed(2) +'฿</td>'
        tableHtmlString = tableHtmlString + '</tr>'
    }
    const tableDom = document.getElementById('table')
    tableDom.innerHTML = tableHtmlString

    const totalTableDom = document.getElementById('total-table')
    totalTableHtmlString = ''
    totalTableHtmlString = totalTableHtmlString + '<tr>'
    totalTableHtmlString = totalTableHtmlString + '<th>Tax Rate:</th>'
    totalTableHtmlString = totalTableHtmlString + '<th>Shipping:</th>'
    totalTableHtmlString = totalTableHtmlString + '<th class="text-right">Subtotal:</th>'
    totalTableHtmlString = totalTableHtmlString + '<td class="text-right" id="sub-total">'+ subTotal.toFixed(2) +'฿</td>'
    totalTableHtmlString = totalTableHtmlString + '</tr>'

    let saleTax = subTotal * data.tax / 100
    totalTableHtmlString = totalTableHtmlString + '<tr>'
    totalTableHtmlString = totalTableHtmlString + '<td class="text-center">' + data.tax.toFixed(2) +'</td>'
    totalTableHtmlString = totalTableHtmlString + '<td class="text-center">'+ data.shipToName +'</td>'
    totalTableHtmlString = totalTableHtmlString + '<th class="text-right">Sales Tax:</th>'
    totalTableHtmlString = totalTableHtmlString + '<td class="text-right" id="sub-total">'+ saleTax.toFixed(2) +'฿</td>'
    totalTableHtmlString = totalTableHtmlString + '</tr>'

    totalTableHtmlString = totalTableHtmlString + '<tr>'
    totalTableHtmlString = totalTableHtmlString + '<td></td>'
    totalTableHtmlString = totalTableHtmlString + '<td></td>'
    totalTableHtmlString = totalTableHtmlString + '<th class="text-right">Miscellaneous:</th>'
    totalTableHtmlString = totalTableHtmlString + '<td class="text-right" id="sub-total">'+ (0).toFixed(2) +'฿</td>'
    totalTableHtmlString = totalTableHtmlString + '</tr>'

    let invoiceTotal = subTotal + saleTax
    totalTableHtmlString = totalTableHtmlString + '<tr>'
    totalTableHtmlString = totalTableHtmlString + '<td></td>'
    totalTableHtmlString = totalTableHtmlString + '<td></td>'
    totalTableHtmlString = totalTableHtmlString + '<th class="text-right border-below">Invoice Total:</th>'
    totalTableHtmlString = totalTableHtmlString + '<td class="text-right border-below" id="sub-total">'+ invoiceTotal.toFixed(2) +'฿</td>'
    totalTableHtmlString = totalTableHtmlString + '</tr>'

    totalTableHtmlString = totalTableHtmlString + '<tr>'
    totalTableHtmlString = totalTableHtmlString + '<td></td>'
    totalTableHtmlString = totalTableHtmlString + '<td></td>'
    totalTableHtmlString = totalTableHtmlString + '<th class="border-below text-right"></th>'
    totalTableHtmlString = totalTableHtmlString + '<td class="border-below"></td>'
    totalTableHtmlString = totalTableHtmlString + '</tr>'

    totalTableDom.innerHTML = totalTableHtmlString

    //Comment
    const commentDom = document.getElementById('comment')
    commentDom.innerText = data.comment
    commentDom.classList.remove('no-value')

    //Contact
    const contactNameDom = document.getElementById('contact-name')
    contactNameDom.innerText = data.contactName
    contactNameDom.classList.remove('no-value')

    const contactPhoneNoDom = document.getElementById('contact-phone-no')
    contactPhoneNoDom.innerText = data.contactPhoneNo
    contactPhoneNoDom.classList.remove('no-value')

    const contactEmailDom = document.getElementById('contact-email')
    contactEmailDom.innerText = data.contactEmail
    contactEmailDom.classList.remove('no-value')
})