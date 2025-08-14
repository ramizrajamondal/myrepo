// Q1. reverse a string or array 
//reverse an array
// let arr = ["ramiz","ishu","kamuu"]
// let narr = arr.splice(" ")
// .map((letter)=>{
//     return letter.split("").reverse().join("")
// })
// console.log(narr.join(" "))
//second way 
// let arr = ["ramiz","ishu","kamuu"]
// for(let i=arr.length-1; i>=0; i--){
//     console.log(arr[i])
// } 


// Q2. now its time to String

// let str = "ramiz raja"
// let nstr = str.split("").reverse().join("")
// console.log(nstr)

//what will be the output.

// if(true){
//     variable = 10;
//    console.log(variable);
// }
// because bydefult it take var is implicit type variable

// let n = 5;
// for(let i=1; i<=10; i++){
//     console.log(i*n);
// }

// Q3. callback function
// function add(a,b){
//     return a+b;
// }
// function display(operation){
//     var result = (operation)
//     console.log(result)
// }
// display(add(2,8))

//Q4. make a digital clock

// let hour = document.querySelector(".hours");
// let minuts = document.querySelector(".minuts");
// let second = document.querySelector(".second");
// let amorpm = document.querySelector(".amorpm");
// function mytime() {
//     let data = new Date()
//     let courrenthours = data.getHours()
//     let currentminuts = data.getMinutes()
//     let currentsecond = data.getSeconds()
//     if(courrenthours > 12){
//         courrenthours -= 12;
//         amorpm.innerHTML = "PM"
//     }
//     else{
//         amorpm.innerHTML = "AM"
//     }
//     if(courrenthours < 10){
//         courrenthours =  "0" + courrenthours;
//     }
//     if(currentminuts < 10){
//         currentminuts =  "0" + currentminuts;
//     }
//     if(currentsecond < 10){
//         currentsecond = "0" + currentsecond;
//     }
//     hour.innerHTML = courrenthours;
//     minuts.innerHTML = currentminuts;
//     second.innerHTML = currentsecond;
//     requestAnimationFrame(mytime);
// }
// requestAnimationFrame(mytime);


//Q5. shallow copy or deep copy

// let obj = {
//     fullname: "ramiz raja",
//     cgpa: 7.5,
//     adress: "chapra krisnanagr",
// }
//console.log(obj);
//let obj2 = JSON.parse(JSON.stringify(obj)); // for deep copy
//let obj2 = obj; // for shallo copy
// obj2.fullname = "rahul";
// console.log(obj2);
// console.log(obj);

//Q6. variable hoisting and function hoisting
//a.output will be undefined because only variable will 
//move on the top of the scope not the value. and if i create 
//it using let it will never happen variable hoisting is only 
// for decleartion the variable using var keyword
//console.log(age);
//var age = 20;
//b. output will be hello because in this case entire function got
// move on the top of the scope. and it will only happen when we
// declear a function in tradittional way.
// greet("hello");
// function greet(messege){
//     console.log(messege);
// }

//Q7. why function is call first class citizen in js

// createing a class 
// class student{
//     constructor(fullName,roll,dep){
//         this.fullName = fullName;
//         this.roll = roll;
//         this.dep = dep
//     }
// }
// let std1 = new student("ramiz",30,'B.C.A');
// console.log(std1);
// let std2 = new student("tuhin",10,'Btech');
// console.log(std2);

//Q8.clone of an object
// using spread operator

// let obj = {age: 45, job: "bussiness"}
// let obj2 = {...obj};
// obj2.age = 40;
// console.log("first Object",obj);
// console.log("second Object",obj2);
// console.log("after change first obj",obj);

// using assign to method 

//let obj2 = Object.assign({}, obj);
//console.log("second Object",obj2);

// asyncronious code to syncronious using asynic await
// async function getInfo() {
//     const data = await fetch("github//ramizmondal.com")
//     const fetchData = await data.json();
//     console.log(fetchData);
//    fetch("github//ramizmondal.com")
//    .then((res) => res.json())
//    .then((data) => console.log(data))
// }
// const btnone = document.querySelector(".start");
// const btntwo = document.querySelector(".stop");
// function sayHello(){
//     console.log("hello");
// }
// let ref;
// btnone.addEventListener("click",function(){
//     ref = setInterval(sayHello,2000);
// })
// btntwo.addEventListener("click",() => {
//     clearInterval(ref);
// })

//q10. random color generator
// function randomColor(){
//     let hex = "0123456ABCDEHG";
//     let color = "#";
//     for(let i=0; i<6; i++){
//         color += hex[Math.floor(Math.random()*16)];
//     }
//     return color;
// }

// console.log("hello i am one")
// setTimeout(() => {
//     console.log("i am from setTimeout")
// },0)

// console.log("hello i am two")

// promise
// const myPromise = new Promise((reslove,reject) => {
//     const istrue = false;
//     if(istrue){
//        reslove("sucess")
//     }
//     reject("fail")
// })
// .then((msg) => console.log(msg))
// .catch((err) => console.log(err))

// setTimeout
// setTimeout(() => {
//     console.log("from settimeout");
// },0);
