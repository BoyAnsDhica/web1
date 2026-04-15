const nama = "boy ansdica"
let umur = "21"

let biodata = document.getElementById('biodata');

// FUNCTION BIODATA START
function Biodata(){

    let generasi; //buat baru variable tanpa nilai

if (umur > 15 && umur < 18 ){  // kondisi pertama
    generasi = ("generasi remaja") //menyatakan nilai variable generasi

} else if (umur > 18 && umur < 30 ){
    generasi = ("generasi dewasa")

} else if (umur < 10 && umur > 2 ){
    generasi = ("anak-anak ")

} else if (umur > 30 ){
    generasi= ("generasi tua") // hasil return di console undifined

} else{ // jika kondisi tidak terpenuhi
console.log("anda itu apa ?");
}

return biodata.innerHTML = generasi; // menampilkan output generasi ke div id biodata index
}
// return console.log(`generasi saya adalah ${generasi}`); memanggil hasil dari variable generasi 


// FUNCTION BIODATA END

console.log('nama saya =', nama ); // memanggil variable ada 2 cara : ', nama & ${nama}
console.log(`umur saya = ${umur} tahun`);

Biodata();
