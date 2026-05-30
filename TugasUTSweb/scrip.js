// FITUR 1 - DARK MODE

function ubahTema(){

    document.body.classList.toggle("dark-mode");

}


// FITUR 2 - ALERT

function tampilkanPesan(){

    alert("Halo, selamat datang di website profil Nengsih!");

}


// FITUR 3 - FORM

function kirimPesan(event){

    event.preventDefault();

    let nama = document.getElementById("nama").value;

    alert("Terima kasih " + nama + ", pesan berhasil dikirim!");

}