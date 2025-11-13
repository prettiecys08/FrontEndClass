// Asynchronous JavaScript

// Synchronous -> single thread -> blocking
// console.log("Proses 1");
// console.log("Proses 2");
// console.log("Proses 3"); // Proses yang memakan waktu lama
// console.log("Proses 4");

// Asynchronous -> multi thread -> non blocking
// 1. Pararel
// setTimeout(() => {
//     console.log("Proses 1");
// }, 5000)
// setTimeout(() => {
//     console.log("Proses 2");
// }, 2000)
// setTimeout(() => {
//     console.log("Proses 3");
// }, 4000)
// setTimeout(() => {
//     console.log("Proses 4");
// }, 3000)

// 2. Concurrent
// setTimeout (() => {
//     console.log("Proses 1")
//     setTimeout(() => {
//         console.log("Proses 2")
//         setTimeout(()=> {
//             console.log("Proses 3")
//             setTimeout (() => {
//                 console.log("Proses 4")
//                 setTimeout (() => {
//                     console.log("Proses 5")
//                     setTimeout(() => {
//                         console.log ("Proses 6")
//                         setTimeout (() => {
//                             console.log ("Proses 7")
//                         }, 5000)
//                     }, 5000)
//                 }, 5000)
//             }, 5000)
//         }, 5000)
//     }, 5000)
// , 5000})

// Promise
// let condition = trust
// const newPromise((resolve, reject) => {
//     if (condition) {
//         resolve("Berhasil")
//     } else {
//         reject("Gagal")
//     }
// })

//ambil data dari API menggunakan promise fetch
fetch("https://jsonplaceholder.typicode.com/users")
.then((result) => result.json())
.then((json) => console.log(jso))
.catch((error) => console.log(error));

//mini Exercise
//rubah then - catch daiatas menggunakan async /await dan
//tampilkan field nama saja

const getDataJSON = async () => {
    const result = await fetch ("https://jsonplaceholder.typicode.com/users"); //p
    const json = await result.json(); //proses 2
    json.forEach(({name})=> {
        console.log(item.name);

    });
};