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
    vlada: { label: 'Vláďa', kinds: ['auto', 'dokument', 'vizitka', 'cedule', 'tabule', 'uctenka', 'spz'] },
    pavla: { label: 'Pavla', kinds: ['uctenka'] },
    prokop: { label: 'Prokop', kinds: ['uctenka'] },
  },

  // kategorie, které vlastník neposílá do znalostí, ale rovnou do složky (jen obrázky, bez .json)
  targets: {
    uctenka: 'Dokumenty/_spotřebiče a učtenky/_K zařazení',
    spz: 'Pracovní/auto_phm_parkovne',
  },
};
