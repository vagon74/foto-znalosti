# Přesun Šuplíku na jiný server

Šuplík je čistě statická aplikace. Nemá vlastní server ani databázi a data leží v OneDrivu. Přesun proto znamená jen:

1. nahrát soubory na nový web,
2. povolit novou adresu v Entra,
3. převést uživatele.

Zpracování v PC (naplánovaná úloha, `Znalosti/CLAUDE.md`, trezor `Wiki-pracovni`) se přesunem nemění.

## Co je už připravené (od verze 1.7.0)

| Co | Kde |
|---|---|
| Aplikace nemá napevno žádnou adresu. Návratová adresa přihlášení, manifest i service worker se odvozují z místa, odkud běží. | `app.js`, `manifest.json`, `sw.js` |
| Balíček k nahrání: složka a ZIP v `dist/` | `deploy/balicek.ps1` |
| Nastavení pro Apache hosting (WEDOS): HTTPS, `no-cache` pro nové verze, skrytí `.md` | `.htaccess` |
| Oznámení o přestěhování ve staré kopii, včetně přenosu nastavení | `config.js › movedTo` |
| Omezení na vybrané účty (obrazovka „Přístup odepřen“ s kódem účtu) | `config.js › allowedDriveIds` |

## Postup

### 1. Nový web

- Doporučuji subdoménu, např. `suplik.mopani.cz`. Aplikace pak běží v kořeni a nesdílí úložiště prohlížeče s Backoffice.
- **HTTPS je povinné.** Bez něj nefunguje přihlášení, fotoaparát ani offline fronta.
- Hosting stačí statický:
  - **WEDOS (Apache):** nahrát obsah ZIPu přes FTP do složky subdomény. `.htaccess` je součástí balíčku.
  - **Azure Static Web Apps** nebo jiný server: stačí servírovat soubory. `sw.js`, `index.html`, `app.js` a `config.js` nastavit na `Cache-Control: no-cache`.

### 2. Balíček

```powershell
powershell -ExecutionPolicy Bypass -File deploy\balicek.ps1
```

Vznikne `dist\suplik-<verze>.zip`. Jeho obsah (ne složku) nahrajte do kořene webu.

### 3. Entra – povolit novou adresu

Postup:

1. Otevřete portal.azure.com › Microsoft Entra ID › App registrations › aplikace s Client ID `827ab626-…`.
2. Jděte do Authentication › **Single-page application** › Add URI.
3. Přidejte `https://suplik.mopani.cz/`, včetně lomítka na konci.
4. Starou adresu `https://vagon74.github.io/foto-znalosti/` **zatím nemažte**.

Client ID ani `config.js` se nemění.

### 4. Test nové adresy

V Safari na iPhonu otevřete novou adresu a ověřte:

1. Přihlášení proběhne.
2. Pošle se jedna testovací fotka do znalostí.
3. Pošle se jedna účtenka. U rodinného účtu musí dorazit do `Inbox-rodina`.

### 5. Převedení uživatelů

V `config.js` je `movedTo: 'https://suplik.mopani.cz/'` (zapnuto od verze 1.7.2; na nové adrese se nic nezobrazí, soubor je proto všude stejný). Stará aplikace pak všem ukáže zelený pruh „Šuplík se přestěhoval“:

- Dokud v telefonu čekají neodeslané fotky, pruh uživatele nechá počkat. Stará kopie je dál normálně odešle.
- Potom nabídne tlačítko **Přejít na novou adresu**. To přenese nastavení: kdo fotí, složky, velikost fotky, poslední poznámky a historii.
- Přihlášení se nepřenáší. Na nové adrese se každý přihlásí znovu.

Úložiště prohlížeče patří vždy jen jedné adrese, takže každý (Vláďa, Pavla, Prokop) musí na nové adrese udělat tohle:

1. přihlásit se,
2. Sdílet › **Přidat na plochu**,
3. starou ikonu smazat,
4. v Nastavení zkontrolovat „Kdo fotí“. iPhone někdy nastavení z Safari do ikony na ploše nepřevezme.

### 6. Omezení na vybrané uživatele (volitelné)

1. Do `config.js › allowedDriveIds` dejte kódy účtů, které smí aplikaci používat. Vlastník smí vždy.
2. Kód účtu zjistíte tak, že se dotyčný přihlásí. Pokud na seznamu není, uvidí „Přístup odepřen“ i se svým kódem a ten vám pošle.

Kód je OneDrive drive id účtu. Vlastníka (`f15c947306ea5396`) do seznamu psát nemusíte.

**Důležité:** jde jen o zámek v aplikaci. Skutečnou ochranu dat dělá OneDrive. Cizí účet se může nanejvýš přihlásit a nahrávat do **svého** OneDrivu. Do `Inbox-rodina` smí jen ti, komu je složka nasdílená. Kdo chce tvrdé omezení už při přihlášení, potřebuje přihlašování přes server (jako MOPANI Backoffice) a to statický web neumí.

### 7. Úklid (po několika týdnech, až nikdo nepoužívá starou ikonu)

- V Entra odeberte starou návratovou adresu GitHub Pages.
- Na GitHubu vypněte Pages (Settings › Pages). Volitelně repo archivujte.
- Aktualizujte `README.md` a poznámku v `Znalosti/CLAUDE.md` (adresa aplikace).

## Při každé další změně aplikace

1. Zvyšte `VERSION` v `app.js` a `CACHE` v `sw.js`.
2. Spusťte `deploy\balicek.ps1`.
3. Nahrajte balíček na nový server.

Telefony si novou verzi stáhnou samy při příštím otevření.

## Rodina: napojení na sdílenou složku Inbox-rodina (od verze 1.7.4)

1. Vlastník na onedrive.live.com u složky `Znalosti/Inbox-rodina` zvolí **Sdílet**, zadá e-mail účtu Microsoft dotyčného, oprávnění **Může upravovat**, a zkopíruje odkaz.
2. Dotyčný odkaz vloží v aplikaci: Nastavení › **Odkaz na sdílení**. Aplikace ho hned vyzkouší a odešle čekající účtenky.

Odkaz zůstává jen v telefonu, do veřejného repozitáře nepatří. Dřívější hledání přes „Sdíleno se mnou“ Microsoft k 11/2026 ukončil.
