function productQuantity(shirtQuantity, pantQuantity, shoeQuantity){
    const shirtPrice = 500;
    const pantPrice = 300;
    const shoePrice = 900;

    const shirtTotalPrice = shirtQuantity * shirtPrice;
    const pantTotalPrice = pantQuantity * pantPrice;
    const shoeTotalPrice = shoeQuantity * shoePrice;

    const TotalProductPrice = shirtTotalPrice + pantTotalPrice + shoeTotalPrice;

    return TotalProductPrice;
}

const price = productQuantity(2, 3, 1);
console.log('TotalPriceOfTheProduct :', price);