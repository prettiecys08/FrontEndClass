export function AmbilDataUser() {
  fetch("https://reqres.in/api/users")
    .then((response) => response.json())
    .then((data) => {
      data.data.forEach(({ first_name, last_name }) => {
        console.log(first_name, last_name);
      });
    })
    .catch((error) => {
      console.error("Terjadi error:", error);
    });
}

export async function ambilDataUser() {
  try {
    const response = await fetch("https://reqres.in/api/users");
    const data = await response.json();

    data.data.forEach(({ first_name, last_name }) => {
      console.log(`Nama Lengkap: ${first_name} ${last_name}`);
    });
  } catch (error) {
    console.error("Terjadi error:", error);
  }
}


// 1. Apa perbedaan pendekatan Promise chaining dengan async/await?  
// = Keduanya sama-sama berbasis Promise.  
//   Bedanya, Promise chaining pakai .then/.catch, sedangkan async/await pakai sintaks 
//   mirip kode sinkron sehingga lebih mudah dibaca.  
