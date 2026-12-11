import { ilanlariGetir } from "./veri.js";

const $ = (secici) => document.querySelector(secici);
const ADRES = "./ilanlar.json";
const ALAN_ADI = {
  "on-yuz": "Ön yüz",
  "arka-uc": "Arka uç",
  veri: "Veri",
  sistem: "Sistem"
};

let ilanlar = [];
let basvuracaklarim = JSON.parse(localStorage.getItem("basvuracaklarim") || "[]");

function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.className = "kart-firma";
  firma.textContent = ilan.firma + " · " + ilan.sehir;

  const bilgi = document.createElement("p");
  bilgi.className = "kart-etiket";
  bilgi.textContent = ALAN_ADI[ilan.alan] + " · " +
    (ilan.tur === "staj" ? "Staj" : "İş");

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const tarih = document.createElement("p");
  tarih.textContent = "Son başvuru: " + ilan.sonBasvuru;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.dataset.id = ilan.id;
  const listedeMi = basvuracaklarim.includes(ilan.id);
  dugme.textContent = listedeMi ? "Listemden çıkar" : "Listeme ekle";
  dugme.setAttribute("aria-pressed", String(listedeMi));

  li.append(baslik, firma, bilgi, aciklama, tarih, dugme);
  return li;
}

function gorunenIlanlariGetir() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr-TR");

  return ilanlar.filter((ilan) => {
    const alanUygun = secilenAlan === "" || ilan.alan === secilenAlan;
    const metin = (ilan.pozisyon + " " + ilan.firma).toLocaleLowerCase("tr-TR");
    const aramaUygun = metin.includes(aranan);
    return alanUygun && aramaUygun;
  });
}

function ciz() {
  const liste = gorunenIlanlariGetir();
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", liste.length + " ilan gösteriliyor.");
}

function listeyiKaydet() {
  localStorage.setItem("basvuracaklarim", JSON.stringify(basvuracaklarim));
  $("#liste-sayisi").textContent = "Başvuracaklarım: " + basvuracaklarim.length;
}

$("#alan").addEventListener("change", ciz);
$("#arama").addEventListener("input", ciz);

$("#ilanlar").addEventListener("click", function (olay) {
  const dugme = olay.target.closest("button.basvur");
  if (!dugme) return;

  const id = Number(dugme.dataset.id);
  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((ilanId) => ilanId !== id);
  } else {
    basvuracaklarim.push(id);
  }
  listeyiKaydet();
  ciz();
});

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  listeyiKaydet();
  try {
    ilanlar = await ilanlariGetir(ADRES);
    ciz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
