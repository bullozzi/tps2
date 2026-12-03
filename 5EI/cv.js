var TdC = {};
var DtdC = "";
var Str = document.getElementById("partenza");
var Arv = document.getElementById("arrivo");
var S = document.getElementById("stato");
var Rst = document.getElementById("risultato");

function aggiungiValuta(select, valuta) {
  var opt = document.createElement("option");
  opt.value = valuta;
  opt.textContent = valuta;
  select.appendChild(opt);
}

var rqst = new XMLHttpRequest();

rqst.open("GET", "https://proxy.cors.dev/https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml", true);

rqst.onload = function () {
  if (rqst.status == 200 && rqst.responseXML) {
    var src = rqst.responseXML.getElementsByTagName("Cube");

    TdC["EUR"] = 1;

    aggiungiValuta(Str, "EUR");
    aggiungiValuta(Arv, "EUR");

    for (var i = 0; i < src.length; i++) {
      var VAL = src[i].getAttribute("currency");
      var CNG = src[i].getAttribute("rate");

      if (VAL && CNG) {
        TdC[VAL] = Number(CNG);
        aggiungiValuta(Str, VAL);
        aggiungiValuta(Arv, VAL);
      }

      if (src[i].getAttribute("time")) {
        DtdC = src[i].getAttribute("time");
      }
    }

    S.textContent = "Cambi del " + DtdC;

  } else {
    S.textContent = "Impossibile caricare il file XML.";
  }
};

rqst.onerror = function () {
  S.textContent = "Errore di collegamento. Riprova più tardi.";
};

rqst.send();

document.getElementById("modulo").onsubmit = function (evento) {
  evento.preventDefault();

  var q = Number(document.getElementById("quantita").value);
  var da = Str.value;
  var a = Arv.value;

  if (q > 0 && da && a && TdC[da] && TdC[a]) {
    var convr = q / TdC[da] * TdC[a];

    Rst.textContent = q + " " + da + " = " + convr.toFixed(2) + " " + a;
  } else {
    Rst.textContent = "Inserisci una quantità e delle valute valide.";
  }
};
