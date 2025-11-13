//2.  Buat file messages.js.
import helloWorld from "helloWorld.js";

async function messages() {
  const msg = await helloWorld();
  console.log(msg);
}
messages();

// 1. Mengapa kita perlu menambahkan await di dalam messages?  
// = Karena helloWorld() mengembalikan Promise. Dengan await, kita bisa langsung 
//   mendapatkan nilai hasil resolvenya (string "Hello World!").  

// 2. Apa yang terjadi jika await dihapus?  
// = Variabel msg hanya akan berisi Promise, sehingga isinya bukan teks yang kita 
//   inginkan, melainkan objek janji yang belum tentu sudah selesai.  

// 3. Mengapa kita perlu menggunakan export dan import di sini?  
// = export membuat fungsi bisa diakses dari luar file, sedangkan import digunakan 
//   untuk memanggilnya di file lain. Tanpa ini, fungsi hanya bisa dipakai di file asal.  
