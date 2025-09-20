// // // a = 6
// // // b = 5
// // // c = a + b
// // // console.log("The sum of a and b is:" , c);
// // let a =  " manish "
// // let b = 6
// // console.log(a+b)

// // console.log(typeof(a+b))

// // const a1 = {
// //     name : "manish",
// //     section : 1,
// //     isPrincipal : false

// // }

// // a1['friend '] = "Shubham"
// // console.log(a1)

// // const dict = {
// //     appreciate : " recognize  the full worth of . ",
// //     ataraxia : " a state of freedom from emotional distributive and anxiety ",
// //     yakka : " work hard  "
// // }
// // console.log(dict)

// console.log("operators in java ")
// let a =10 ;
// let b = 3 ;
// console.log("a + b=", a+b)
// console.log("a  b=", a-b)
// console.log("a * b=", a*b)
// console.log("a / b=", a/b)
// console.log("a % b=", a%b)
// console.log("a ** b=", a**b)
// console.log("++a =", ++a)
// console.log("a++ b=", a++)
// console.log("--a=", --a)
// console.log("a++ =", a++)

// conditional statement

// let a = prompt("Hey whats you age? ");
//  a = Number.parseInt(a)  ;   //converting string to a number
// console.log(typeof a)
// if(a<0){
//     alert("This is valid age");
// }
// else if (a<9){
//     alert(" don't think about it ")
// }
// else if (a<18 && a>=9){
//     alert(" do  not look about it either you will be die  ")
// }
// else{
//     alert("This  is not valid age ")
// }

// // const expr = 'Papayas';
// switch (expr) {
//   case 'Oranges':
//     console.log('Oranges are $0.59 a pound.');
//     break;
//   case 'Mangoes':
//   case 'Papayas':
//     console.log('Mangoes and papayas are $2.79 a pound.');
//     // Expected output: "Mangoes and papayas are $2.79 a pound."
//     break;
//   default:
// //     console.log(`Sorry, we are out of ${expr}.`);
// // }

// let num = prompt(" what is your age")
// num = Number.parseInt(num)
// if (num%2==0  && num&3==0) {
//     console.log("divisible by 2 ")
// }
// else{
//     console.log("divisible by 3")
// }

// forloop

// for ( let i =0 ; i<10 ; i++){
//     console.log(i)
// }

// let obj= {
//     manish : 29,
//     satish : 23,
//     pinky : 34,
//     harry : 18
// }
// for ( let a in obj ){
//     console.log("marks of "+a+" are" + obj[a])

// }

// function
// let a=1
// let b=2
// function you( x, y ){
//  console.log("how r u")
//     return x+y
// }
// console.log(you(a, b))

// practice

// let marks={
//     man : 44,
//     abhi : 12,
//     dhi: 33,
//     sud : 66
// }
// for( let i = 0; i < Object.keys(marks).length;i++){
//  console.log(" the marks of "+ Object.keys(marks)[i] + " are"   +    marks[ Object.keys(marks)[i]])
// }

// template literals

// let boy1 = " manish "
// let boy2 = "raj "
// let sentence = `${boy2}  is a friend of  ${boy1} `
// console.log(sentence)

// let name = " manish "
// console.log(name)
// console.log(name.length)
// // console.log(name.toUpperCase())
// // console.log(name.slice(2, 4))
// // console.log(name.replace("mani","shim"))
// let friend = "Sudhir"
// console.log(name.concat("is a friend of  ",friend))

// let friend2= "      aman      "
// console.log(friend2.trim())

// arary

// let  num = [1, 2, 3, 4 ]
// let b = num.toString()
// console.log(b)
// let c = num.join("->")
// console.log(c)
// // r = num.pop()
// r =num.push(18)
// console.log(num , r)

// let num = [3, 45 , 54 ,66,77]
// // delete num[1]
// // console.log(num)

// let num2= [23, 23, 33, 74]
// let num3= [29, 28, 63, 84]
// let newArray =num.concat(num2)
// // console.log(newArray)
// // console.log(num , num3)
// let compare = ( a , b)=>{
//     return a-b
// }
// let num = [ 1 ,55, 66,666,7,8,]
// num.sort(compare)
// num.reverse()
// num.splice(2 , 3 ,333,444)
// console.log(num)

// // loop

// let num = [3, 4, 5, 8]
// num.forEach((element)=> {
// //     console.log(element*element)
// })

// let num = [1, 3, 4, 66 ,88]

// for(let i=0; i<num.length; i++)
// {
//     console.log(num[i])
// }

// //   for each loop

// num.forEach((element) => {
// //  make sure your parenthesis should be placed
//      console.log( element*element )
//     })

// Array.from
// let name = "Harry"
// let arr = Array.from(name)
// console.log(arr)

// // for...of
// // let num = [1, 4, 6, 4 ]
// for (let i of num){
//     console.log(item)
// }

// // for...in
// let num = [1, 4, 6, 4 ]
// for (let i in num){
//     console.log(i)
// }

// all in one

// let x = [ 55 , 44, 66, 77]
// for (let i in x){
//       console.log(i)
// }
//  for ( let i of x)
//     {
//     console.log(i)
//  }
// Array.from(x)
// console.log(x)

// use of map

// let arr = [45, 66 , 88]
// let t = arr.map((value , index, Array )=>{
// console.log(value , index , Array)
// return value +5
// })
// console.log(t)

// array filter method

// let arr2 = [5, 35, 67, 87,99 ]
// let a2 = arr2.filter((a) => {
//     return a>10
// })
// console.log(a2)

// array reduce method

// let arr3 = [1, 2, 3, 4, 5, 4, 3, 2, 1];
// let newarr3 = arr3.reduce((h1, h2) => {
//   return h1 + h2;
// });
// console.log(newarr3);

// // que 1

// let arr=[1,23,3,4,5,7]
// let a = prompt("enter the number")
// a = Number.parseInt(a)
// // console.log(a)) {
    
// alert(" Enter the value of b")
// let a = prompt("Enter b here ")
// document.write(b)

// BOM AND DOM 

// console.log(document)

// document.body.style.background="grey"





