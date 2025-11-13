//JavaScript Varibale & Operators
// 1. JavaScript Variable
// # Let masih bisa diubah ubah sedangkan Const tidak bisa diubah

// let fullName = "John Doe"  // # Kalo di JavaScript ini yang digunakan (camel case)
// let full_name = "John Doe" // (snake case)
// let FullName = "John Doe"  // (pascal case)\\

// console.log(fullName)

// // Tipe data di JS
// const gender = "Male" //String
// let age = 19 //Number integer 
// let weight = 65.5 // Number float 
// let isMarried = false // boolean
// let grade = null // null
// let address // Undefined

// console.log(gender, age, weight, isMarried, grade, address)


// 2. JavaScript Operator 
// a. Arithmetic Operator (+, -, , /, &,*)
// let bil1 = 20
// let bil2 = 5
// console.log(bil1 + bil2)
// console.log(bil1 - bil2)
// console.log(bil1 * bil2)
// console.log(bil1 / bil2)
// console.log(bil1 & bil2)
// console.log(bil1 ** bil2)

// Mini Exercise
// Buatlah program yang menghitung luas lingkaran
//dimana jari jari anda tentukan sendiri
// dan tentukan hasil

// const PHI = 3.14
// const jari2 = 5 
// let luas = 3.14 * (jari2**2)
// console.log (luas) 

// b. Assigment Operators (=, +=, -=, *=,/=)
// let bilangan = 5
// bilangan = bilangan + 10 // 15
// bilangan += 5 //20
// console.log(bilangan)

// c. String Operator (+) concatination
// let firstName = "John Doe"
// let lastName = "John Doe"
// let fullName= firstname + " " + lastName
// console.log(fullName)

//d. Relational Operator (==, ===, <=, >=, <, >, !=)
// let bil1 = 10
// let bil2 = 20
// let bil3 = "10"
// console.log(bil1 == bil3) //true
// console.log(bil1 === bil3) //false
// console.log(bil1 > bil2) //false
// console.log(bil1 < bil2) //true

//e. Logical Operator (&&, ||, !)
// console.log(true && true) //true
// console.log(true && false) //false
// console.log(false && true) //false
// console.log(false && false) //false
// console.log(true || true) //true
// console.log(true ||false) //true
// console.log(false || true) //true
// console.log(false || false) //false
// console.log(!true) //false

// f. Ternary Operators (? :)
// let age = 16
// let isEligible = age >= 17 ? "Bisa buat KTP" : "Belum bisa buat KTP"
// console.log(isEligible)

//Mini Exercise
//Buatlah program yg menghitung BMI (Body Mass Index)
//Rumus : berat (kg) / (tinggi (m) * tinggi(m))
//Tampilkan hasilnya jika:
//BMI > 25 : "BMI anda adalah ___ : kelebihan berat badan"
//BMI < 25 : "BMI anda adalah ___ : berat badan normal"
// let berat = 73
// let tinggi = 1.7
// let bmi = berat / (tinggi ** 2)
// let hasil = bmi > 25 ? "BMI anda adalah " + bmi + ": kelebihan berat badan" : "BMI anda adalah " + bmi + ": berat badan normal"
// console.log(hasil)