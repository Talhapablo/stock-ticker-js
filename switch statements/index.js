// * Price List
// * Coffee $2
// * Sandwiches $5
// * salad $4
// * lemon Cake $3




function selectItem(item) {
    let price = 0

    switch(item) {
        case 'coffee':
            price = 2
            break
        case 'sandwiches':
            price = 5
            break
        case 'salad':
            price = 4
            break
        case 'lemon cake':
            price = 3
            break
        default:
            return `Sorry, we dont sell ${item}`
    }
    return `You selected ${item}. This will be $${price}`
}
console.log(selectItem('coffee'))