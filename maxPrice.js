const phones = [
    {name:'iphone15', price:150000, camera:'50mp', color:'black'},
    {name:'motorola', price:50000, camera:'30mp', color:'white'},
    {name:'oneplus', price:75000, camera:'50mp', color:'blue'},
    {name:'iphone6', price:7000, camera:'5mp', color:'cyan'},
    {name:'nokia', price:500, camera:'5mp', color:'chrrey'}
]

function getHighQualityPhone(phones){
    let max = phones[0];
    for(const phone of phones){
       if(phone.price > max.price){
        max = phone;
       }
    }
    return max;
   
}
const BestPhone = getHighQualityPhone(phones);
console.log(BestPhone);

