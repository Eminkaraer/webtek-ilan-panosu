// Bu modül yalnızca ilan verisini getirir; sayfanın görünümünü yönetmez.
export async function ilanlariGetir(adres) {
  const yanit = await fetch(adres);

  if (!yanit.ok) {
    throw new Error("HTTP durum kodu: " + yanit.status);
  }

  return await yanit.json();
}
