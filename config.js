// Nastavení aplikace. Nic z toho není tajné – smí být ve veřejném repozitáři
// (ID složky bez oprávnění nic neotevře).
window.FOTO_CONFIG = {
  clientId: '827ab626-9137-4573-b6fb-9bfec92abf3d',          // Application (client) ID z Entra
  authority: 'https://login.microsoftonline.com/consumers',  // osobní účet Microsoft
  // .All = i složky sdílené se mnou (rodina nahrává do sdílené složky Inbox-rodina)
  scopes: ['Files.ReadWrite.All', 'offline_access'],
  inboxFolder: 'Znalosti/Inbox',      // cesta od kořene OneDrive vlastníka

  // vlastník OneDrive (Vladimír); kdo je přihlášený jiným účtem, je „rodina“
  ownerDriveId: 'f15c947306ea5396',
  // sdílená složka Znalosti/Inbox-rodina ve OneDrive vlastníka – sem nahrává rodina
  familyFolder: { name: 'Inbox-rodina', driveId: 'f15c947306ea5396', itemId: 'F15C947306EA5396!s99ef142d69bc4f8e9e58ffe2dff259e8' },

  // kdo fotí (Nastavení) → které typy dokumentů se nabízejí
  profiles: {
    vlada: { label: 'Vláďa', kinds: ['auto', 'dokument', 'vizitka', 'tabule', 'uctenka', 'spz'] },
    pavla: { label: 'Pavla', kinds: ['dokument', 'vizitka', 'tabule', 'uctenka'] },
    prokop: { label: 'Prokop', kinds: ['dokument', 'vizitka', 'tabule', 'uctenka'] },
  },
  // rodina: tyto typy jdou k vlastníkovi do sdílené Inbox-rodina, ostatní do vlastního OneDrive
  familySharedKinds: ['uctenka'],
  // výchozí složky rodiny ve vlastním OneDrive (lze změnit v Nastavení): <familyRoot>/<složka typu>
  familyRoot: 'Fotky z aplikace',
  kindFolders: { auto: 'Ostatní', dokument: 'Dokumenty', vizitka: 'Vizitky', cedule: 'Cedule a poznámky', tabule: 'Cedule a poznámky', uctenka: 'Účtenky', spz: 'Auto' },

  // ---- přesun na jiný server (postup viz MIGRACE.md) ----
  // nová adresa aplikace; kopie na jakékoli jiné adrese (GitHub Pages) nabídne uživatelům přechod
  // a přenese jim nastavení. Na nové adrese samotné se nic nezobrazí, config.js je proto všude stejný.
  movedTo: 'https://suplik.mopani.cz/',
  // kdo smí aplikaci používat: OneDrive drive id (zobrazí se na obrazovce „Přístup odepřen“);
  // prázdné = kdokoli. Vlastník (ownerDriveId) smí vždy. Jen kosmetické – data chrání oprávnění v OneDrive.
  allowedDriveIds: [
    'f15c947306ea5396', // Vláďa (díky neprázdnému seznamu je omezení zapnuté)
    '89ffee68a6b0165f', // Prokop
    // sem doplnit kód: Pavla
  ],

  // kategorie, které vlastník neposílá do znalostí, ale rovnou do složky (jen obrázky, bez .json)
  targets: {
    uctenka: 'Dokumenty/_spotřebiče a učtenky/_K zařazení',
    spz: 'Pracovní/auto_phm_parkovne',
  },
};
