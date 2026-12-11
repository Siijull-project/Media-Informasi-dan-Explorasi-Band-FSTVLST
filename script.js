document.querySelectorAll("body.menu ul a").forEach(function (link) {
    link.addEventListener("click", function () {
        document.querySelectorAll("body.menu ul a").forEach(function (menuLink) {
            menuLink.classList.remove("aktif");
        });
        link.classList.add("aktif");
    });
});

var formPendaftaran = document.getElementById("form-pendaftaran");

if (formPendaftaran) {
    formPendaftaran.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Terima kasih, Anda sudah terdaftar");
        formPendaftaran.reset();
    });
}
