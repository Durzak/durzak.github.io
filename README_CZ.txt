TUNING RACER: CIRCUIT – WEB PRO ADMOB / GOOGLE PLAY

PŘED PUBLIKACÍ:
1. V privacy.html nahraď DOPLNIT_PROVOZOVATELE, DOPLNIT_ADRESU a DOPLNIT_EMAIL skutečnými údaji správce (nikoli vymyšlenými). Kontaktní údaje budou veřejné. E-mail může být zvláštní vývojářský e-mail.
2. Ověř, že zásady odpovídají skutečnému provozu, včetně nastavení SDK, reklamních partnerů a hostingu. Po kontrole změň datum účinnosti a odstraň označení návrhu ve všech 4 jazycích a upozornění Draft. Zásady jsou pro testovací v0.5; před vydáním s platbami a produkční reklamou je aktualizuj. V aplikaci bude nutné přidat veřejný odkaz na zásady. Nejde o právní posouzení.
3. Porovnej app-ads.txt s přesným řádkem v AdMob > Aplikace > app-ads.txt > Jak nastavit. ID pub-4743477323702558 je odvozeno z tvého App ID; musí souhlasit.

GITHUB PAGES:
1. Přihlas se na github.com. Zjisti své uživatelské jméno (např. mojestudio).
2. Vytvoř PUBLIC repository přes https://github.com/new s názvem přesně UZIVATELSKEJMENO.github.io (např. mojestudio.github.io). Pokud již existuje, nepřepisuj jeho obsah; začleň web a app-ads.txt opatrně do existujícího kořene.
3. Rozbal ZIP. Nahraj soubory index.html, privacy.html, style.css, app-ads.txt a složku assets přímo do kořene repozitáře, nikoli do podsložky TRC_web. .nojekyll je volitelný pro tento jednoduchý web. Tento README nemusíš zveřejňovat.
4. Commit changes. V Settings > Pages > Build and deployment zvol Deploy from a branch, main, /(root), Save.
5. Po úspěšném deploymentu otevři https://UZIVATELSKEJMENO.github.io/ a /privacy.html a /app-ads.txt. Adresy jsou pouze vzory, dokud není web zveřejněn.
6. AdMob > Ochrana soukromí a zprávy > Evropské předpisy > zpráva > Opravit: vlož skutečnou URL https://UZIVATELSKEJMENO.github.io/privacy.html. Nastav jazyky EN/CZ/DE/PL a možnost odmítnutí souhlasu, zkontroluj náhled a publikuj.
7. Později v Google Play Console uveď web vývojáře https://UZIVATELSKEJMENO.github.io/ a odkaz na zásady /privacy.html. AdMob hledá app-ads.txt v kořeni hostitele, proto používáme uživatelský web, nikoliv projektovou podsložku.
8. V emulátoru znovu spusť hru a testuj pouze testovací reklamní jednotky. Publikace GDPR zprávy nemusí odstranit síťové chyby UMP. Pokud se reklamy stále nenačtou, zkontroluj logcat.

Zdroje: https://support.google.com/admob/answer/10113106
https://support.google.com/admob/answer/9363762
https://support.google.com/googleplay/android-developer/answer/10144311
https://docs.github.com/en/pages/quickstart
