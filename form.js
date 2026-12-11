// Başvuru formu sunucuya veri göndermez; örnek gönderimi sayfada gösterir.
const basvuruFormu = document.querySelector("#basvuru");
const basvuruIleti = document.querySelector("#basvuru-ileti");

basvuruFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();
  basvuruIleti.textContent = "Başvurunuz alındı.";
  basvuruFormu.reset();
});
