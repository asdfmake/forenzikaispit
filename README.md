# Ispitni zadatak iz predmeta "Digitalna forenzika"

*Autor: Ivan Makevic, 2022204484*

## Opis ideje

Aplikacija predstavlja jednostavan sistem za pretragu i pregled log
fajlova.\
Cilj je da se omoguci korisniku da putem API-ja pronadje zeljene unose u
logovima (npr. greske, neuspele pokusaje ili specificne kljucne reci).\
Na ovaj nacin se simulira rad osnovnih forenzickih alata za analizu
podataka.

## Pokretanje

Aplikaciju mozete pokrenuti koristeci `node app` ili koristeci
**nodemon** sa `npm run dev`

Server se podrazumevano pokrece na portu **3002** osim ako nije u `.env` fajlu navedeno drugacije.

## API rute

Za testiranje API-ja mogu se koristiti `.http` fajlovi iz direktorijuma
`/http_files`.\
Primer pretrage logova:

    GET http://localhost:3000/logs?keyword=failed
