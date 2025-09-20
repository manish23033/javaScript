// let age =prompt("Enter your age")
// age =Number.parseInt(age)
// let runAgain = true;
// while(runAgain){
// const canDrive=(age)=>{
//     return age>=18?true:false
// }
// if (canDrive(age)){
//     alert("yes u can drive ")
// }
// else{
//     alert("yes u can not drive ")
    
// }
// runAgain=confirm("Do want to play again...")
// }
const changeBodyRed = ( ) => {
    document.body.firstElementChild.style.background="yellow"
}

let b = document.body
console.log("First child of b is  :" , b.firstChild)
console.log("First child of b is  :" , b.firstElementChild)
