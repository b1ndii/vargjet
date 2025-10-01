// // Lista bohet me []
// var frutat = ["Molla", "Dredhza", "Ananasi", "Bananja"]
// //               0         1          2          3    <-- Ja nisin prej 0

// // frutat[1] = "Kivi";
// // console.log(frutat[1]);

// // var emri = "Bind";
// // console.log(emri.length);
// console.log("Ne kete liste permbane ne total", frutat.length, "Elemente")

// var vitet = [1990, 1967 ,2010]

// function calcAge(birthYear){
//     return 2025 - birthYear
// }

// var age1 = calcAge(vitet[0]);
// console.log(age1);

// var age2 = calcAge(vitet[1]);
// console.log(age2);

// var age3 = calcAge(vitet[2]);
// console.log(age3);

// var frutat = ["Molla", "Dardha"];
// frutat.push("Dredhza");// <-- e shton ni element nfund
// frutat.pop();       //  <-- e hek elementin e fundit
// console.log(frutat);

// var words = ["life", "is"]
// words.push("beautiful");
// console.log(words);
// words.shift();
// console.log(words);

var numrat = [3,4,200,201,205,1]
console.log(Math.max(...numrat))
console.log(Math.min(...numrat))