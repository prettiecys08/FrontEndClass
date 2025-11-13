import { ambilDataUser } from "./AmbilDataUser.js";

ambilDataUser();

//1. Mengapa kita butuh .json() setelah fetch()?
//Karena fetch() hanya mengembalikan objek Response yang berisi metadata HTTP,  
//sedangkan data utamanya masih dalam bentuk stream.  
//.json() dipakai untuk membaca stream tersebut lalu mengubahnya ke format JavaScript object.  
//2. Jika API gagal merespons, bagaimana cara menambahkan error handling?
//=Gunakan .catch() dalam promise chaining, atau try...catch pada async/await.