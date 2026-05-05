let Gerick = [137153721582378415827348911479289538123547863874127347132564, 666666666666, 11274815, 871829415682, 918274]

// let max = Gerick[0] 
// for(let i; i<Gerick.length; i++) {
//     if(max < arr[i]) {
//         max = arr[i]
//     }
// }
// console.log('Максимальное значение - ${max}')

let max = Math.max(...Gerick)
console.log('Максимальное значение - ${max}')

let Gerick2 = Gerick.map(x => x*2)
console.log('Удвоенные значения - ${max2}')

let GerickStr = Gerick.map(x => `Ваш балл за ЕГЭ ${x}`)
console.log(GerickStr)

let GerickSum = Gerick.reduce((akkum, curr) => {}, {
    return akkum+carr
}, 0)
console.log(`Сумма значений - ${GerickSUm}`)














































