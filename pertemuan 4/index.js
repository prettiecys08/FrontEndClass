//JavaScript function

//1.Function declaration 
//bisa di panggil dulu sebelum function
// function greetings(){
//     console.log("hello world")
// }
// greetings() // function call



//2. Function expression
//tdd bisa dinpanggil sebeleum function
// const  greetings2 = function () {
//     console.log("hello world")
// }
// greetings2()

//Function with input value (argument & parameter) dan return value (output)
// cara 1
// function greetings (fullname){
//     return "hello"+ fullname

// argument
// let output = greetings("praysi")

// // cara 2
// const greetings2 = function (fullname){
//     return "hello" + fullname
// }

// let output2 = greetings2 ("praysi")
// console.log(output2)

//global, local, dan block dari variabel
// let x = 10
// console.log(x) //10
// function func1(){
//     let y = 20 // local variabel
//     console.log(x)//10
//     console.log(y)//20
//     if(true){
//         let z = 30 // block variabek
//         console.log(x)//10
//         console.log(y)//20
//         conaole.log(z)//30
//     }
//     console.log(z) //ERROR
// }
// console.log(y) //ERROR
// func1()

//Mini Exercise modif exercise terakhir tentang menghutung tb/bb buat menggunakan fungsi diamana 
// berat dan tinggi di masukkan sebagai argument dan output adalah BMI

// Rumus : berat (kg) / (tinggi (m) * tinggi(m))
// Tampilkan hasilnya jika:
// BMI > 25 : "BMI anda adalah ___ : kelebihan berat badan"
// BMI < 25 : "BMI anda adalah ___ : berat badan normal"
// let berat = 73
// let tinggi = 1.7
// let bmi = berat / (tinggi ** 2)
// let hasil = bmi > 25 ? "BMI anda adalah " + bmi + ": kelebihan berat badan" : "BMI anda adalah " + bmi + ": berat badan normal"
// console.log(hasil)

function Calculatebmi (berat , tinggi){
        const bmi = berat / (tinggi*tinggi)
        return bmi > 25 ? "BMI anda adalah " + bmi + ": kelebihan berat badan" : "BMI anda adalah " + bmi + ": berat badan normal"
    }
//argument        
let output = Calculatebmi(50, 1.58)
console.log(output)