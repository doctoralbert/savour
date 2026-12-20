// Gedeelde toestand van de app: ingelogde gebruiker, geladen bibliotheek en wat er nu open staat.

let currentUser = null;

let sessionStartPromise = null;

let authMode = 'login';

// De receptenbibliotheek van de ingelogde gebruiker (gevuld door loadDatabaseState).
let recipes = [];
// Kent de database concept-recepten (kolom recipes.status, supabase/2026-11-30-concept-recepten.sql)?
let conceptsAvailable = false;

let folders = [];

let favorites = [];

let sharedMaps = [];
// Bekijk als medewerker: id van het keukenteam dat de eigenaar als werkvloer bekijkt (js/features/shared-maps.js).
let werkvloerPreviewId = '';

// Recepten van teamleden uit keukenteams (alleen-lezen; niet in de eigen bibliotheek).
let sharedRecipes = [];
// Kan een teamrecept in meer categorieën staan? (supabase/2026-12-07-teamrecept-meer-categorieen.sql)
let teamCategoryListReady = false;
// Kan een eigen recept in meer categorieën staan? (supabase/2026-12-08-eigen-recept-meer-categorieen.sql)
let ownCategoryListReady = false;
// Recepten die je via een gedeelde link (/r/...) opende terwijl je was ingelogd: alleen-lezen (js/features/public-pages.js).
let linkRecipes = [];
// Kunnen mappen in keukenteams worden geordend en gearchiveerd? (supabase/2026-10-25-mappen-beheren.sql)
let sharedFoldersManageable = false;

let activeCat = '';

let categories = ['Sauzen & componenten', 'Groenten & garnituren', 'Vis & zeevruchten', 'Vlees', 'Patisserie'];
// Trefwoorden per categorie (naam → ['ijs', 'sorbet']); de chef beheert ze op de pagina Categorieën.
let categoryKeywords = {};

let account = { name: '', organization: '', email: '', password: '', photo: '', helpReader: true };

let cropTarget = null,
  cropImageSrc = '',
  cropZoom = 1,
  cropX = 0,
  cropY = 0,
  cropStartX = 0,
  cropStartY = 0,
  cropBaseX = 0,
  cropBaseY = 0,
  dragging = false;

let currentId = null;

let currentFolder = null;

let currentShared = null;

let recipeReturnView = 'recipes';

// Scrollpositie van de lijst waar het recept vandaan kwam: met Terug kom je weer op dezelfde plek.
let recipeReturnScroll = 0;

let recipeReturnShared = null;

// Wat er open stond op het scherm waar het recept vandaan kwam (tabblad Foodcost, open menu of gerecht, mep-lijst):
// Terug komt daar weer uit (viewSubState in js/features/navigation.js).
let recipeReturnSub = null;

let recipeReturnFolder = null;

let folderTargetRecipe = null;

let activeFolderCategory = '';

let importSource = '';

let importFileData = null;

let batchDrafts = [];

let activeShareUrl = '';

let activeShareTitle = '';

let activeInviteTitle = '';

// Recepten die in het verwijdervenster zijn aangevinkt.
let bulkSelectedIds = new Set();

// Gekozen beginletter per lijst (bibliotheek en favorieten); '' betekent alles.
window.savourAlphabet = { library: '', favorite: '' };
// Gekozen beginletter binnen een persoonlijke map, keukenteam en map binnen een keukenteam.
window.folderAlphabet = '';
window.sharedAlphabet = '';
window.sharedFolderAlphabet = '';
// Terug vanuit een recept: de lijst houdt dan zijn letter, zoekwoord en categorie (js/features/navigation.js, go).
let keepListFilters = false;
// Laatst aangeklikte rij in het verwijdervenster, voor selecteren met Shift.
window.bulkLastIndex = null;
