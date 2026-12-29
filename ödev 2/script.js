function gorselTiklandi(icerikAdi) {
  return true;
}

function saatVeGunGoster() {
  var alan = document.getElementById("alt-saat");
  if (!alan) {
    return;
  }

  var gunler = [
    "Pazar",
    "Pazartesi",
    "Salı",
    "Çarşamba",
    "Perşembe",
    "Cuma",
    "Cumartesi"
  ];

  var aylar = [
    "Ocak",
    "Şubat",
    "Mart",
    "Nisan",
    "Mayıs",
    "Haziran",
    "Temmuz",
    "Ağustos",
    "Eylül",
    "Ekim",
    "Kasım",
    "Aralık"
  ];

  var simdi = new Date();
  var gun = gunler[simdi.getDay()];
  var gunNo = simdi.getDate();
  var ay = aylar[simdi.getMonth()];
  var yil = simdi.getFullYear();
  var saat = String(simdi.getHours()).padStart(2, "0");
  var dakika = String(simdi.getMinutes()).padStart(2, "0");
  var saniye = String(simdi.getSeconds()).padStart(2, "0");

  alan.innerHTML =
    gun + " • " + saat + ":" + dakika + ":" + saniye + "<br>" +
    gunNo + " " + ay + " " + yil;

  setTimeout(saatVeGunGoster, 1000);
}

window.onload = saatVeGunGoster;