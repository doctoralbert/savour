// Brontabel voor de vertalingen: [Nederlands, Engels, Duits, Spaans].
export const strings = [
  // ---- Nederlands dat bleef staan in de andere talen (meldingen van de server, 2026-12-28) ----
  ["blik 800 g", "800 g tin", "Dose 800 g", "lata de 800 g"],
  ["bosje 20 g", "20 g bunch", "Bund 20 g", "manojo de 20 g"],
  ["doos 10 kg", "10 kg box", "Karton 10 kg", "caja de 10 kg"],
  ["doos 10 × 250 g", "box of 10 × 250 g", "Karton 10 × 250 g", "caja de 10 × 250 g"],
  ["pak 1 l", "1 l carton", "Packung 1 l", "brik de 1 l"],
  ["tray 30 stuks", "tray of 30", "Palette 30 Stück", "bandeja de 30"],
  ["zak 2,5 kg", "2.5 kg bag", "Sack 2,5 kg", "saco de 2,5 kg"],
  // ---- Nederlands dat bleef staan in de andere talen (meldingen van de server, 2026-12-28) ----
  ["Naar boven", "Back to top", "Nach oben", "Volver arriba"],
  ["Vul alle verplichte velden in.", "Fill in all required fields.", "Fülle alle Pflichtfelder aus.", "Rellena todos los campos obligatorios."],
  ["Ongeldig screenshotbestand.", "Invalid screenshot file.", "Ungültige Screenshot-Datei.", "Archivo de captura no válido."],
  ["Onbekend keukenteam.", "Unknown kitchen team.", "Unbekanntes Küchenteam.", "Equipo de cocina desconocido."],
  ["Onbekende medewerker.", "Unknown staff member.", "Unbekannte Person.", "Persona desconocida."],
  ["fles 1 l", "1 l bottle", "Flasche 1 l", "botella de 1 l"],
  ["fles 0,75 l", "0.75 l bottle", "Flasche 0,75 l", "botella de 0,75 l"],
  ["can 10 l", "10 l can", "Kanister 10 l", "garrafa de 10 l"],
  ["pot 1 kg", "1 kg jar", "Glas 1 kg", "tarro de 1 kg"],
  // ---- Nederlands dat bleef staan in de andere talen (meldingen van de server, 2026-12-28) ----
  ["Wachtwoord: zoals je het net hebt ingevuld", "Password: as you just entered it", "Passwort: wie du es gerade eingegeben hast", "Contraseña: la que acabas de introducir"],
  ["Log opnieuw in om recepten te importeren.", "Log in again to import recipes.", "Melde dich erneut an, um Rezepte zu importieren.", "Inicia sesión de nuevo para importar recetas."],
  ["Dit deel wordt nog gelezen. Savour probeert het zo opnieuw.", "This part is still being read. Savour will try again shortly.", "Dieser Teil wird noch gelesen. Savour versucht es gleich noch einmal.", "Esta parte aún se está leyendo. Savour lo volverá a intentar enseguida."],
  ["Geen receptbron ontvangen.", "No recipe source received.", "Keine Rezeptquelle erhalten.", "No se ha recibido ninguna receta."],
  ["De foto is te groot. Gebruik een kleinere foto.", "The photo is too large. Use a smaller photo.", "Das Foto ist zu groß. Verwende ein kleineres Foto.", "La foto es demasiado grande. Usa una foto más pequeña."],
  ["Het document bevat te veel tekst om in één keer te verwerken.", "The document contains too much text to process in one go.", "Das Dokument enthält zu viel Text, um es auf einmal zu verarbeiten.", "El documento tiene demasiado texto para procesarlo de una vez."],
  ["Geen foto ontvangen.", "No photo received.", "Kein Foto erhalten.", "No se ha recibido ninguna foto."],
  ["De AI gaf geen geldig receptresultaat terug.", "The AI did not return a valid recipe.", "Die KI hat kein gültiges Rezept zurückgegeben.", "La IA no ha devuelto una receta válida."],
  ["De ingevoerde tekst is te lang.", "The text you entered is too long.", "Der eingegebene Text ist zu lang.", "El texto introducido es demasiado largo."],
  ["De screenshot is te groot. Maximum 3 MB.", "The screenshot is too large. Maximum 3 MB.", "Der Screenshot ist zu groß. Maximal 3 MB.", "La captura es demasiado grande. Máximo 3 MB."],
  ["De mailservice is nog niet geconfigureerd.", "The mail service has not been set up yet.", "Der Maildienst ist noch nicht eingerichtet.", "El servicio de correo aún no está configurado."],
  ["Het bericht kon niet worden verwerkt.", "The message could not be processed.", "Die Nachricht konnte nicht verarbeitet werden.", "No se pudo procesar el mensaje."],
  ["Alleen links die beginnen met http of https.", "Only links that start with http or https.", "Nur Links, die mit http oder https beginnen.", "Solo enlaces que empiecen por http o https."],
  ["Deze link stuurt te vaak door.", "This link redirects too many times.", "Dieser Link leitet zu oft weiter.", "Este enlace redirige demasiadas veces."],
  ["Betalen is nog niet ingesteld.", "Payment has not been set up yet.", "Die Zahlung ist noch nicht eingerichtet.", "El pago aún no está configurado."],
  ["Log in om Savour Pro te nemen.", "Log in to get Savour Pro.", "Melde dich an, um Savour Pro zu buchen.", "Inicia sesión para contratar Savour Pro."],
  ["Je hebt al Savour Zakelijk.", "You already have Savour Business.", "Du hast bereits Savour Business.", "Ya tienes Savour Empresa."],
  ["Kies eerst een gedeelde map.", "Choose a kitchen team first.", "Wähle zuerst ein Küchenteam.", "Elige primero un equipo de cocina."],
  ["Log opnieuw in.", "Log in again.", "Melde dich erneut an.", "Inicia sesión de nuevo."],
  ["Mail is nog niet ingesteld.", "Mail has not been set up yet.", "E-Mail ist noch nicht eingerichtet.", "El correo aún no está configurado."],
  ["Je hebt geen actief team.", "You do not have an active team.", "Du hast kein aktives Team.", "No tienes ningún equipo activo."],
  ["Dit e-mailadres staat niet in je team.", "This email address is not in your team.", "Diese E-Mail-Adresse ist nicht in deinem Team.", "Esta dirección de correo no está en tu equipo."],
  ["Uitnodiging kon niet worden verstuurd.", "The invitation could not be sent.", "Die Einladung konnte nicht gesendet werden.", "No se pudo enviar la invitación."],
  ["Alleen de eigenaar van dit keukenteam kan leden beheren.", "Only the owner of this kitchen team can manage members.", "Nur der Eigentümer dieses Küchenteams kann Mitglieder verwalten.", "Solo el propietario de este equipo de cocina puede gestionar a los miembros."],
  ["Een keukenteam werkt met Savour Pro.", "A kitchen team works with Savour Pro.", "Ein Küchenteam funktioniert mit Savour Pro.", "Un equipo de cocina funciona con Savour Pro."],
  ["Kies een wachtwoord voor deze medewerker.", "Choose a password for this staff member.", "Wähle ein Passwort für diese Person.", "Elige una contraseña para esta persona."],
  ["Dit keukenteam heeft het maximale aantal leden.", "This kitchen team has reached the maximum number of members.", "Dieses Küchenteam hat die maximale Mitgliederzahl erreicht.", "Este equipo de cocina ha alcanzado el máximo de miembros."],
  ["Deze inlognaam bestaat al. Kies een andere.", "This username already exists. Choose another one.", "Dieser Benutzername existiert bereits. Wähle einen anderen.", "Este nombre de usuario ya existe. Elige otro."],
  ["Account niet aangemaakt.", "Account not created.", "Konto nicht erstellt.", "Cuenta no creada."],
  ["Deze persoon zit al in dit keukenteam.", "This person is already in this kitchen team.", "Diese Person ist bereits in diesem Küchenteam.", "Esta persona ya está en este equipo de cocina."],
  ["Werkvloer is nog niet ingesteld.", "Shop floor accounts have not been set up yet.", "Mitarbeiterkonten sind noch nicht eingerichtet.", "Las cuentas de personal aún no están configuradas."],
  ["Het account kon niet worden aangemaakt.", "The account could not be created.", "Das Konto konnte nicht erstellt werden.", "No se pudo crear la cuenta."],
  ["Er is niets veranderd.", "Nothing has changed.", "Es wurde nichts geändert.", "No ha cambiado nada."],
  ["Deze medewerker had al een eigen Savour-account. Naam en wachtwoord wijzigt die zelf (Instellingen of Wachtwoord vergeten).", "This staff member already had their own Savour account. They change their name and password themselves (Settings or Forgot password).", "Diese Person hatte bereits ein eigenes Savour-Konto. Name und Passwort ändert sie selbst (Einstellungen oder Passwort vergessen).", "Esta persona ya tenía su propia cuenta de Savour. Cambia ella misma su nombre y contraseña (Ajustes o Contraseña olvidada)."],
  ["Er is al een Savour-account met dit e-mailadres.", "There is already a Savour account with this email address.", "Es gibt bereits ein Savour-Konto mit dieser E-Mail-Adresse.", "Ya existe una cuenta de Savour con esta dirección de correo."],
  ["De inlog kon niet worden aangepast.", "The login could not be changed.", "Der Login konnte nicht geändert werden.", "No se pudo cambiar el acceso."],
  ["Log eerst in", "Log in first", "Melde dich zuerst an", "Inicia sesión primero"],
  ["Recept niet gevonden of geen eigenaar", "Recipe not found, or you are not the owner", "Rezept nicht gefunden oder du bist nicht der Eigentümer", "Receta no encontrada o no eres el propietario"],
  ["Product hoort niet bij dit account", "This product does not belong to this account", "Dieses Produkt gehört nicht zu diesem Konto", "Este producto no pertenece a esta cuenta"],
  ["Leverancier hoort niet bij dit account", "This supplier does not belong to this account", "Dieser Lieferant gehört nicht zu diesem Konto", "Este proveedor no pertenece a esta cuenta"],
  ["Menu hoort niet bij dit account", "This menu does not belong to this account", "Dieses Menü gehört nicht zu diesem Konto", "Este menú no pertenece a esta cuenta"],
  ["Gerecht hoort niet bij dit account", "This dish does not belong to this account", "Dieses Gericht gehört nicht zu diesem Konto", "Este plato no pertenece a esta cuenta"],
  // ---- Nederlands dat bleef staan in de andere talen (melding van een gebruiker, 2026-12-28) ----
  ["Zout en peper zonder hoeveelheid (€)", "Salt and pepper without a quantity (€)", "Salz und Pfeffer ohne Mengenangabe (€)", "Sal y pimienta sin cantidad (€)"],
  ["De importmodule kon niet worden geladen.", "The import module could not be loaded.", "Das Importmodul konnte nicht geladen werden.", "No se pudo cargar el módulo de importación."],
  ["Ander bestand", "Other file", "Andere Datei", "Otro archivo"],
  ["Import mislukt", "Import failed", "Import fehlgeschlagen", "La importación ha fallado"],
  ["Bestanden worden bewaard…", "Storing files…", "Dateien werden gespeichert…", "Guardando archivos…"],
  ["Goedkeuren mislukt", "Approval failed", "Freigabe fehlgeschlagen", "No se pudo aprobar"],
  ["Dit logo kan niet worden gelezen. Gebruik PNG of JPG.", "This logo cannot be read. Use PNG or JPG.", "Dieses Logo kann nicht gelesen werden. Verwende PNG oder JPG.", "No se puede leer este logotipo. Usa PNG o JPG."],
  ["Bij welk keukenteam hoort je team?", "Which kitchen team does your team belong to?", "Zu welchem Küchenteam gehört dein Team?", "¿A qué equipo de cocina pertenece tu equipo?"],
  ["Iedereen in dat keukenteam kan Savour Pro krijgen.", "Everyone in that kitchen team can get Savour Pro.", "Alle in diesem Küchenteam können Savour Pro bekommen.", "Todas las personas de ese equipo de cocina pueden tener Savour Pro."],
  ["Naam van je keukenteam", "Name of your kitchen team", "Name deines Küchenteams", "Nombre de tu equipo de cocina"],
  ["Bijvoorbeeld de naam van je restaurant. Je team ziet deze naam.", "For example the name of your restaurant. Your team sees this name.", "Zum Beispiel der Name deines Restaurants. Dein Team sieht diesen Namen.", "Por ejemplo, el nombre de tu restaurante. Tu equipo verá este nombre."],
  ["naar de bereiding", "to the method", "in die Zubereitung", "a la elaboración"],
  ["Diegene blijft in het team, maar heeft geen Pro meer via jouw abonnement.", "They stay in the team, but no longer have Pro through your subscription.", "Die Person bleibt im Team, hat aber kein Pro mehr über dein Abo.", "Esa persona sigue en el equipo, pero ya no tiene Pro con tu suscripción."],
  ["Dit recept hoort bij het keukenteam en wordt voor het hele team verwijderd. Wil je het zelf bewaren? Voeg het dan eerst toe aan je eigen recepten.", "This recipe belongs to the kitchen team and will be deleted for the whole team. Want to keep it? Add it to your own recipes first.", "Dieses Rezept gehört zum Küchenteam und wird für das ganze Team gelöscht. Möchtest du es behalten? Füge es zuerst deinen eigenen Rezepten hinzu.", "Esta receta pertenece al equipo de cocina y se eliminará para todo el equipo. ¿Quieres conservarla? Añádela primero a tus propias recetas."],
  ["Recept kon niet worden verwijderd", "The recipe could not be deleted", "Das Rezept konnte nicht gelöscht werden", "No se pudo eliminar la receta"],
  ["Controle van het persoonlijke recept is mislukt", "Checking the personal recipe failed", "Die Prüfung des persönlichen Rezepts ist fehlgeschlagen", "No se pudo comprobar la receta personal"],
  ["WAARSCHUWING: het persoonlijke recept kon niet worden gevonden", "WARNING: the personal recipe could not be found", "WARNUNG: Das persönliche Rezept wurde nicht gefunden", "ATENCIÓN: no se encontró la receta personal"],
  ["Recept uit keukenteam verwijderd; persoonlijke recept behouden", "Recipe removed from the kitchen team; your personal recipe is kept", "Rezept aus dem Küchenteam entfernt; dein persönliches Rezept bleibt erhalten", "Receta quitada del equipo de cocina; tu receta personal se conserva"],
  ["De recepten die in het keukenteam staan, blijven van het keukenteam.", "The recipes in the kitchen team stay with the kitchen team.", "Die Rezepte im Küchenteam bleiben beim Küchenteam.", "Las recetas del equipo de cocina siguen siendo del equipo."],
  ["Sessie verlopen. Log opnieuw in.", "Your session has expired. Log in again.", "Deine Sitzung ist abgelaufen. Melde dich erneut an.", "Tu sesión ha caducado. Inicia sesión de nuevo."],
  ["Je ziet je recepten zoals ze op dit toestel stonden. Wijzigen kan weer zodra je verbinding hebt.", "You are seeing your recipes as they were stored on this device. You can edit again once you are connected.", "Du siehst deine Rezepte so, wie sie auf diesem Gerät gespeichert waren. Bearbeiten geht wieder, sobald du Verbindung hast.", "Ves tus recetas tal como estaban en este dispositivo. Podrás editarlas de nuevo cuando tengas conexión."],
  ['met {pct} btw (Savour haalt die eraf)', 'incl. {pct} VAT (Savour takes it off)', 'mit {pct} MwSt. (Savour zieht sie ab)', 'con {pct} de IVA (Savour lo descuenta)'],
  // ---- Menu's: archief, allergenen printen, gedeelde prijzen (2026-12-20) ----
  ["In het archief", "Archived", "Im Archiv", "Archivado"],
  ["nog leeg", "still empty", "noch leer", "aún vacía"],
  ["Mijn lijst", "My list", "Meine Liste", "Mi lista"],
  ["Printen voor de bediening", "Print for front of house", "Für den Service drucken", "Imprimir para la sala"],
  ["Bij een paar gerechten weet Savour nog niet alles wat erin zit. Die krijgen een vraagteken op de print. Vul ze eerst aan, of print toch.", "For a few dishes Savour does not yet know everything that is in them. They get a question mark on the print. Complete them first, or print anyway.", "Bei ein paar Gerichten weiß Savour noch nicht alles, was drin ist. Sie bekommen ein Fragezeichen auf dem Ausdruck. Ergänze sie zuerst oder drucke trotzdem.", "En algunos platos Savour aún no sabe todo lo que llevan. Salen con un signo de interrogación en la impresión. Complétalos primero o imprime de todos modos."],
  ["Toch printen", "Print anyway", "Trotzdem drucken", "Imprimir de todos modos"],
  ["Allergenenoverzicht", "Allergen overview", "Allergenübersicht", "Resumen de alérgenos"],
  ["Bijgewerkt op", "Updated on", "Aktualisiert am", "Actualizado el"],
  ["Gemaakt met Savour op basis van de ingrediënten van elk gerecht. Controleer bij twijfel het recept en de verpakking.", "Made with Savour from the ingredients of each dish. If in doubt, check the recipe and the packaging.", "Erstellt mit Savour aus den Zutaten jedes Gerichts. Prüfe im Zweifel das Rezept und die Verpackung.", "Hecho con Savour a partir de los ingredientes de cada plato. En caso de duda, revisa la receta y el envase."],
  ["? = nog niet zeker, vraag het na in de keuken.", "? = not certain yet, ask the kitchen.", "? = noch nicht sicher, frag in der Küche nach.", "? = aún no es seguro, pregunta en cocina."],
  ["Kies wat dit is", "Choose what this is", "Wähle, was das ist", "Elige qué es"],
  ["Schrijf je componenten zoals op de mep-lijst, bijvoorbeeld “knol gestoofd”. Klik op een onbekende naam en kies wat het is (Knolselderij): Savour onthoudt het voor al je recepten en gerechten.", "Write your components as on the prep list, for example “braised celeriac”. Click an unknown name and choose what it is (Celeriac): Savour remembers it for all your recipes and dishes.", "Schreib deine Komponenten wie auf der Mise-en-place-Liste, zum Beispiel „Knolle geschmort“. Klicke auf einen unbekannten Namen und wähle, was es ist (Knollensellerie): Savour merkt es sich für alle deine Rezepte und Gerichte.", "Escribe tus componentes como en la lista de mise en place, por ejemplo “apionabo guisado”. Haz clic en un nombre desconocido y elige qué es (Apionabo): Savour lo recuerda para todas tus recetas y platos."],
  ["Savour kijkt elke gedeelde prijs eerst na en gebruikt hem alleen samen met die van minstens 4 andere keukens, als mediaan. Je naam, leveranciers en losse prijzen worden nooit getoond. Zet je dit uit, dan telt je volgende berekening niet meer mee.", "Savour checks every shared price first and only uses it together with those of at least 4 other kitchens, as a median. Your name, suppliers and individual prices are never shown. Turn this off and your next calculation no longer counts.", "Savour prüft jeden geteilten Preis zuerst und nutzt ihn nur zusammen mit denen von mindestens 4 anderen Küchen, als Median. Dein Name, deine Lieferanten und einzelne Preise werden nie gezeigt. Schaltest du das aus, zählt deine nächste Berechnung nicht mehr mit.", "Savour revisa primero cada precio compartido y solo lo usa junto con los de al menos otras 4 cocinas, como mediana. Tu nombre, tus proveedores y los precios sueltos nunca se muestran. Si lo desactivas, tu próximo cálculo ya no cuenta."],
  // ---- Het welkom: meteen beginnen, voorbeeldrecept en de stap na het eerste recept (2026-12-23) ----
  [', zet je eerste recept erin.', ', add your first recipe.', ', füge dein erstes Rezept hinzu.', ', añade tu primera receta.'],
  ['Zet je eerste recept erin.', 'Add your first recipe.', 'Füge dein erstes Rezept hinzu.', 'Añade tu primera receta.'],
  ['De Savour-lezer zet ingrediënten en bereiding op de goede plek. Jij kijkt het na voordat het wordt opgeslagen.', 'The Savour reader puts ingredients and method in the right place. You check it before it is saved.', 'Der Savour-Leser setzt Zutaten und Zubereitung an die richtige Stelle. Du prüfst alles, bevor es gespeichert wird.', 'El lector de Savour pone los ingredientes y la elaboración en su sitio. Tú lo revisas antes de guardarlo.'],
  ['Word, PDF of Excel, ook een hele stapel tegelijk.', 'Word, PDF or Excel, even a whole stack at once.', 'Word, PDF oder Excel, auch ein ganzer Stapel auf einmal.', 'Word, PDF o Excel, incluso un montón a la vez.'],
  ['Van een kladje of een bladzijde uit je schrift.', 'Of a note or a page from your notebook.', 'Von einem Zettel oder einer Seite aus deinem Heft.', 'De una nota o una página de tu cuaderno.'],
  ['Uit een mail, een app of een oud document.', 'From an email, an app or an old document.', 'Aus einer E-Mail, einer App oder einem alten Dokument.', 'De un correo, una app o un documento antiguo.'],
  ['Heb je veel recepten op je computer? Log daar in op savour.page en zet ze er in één keer in.', 'Lots of recipes on your computer? Log in there at savour.page and add them all at once.', 'Viele Rezepte auf deinem Computer? Melde dich dort auf savour.page an und füge sie alle auf einmal hinzu.', '¿Tienes muchas recetas en el ordenador? Inicia sesión allí en savour.page y añádelas de una vez.'],
  ['Probeer met een voorbeeldrecept', 'Try it with an example recipe', 'Mit einem Beispielrezept ausprobieren', 'Probar con una receta de ejemplo'],
  ['Van kladje naar recept.', 'From note to recipe.', 'Vom Zettel zum Rezept.', 'De la nota a la receta.'],
  ['Dit schreef de kok op, en dit maakte de Savour-lezer ervan. Zo gaat het ook met jouw recepten.', 'This is what the chef wrote down, and what the Savour reader made of it. It works the same with your recipes.', 'Das hat der Koch notiert, und das hat der Savour-Leser daraus gemacht. So geht es auch mit deinen Rezepten.', 'Esto es lo que apuntó el cocinero y lo que hizo con ello el lector de Savour. Con tus recetas funciona igual.'],
  ['Het kladje', 'The note', 'Der Zettel', 'La nota'],
  ['In Savour', 'In Savour', 'In Savour', 'En Savour'],
  ['Nu mijn eigen recept', 'Now my own recipe', 'Jetzt mein eigenes Rezept', 'Ahora mi propia receta'],
  ['Dit voorbeeld in mijn receptenboek zetten', 'Add this example to my recipe book', 'Dieses Beispiel in mein Rezeptbuch übernehmen', 'Añadir este ejemplo a mi recetario'],
  ['Je eerste recept staat erin.', 'Your first recipe is in.', 'Dein erstes Rezept ist drin.', 'Tu primera receta ya está dentro.'],
  ['Je eerste recepten staan erin.', 'Your first recipes are in.', 'Deine ersten Rezepte sind drin.', 'Tus primeras recetas ya están dentro.'],
  ['Bekijk hoe het in de keuken werkt: grote letters, en het scherm blijft aan.', 'See how it works in the kitchen: large text, and the screen stays on.', 'Sieh dir an, wie es in der Küche funktioniert: große Schrift, und der Bildschirm bleibt an.', 'Mira cómo funciona en la cocina: letra grande y la pantalla no se apaga.'],
  ['Log op je telefoon in met hetzelfde account, dan heb je het in de keuken bij je.', 'Log in on your phone with the same account to have it with you in the kitchen.', 'Melde dich auf deinem Handy mit demselben Konto an, dann hast du es in der Küche dabei.', 'Inicia sesión en el móvil con la misma cuenta y lo tendrás contigo en la cocina.'],
  ['Openen in de kookmodus', 'Open in cooking mode', 'Im Kochmodus öffnen', 'Abrir en modo cocina'],
  ['Grote letters en alleen wat je nodig hebt tijdens het koken.', 'Large text and only what you need while cooking.', 'Große Schrift und nur das, was du beim Kochen brauchst.', 'Letra grande y solo lo que necesitas al cocinar.'],
  ['Meer recepten toevoegen', 'Add more recipes', 'Weitere Rezepte hinzufügen', 'Añadir más recetas'],
  ['Kies je andere bestanden, maak een foto of plak tekst.', 'Choose your other files, take a photo or paste text.', 'Wähle weitere Dateien, mach ein Foto oder füge Text ein.', 'Elige más archivos, haz una foto o pega texto.'],
  // ---- Import die klaarstaat, bovenaan de bibliotheek (2026-12-23) ----
  ['Je recept staat klaar', 'Your recipe is ready', 'Dein Rezept ist bereit', 'Tu receta está lista'],
  ['Savour heeft het bewaard als concept. Kijk het na en keur het goed.', 'Savour kept it as a draft. Check it and approve it.', 'Savour hat es als Entwurf gespeichert. Prüfe es und gib es frei.', 'Savour la ha guardado como borrador. Revísala y apruébala.'],
  ['Savour heeft ze bewaard als concept. Kijk ze na en keur ze goed.', 'Savour kept them as drafts. Check them and approve them.', 'Savour hat sie als Entwurf gespeichert. Prüfe sie und gib sie frei.', 'Savour las ha guardado como borrador. Revísalas y apruébalas.'],
  ['Nu nakijken', 'Check now', 'Jetzt prüfen', 'Revisar ahora'],
  // ---- Calculator opslaan als gerecht, Menu's bij Kostprijs (2026-12-22) ----
  ['Calculator', 'Calculator', 'Rechner', 'Calculadora'],
  ['Reken snel een gerecht door: vul de ingrediënten met hun inkoopprijs in. Klopt het, sla het dan op als gerecht. De prijzen blijven bij dat gerecht; je prijslijst verandert niet.', 'Quickly cost a dish: enter the ingredients with their purchase price. When it is right, save it as a dish. The prices stay with that dish; your price list does not change.', 'Rechne schnell ein Gericht durch: Trag die Zutaten mit ihrem Einkaufspreis ein. Stimmt es, speichere es als Gericht. Die Preise bleiben bei diesem Gericht; deine Preisliste ändert sich nicht.', 'Calcula rápido un plato: introduce los ingredientes con su precio de compra. Si está bien, guárdalo como plato. Los precios se quedan en ese plato; tu lista de precios no cambia.'],
  ['Opslaan als gerecht', 'Save as dish', 'Als Gericht speichern', 'Guardar como plato'],
  ['Opgeslagen als gerecht', 'Saved as dish', 'Als Gericht gespeichert', 'Guardado como plato'],
  ['De bereiding hoort bij een recept en gaat niet mee; die blijft hier in de calculator staan.', 'The method belongs to a recipe and is not saved with the dish; it stays here in the calculator.', 'Die Zubereitung gehört zu einem Rezept und wird nicht mitgespeichert; sie bleibt hier im Rechner stehen.', 'La preparación pertenece a una receta y no se guarda con el plato; se queda aquí en la calculadora.'],
  ['Vul eerst het aantal porties in.', 'Enter the number of portions first.', 'Trag zuerst die Anzahl Portionen ein.', 'Introduce primero el número de raciones.'],
  ['Geef elk ingrediënt een duidelijke naam.', 'Give every ingredient a clear name.', 'Gib jeder Zutat einen klaren Namen.', 'Pon un nombre claro a cada ingrediente.'],
  ['De eenheid past niet bij de prijs.', 'The unit does not match the price.', 'Die Einheit passt nicht zum Preis.', 'La unidad no corresponde al precio.'],
  ['Kijk de prijs of de verpakking na.', 'Check the price or the pack size.', 'Prüfe den Preis oder die Verpackung.', 'Revisa el precio o el envase.'],
  ['Dit ingrediënt staat er twee keer in met een andere prijs of eenheid. Geef ze een eigen naam.', 'This ingredient is in there twice with a different price or unit. Give each its own name.', 'Diese Zutat steht zweimal mit anderem Preis oder anderer Einheit drin. Gib jeder einen eigenen Namen.', 'Este ingrediente aparece dos veces con otro precio o unidad. Pon un nombre distinto a cada uno.'],
  ['Vul eerst je ingrediënten in.', 'Enter your ingredients first.', 'Trag zuerst deine Zutaten ein.', 'Introduce primero tus ingredientes.'],
  ['Een gerecht kan hoogstens 60 onderdelen hebben.', 'A dish can have at most 60 parts.', 'Ein Gericht kann höchstens 60 Bestandteile haben.', 'Un plato puede tener como máximo 60 componentes.'],
  ['Savour kan deze berekening niet precies zo bewaren. Kijk de namen en eenheden na.', 'Savour cannot save this calculation exactly as it is. Check the names and units.', 'Savour kann diese Berechnung nicht genau so speichern. Prüfe die Namen und Einheiten.', 'Savour no puede guardar este cálculo tal cual. Revisa los nombres y las unidades.'],
  ['Er is al een gerecht met deze naam. Toch als nieuw gerecht opslaan?', 'There is already a dish with this name. Save as a new dish anyway?', 'Es gibt schon ein Gericht mit diesem Namen. Trotzdem als neues Gericht speichern?', 'Ya hay un plato con este nombre. ¿Guardarlo igualmente como plato nuevo?'],
  ['Dezelfde menu’s als onder Functies → Menu’s. Wat je op de ene plek verandert, staat ook op de andere.', 'The same menus as under Features → Menus. What you change in one place also shows in the other.', 'Dieselben Menüs wie unter Funktionen → Menüs. Was du an einer Stelle änderst, steht auch an der anderen.', 'Los mismos menús que en Funciones → Menús. Lo que cambias en un sitio aparece también en el otro.'],
  ['Dezelfde menu’s als onder Functies → Menu’s, met wat ze kosten. Wat je op de ene plek verandert, staat ook op de andere.', 'The same menus as under Features → Menus, with what they cost. What you change in one place also shows in the other.', 'Dieselben Menüs wie unter Funktionen → Menüs, mit ihren Kosten. Was du an einer Stelle änderst, steht auch an der anderen.', 'Los mismos menús que en Funciones → Menús, con lo que cuestan. Lo que cambias en un sitio aparece también en el otro.'],
  ['Inkoopprijs zonder btw voor', 'Purchase price excluding VAT for', 'Einkaufspreis ohne MwSt. für', 'Precio de compra sin IVA para'],
  ['Geldt voor', 'Applies to', 'Gilt für', 'Se aplica a'],
  ['alleen dit gerecht', 'this dish only', 'nur dieses Gericht', 'solo este plato'],
  ['Prijs aanpassen', 'Change price', 'Preis anpassen', 'Cambiar precio'],
  ['Mijn prijslijst gebruiken', 'Use my price list', 'Meine Preisliste verwenden', 'Usar mi lista de precios'],
  ['Bij Recepten zie je de kostprijs van elk recept. Bij Gerechten zet je recepten en ingrediënten bij elkaar zoals ze op het bord komen, per menu gebundeld.', 'Recipes shows the cost of every recipe. In Dishes you combine recipes and ingredients as they go on the plate, grouped per menu.', 'Unter Rezepte siehst du den Wareneinsatz jedes Rezepts. Unter Gerichte stellst du Rezepte und Zutaten so zusammen, wie sie auf den Teller kommen, nach Menü gebündelt.', 'En Recetas ves el coste de cada receta. En Platos juntas recetas e ingredientes tal como van al plato, agrupados por menú.'],
  ['Reken snel een gerecht door dat nog niet in Savour staat. Met “Opslaan als gerecht” komt het bij Gerechten. De ingetikte prijzen gelden dan alleen voor dat gerecht; je prijslijst verandert niet.', 'Quickly cost a dish that is not in Savour yet. With “Save as dish” it goes to Dishes. The prices you typed then apply to that dish only; your price list does not change.', 'Rechne schnell ein Gericht durch, das noch nicht in Savour steht. Mit „Als Gericht speichern“ kommt es zu Gerichte. Die eingetippten Preise gelten dann nur für dieses Gericht; deine Preisliste ändert sich nicht.', 'Calcula rápido un plato que aún no está en Savour. Con «Guardar como plato» pasa a Platos. Los precios introducidos valen solo para ese plato; tu lista de precios no cambia.'],
  ['Elk tabblad heeft één taak. Met de Calculator reken je snel een gerecht door en sla je het op. Je inkoopprijzen en leveranciers staan onder Prijzen.', 'Each tab has one job. With the Calculator you quickly cost a dish and save it. Your purchase prices and suppliers are under Prices.', 'Jeder Reiter hat eine Aufgabe. Mit dem Rechner rechnest du schnell ein Gericht durch und speicherst es. Deine Einkaufspreise und Lieferanten stehen unter Preise.', 'Cada pestaña tiene una tarea. Con la Calculadora calculas rápido un plato y lo guardas. Tus precios de compra y proveedores están en Precios.'],
  // ---- Savour-lezer voorop, Meer en Kostprijs (2026-12-22) ----
  ['Teams', 'Teams', 'Teams', 'Equipos'],
  ['Functies', 'Features', 'Funktionen', 'Funciones'],
  ['Hier staan ook je mappen: orden recepten per partie, menu of seizoen. Een recept kan in meer mappen staan.', 'Your folders are here too: organise recipes by section, menu or season. A recipe can be in several folders.', 'Hier findest du auch deine Ordner: Ordne Rezepte nach Posten, Menü oder Saison. Ein Rezept kann in mehreren Ordnern liegen.', 'Aquí también están tus carpetas: ordena las recetas por partida, menú o temporada. Una receta puede estar en varias carpetas.'],
  ['Onder deze knop staan je mep-lijsten, menu’s, de kostprijs van je gerechten en de allergenen.', 'Under this button you find your prep lists, menus, the food cost of your dishes and the allergens.', 'Unter diesem Knopf findest du deine MEP-Listen, Menüs, den Wareneinsatz deiner Gerichte und die Allergene.', 'En este botón están tus listas MEP, los menús, el escandallo de tus platos y los alérgenos.'],
  ['Wat een gerecht kost en wat je eraan overhoudt.', 'What a dish costs and what you keep.', 'Was ein Gericht kostet und was dir bleibt.', 'Lo que cuesta un plato y lo que te queda.'],
  ['De Savour-lezer', 'The Savour reader', 'Der Savour-Leser', 'El lector de Savour'],
  ['Kies bestanden, plak tekst of maak een foto (Pro). Een webpagina, een hele map of een andere recepten-app kan ook. Liever zelf typen? Die knop staat eronder.', 'Choose files, paste text or take a photo (Pro). A web page, a whole folder or another recipe app works too. Prefer to type it yourself? That button is below.', 'Wähle Dateien, füge Text ein oder mach ein Foto (Pro). Eine Webseite, ein ganzer Ordner oder eine andere Rezept-App geht auch. Lieber selbst tippen? Der Knopf dafür steht darunter.', 'Elige archivos, pega texto o haz una foto (Pro). También sirve una página web, una carpeta entera u otra app de recetas. ¿Prefieres escribirla tú? Ese botón está debajo.'],
  ['Geef Savour je recepten uit Word, PDF, Excel of een foto, ook honderden tegelijk. De lezer zet ingrediënten en bereiding op de goede plek. Je kijkt alles na voordat het wordt opgeslagen.', 'Give Savour your recipes from Word, PDF, Excel or a photo, even hundreds at once. The reader puts ingredients and method in the right place. You check everything before it is saved.', 'Gib Savour deine Rezepte aus Word, PDF, Excel oder einem Foto, auch Hunderte auf einmal. Der Leser setzt Zutaten und Zubereitung an die richtige Stelle. Du prüfst alles, bevor es gespeichert wird.', 'Dale a Savour tus recetas de Word, PDF, Excel o una foto, incluso cientos a la vez. El lector pone los ingredientes y la preparación en su sitio. Tú lo revisas todo antes de guardarlo.'],
  ['Kies bestanden, plak tekst of maak een foto (Pro). Eronder staat welke bestanden Savour leest, en uit welke recepten-apps je kunt overstappen. Zelf typen kan ook.', 'Choose files, paste text or take a photo (Pro). Below you see which files Savour reads and which recipe apps you can switch from. You can also type a recipe yourself.', 'Wähle Dateien, füge Text ein oder mach ein Foto (Pro). Darunter steht, welche Dateien Savour liest und aus welchen Rezept-Apps du wechseln kannst. Selbst tippen geht auch.', 'Elige archivos, pega texto o haz una foto (Pro). Debajo ves qué archivos lee Savour y desde qué apps de recetas puedes pasarte. También puedes escribirla tú.'],
  ['Kies je bestanden, ook honderden recepten tegelijk en alles door elkaar. De lezer zet ingrediënten en bereiding op de goede plek. Je kijkt alles na voordat het wordt opgeslagen.', 'Choose your files, even hundreds of recipes at once and all types mixed. The reader puts ingredients and method in the right place. You check everything before it is saved.', 'Wähle deine Dateien, auch Hunderte Rezepte auf einmal und alles gemischt. Der Leser setzt Zutaten und Zubereitung an die richtige Stelle. Du prüfst alles, bevor es gespeichert wird.', 'Elige tus archivos, incluso cientos de recetas a la vez y de todo tipo. El lector pone los ingredientes y la preparación en su sitio. Tú lo revisas todo antes de guardarlo.'],
  ['Of kies wat je hebt', 'Or choose what you have', 'Oder wähle, was du hast', 'O elige lo que tienes'],
  ['Webpagina', 'Web page', 'Webseite', 'Página web'],
  ['Plak de link van een recept', 'Paste the link to a recipe', 'Link zu einem Rezept einfügen', 'Pega el enlace de una receta'],
  ['Uit een mail, notitie of ChatGPT', 'From an email, note or ChatGPT', 'Aus einer Mail, Notiz oder ChatGPT', 'De un correo, una nota o ChatGPT'],
  ['Andere recepten-app', 'Other recipe app', 'Andere Rezept-App', 'Otra app de recetas'],
  ['Paprika, Mela, Mealie en meer', 'Paprika, Mela, Mealie and more', 'Paprika, Mela, Mealie und mehr', 'Paprika, Mela, Mealie y más'],
  ['Maak in je oude app een export. Druk hier op de naam van die app en kies het bestand: je recepten komen dan in Savour.', 'Make an export in your old app. Tap the name of that app here and choose the file: your recipes then come into Savour.', 'Erstelle in deiner alten App einen Export. Tippe hier auf den Namen der App und wähle die Datei: Deine Rezepte kommen dann in Savour.', 'Haz una exportación en tu app anterior. Pulsa aquí el nombre de esa app y elige el archivo: tus recetas pasan a Savour.'],
  ['Staat je app er niet bij? Probeer het exportbestand gewoon: .zip, .json, .csv, .html en .xml kan Savour vaak ook lezen.', 'Is your app not listed? Just try the export file: Savour can often read .zip, .json, .csv, .html and .xml too.', 'Ist deine App nicht dabei? Probier die Exportdatei einfach aus: Savour kann .zip, .json, .csv, .html und .xml oft auch lesen.', '¿No está tu app? Prueba con el archivo de exportación: Savour a menudo también lee .zip, .json, .csv, .html y .xml.'],
  ['Andere app: exportbestand kiezen', 'Other app: choose export file', 'Andere App: Exportdatei wählen', 'Otra app: elegir archivo de exportación'],
  ['Bron: Bestanden', 'Source: files', 'Quelle: Dateien', 'Origen: archivos'],
  ['Hele map kiezen', 'Choose a whole folder', 'Ganzen Ordner wählen', 'Elegir una carpeta entera'],
  ['Bestanden kiezen', 'Choose files', 'Dateien wählen', 'Elegir archivos'],
  ['Tekst plakken', 'Paste text', 'Text einfügen', 'Pegar texto'],
  ['Webpagina, hele map of andere recepten-app', 'Web page, whole folder or another recipe app', 'Webseite, ganzer Ordner oder andere Rezept-App', 'Página web, carpeta entera u otra app de recetas'],
  ['Zelf een recept typen', 'Type a recipe yourself', 'Ein Rezept selbst tippen', 'Escribir una receta'],
  ['Begin met een leeg recept.', 'Start with an empty recipe.', 'Beginne mit einem leeren Rezept.', 'Empieza con una receta vacía.'],
  ['Kostprijs en foodcost', 'Cost price and food cost', 'Warenkosten und Wareneinsatzquote', 'Coste y porcentaje de coste'],
  ['De kostprijs is wat de ingrediënten van een gerecht kosten, in euro. De foodcost is dat bedrag als percentage van je verkoopprijs zonder btw.', 'The cost price is what the ingredients of a dish cost, in euros. Food cost is that amount as a percentage of your selling price excluding VAT.', 'Die Warenkosten sind, was die Zutaten eines Gerichts kosten, in Euro. Die Wareneinsatzquote ist dieser Betrag als Prozentsatz deines Verkaufspreises ohne MwSt.', 'El coste es lo que cuestan los ingredientes de un plato, en euros. El porcentaje de coste es ese importe respecto a tu precio de venta sin IVA.'],
  // ---- Uitleg foodcost en menu's (2026-12-20) ----
  ["Zo werkt de kostprijs", "How food cost works", "So funktioniert der Wareneinsatz", "Así funciona el escandallo"],
  ["Wat je hier doet", "What you do here", "Was du hier machst", "Qué haces aquí"],
  ["Je ziet wat een recept of gerecht kost, wat je ervoor moet vragen en wat je eraan overhoudt. Alle bedragen zijn zonder btw. Jouw prijzen ziet alleen jij, ook in een keukenteam.", "You see what a recipe or dish costs, what to charge for it and what you keep. All amounts exclude VAT. Only you see your prices, also in a kitchen team.", "Du siehst, was ein Rezept oder Gericht kostet, was du dafür verlangen solltest und was dir bleibt. Alle Beträge ohne MwSt. Deine Preise siehst nur du, auch in einem Küchenteam.", "Ves lo que cuesta una receta o un plato, cuánto cobrar y cuánto te queda. Todos los importes son sin IVA. Solo tú ves tus precios, también en un equipo de cocina."],
  ["Hier begin je: drie stappen naar je eerste kostprijs en een lijst met wat nog ontbreekt, elk met een knop om het meteen in te vullen.", "Start here: three steps to your first cost price and a list of what is still missing, each with a button to fill it in right away.", "Hier fängst du an: drei Schritte zu deinem ersten Wareneinsatz und eine Liste mit allem, was noch fehlt, jeweils mit einem Knopf zum sofortigen Ausfüllen.", "Empieza aquí: tres pasos hacia tu primer coste y una lista de lo que aún falta, cada cosa con un botón para rellenarla enseguida."],
  ["Zet je inkoopprijzen erin: laat Savour een pakbon of factuur lezen, laad een prijslijst van je leverancier in of vul losse prijzen in. Een oude bon verdringt nooit een nieuwere prijs.", "Add your purchase prices: let Savour read a delivery note or invoice, load a price list from your supplier or enter single prices. An old note never replaces a newer price.", "Trage deine Einkaufspreise ein: Lass Savour einen Lieferschein oder eine Rechnung lesen, lade eine Preisliste deines Lieferanten hoch oder gib einzelne Preise ein. Ein alter Beleg verdrängt nie einen neueren Preis.", "Añade tus precios de compra: deja que Savour lea un albarán o una factura, carga una lista de precios de tu proveedor o introduce precios sueltos. Un albarán antiguo nunca sustituye un precio más reciente."],
  ["Richtprijzen", "Guide prices", "Richtpreise", "Precios orientativos"],
  ["Heb je voor een ingrediënt nog geen eigen prijs, dan rekent Savour met een richtprijs: een afgeronde horecaprijs, te herkennen aan ≈. Met je eigen prijs klopt het precies voor jouw keuken.", "If an ingredient has no price of your own yet, Savour uses a guide price: a rounded trade price, marked with ≈. With your own price it matches your kitchen exactly.", "Hast du für eine Zutat noch keinen eigenen Preis, rechnet Savour mit einem Richtpreis: einem gerundeten Gastronomiepreis, erkennbar an ≈. Mit deinem eigenen Preis stimmt es genau für deine Küche.", "Si un ingrediente aún no tiene precio propio, Savour calcula con un precio orientativo: un precio de hostelería redondeado, marcado con ≈. Con tu propio precio cuadra exactamente con tu cocina."],
  ["Recepten en gerechten", "Recipes and dishes", "Rezepte und Gerichte", "Recetas y platos"],
  ["Bij Recepten zie je de kostprijs van elk recept. Bij Gerechten zet je recepten en ingrediënten bij elkaar zoals ze op het bord komen, per menu gebundeld. Snel rekenen is voor een losse berekening.", "Recipes shows the cost of every recipe. In Dishes you combine recipes and ingredients as they go on the plate, grouped per menu. Quick calculation is for a one-off sum.", "Unter Rezepte siehst du den Wareneinsatz jedes Rezepts. Unter Gerichte stellst du Rezepte und Zutaten so zusammen, wie sie auf den Teller kommen, nach Menü gebündelt. Schnell rechnen ist für eine einzelne Berechnung.", "En Recetas ves el coste de cada receta. En Platos juntas recetas e ingredientes tal como van al plato, agrupados por menú. Cálculo rápido es para un cálculo suelto."],
  ["Nooit € 0", "Never € 0", "Nie € 0", "Nunca 0 €"],
  ["Ontbreekt er een prijs, dan telt Savour die nooit als € 0. Het totaal staat dan als ondergrens (≥), met erbij wat nog open staat.", "If a price is missing, Savour never counts it as € 0. The total then shows as a minimum (≥), along with what is still open.", "Fehlt ein Preis, zählt Savour ihn nie als € 0. Die Summe steht dann als Untergrenze (≥) da, zusammen mit dem, was noch offen ist.", "Si falta un precio, Savour nunca lo cuenta como 0 €. El total aparece entonces como mínimo (≥), junto con lo que aún falta."],
  ["Zo werken menu’s", "How menus work", "So funktionieren Menüs", "Así funcionan los menús"],
  ["Gangenmenu of kaart", "Set menu or à la carte", "Menü oder Karte", "Menú degustación o carta"],
  ["Een gangenmenu heeft een prijs per aantal gangen. Een à la carte kaart heeft koppen, zoals voorgerechten en hoofdgerechten, en een prijs per gerecht.", "A set menu has a price per number of courses. An à la carte menu has headings, such as starters and mains, and a price per dish.", "Ein Menü hat einen Preis pro Anzahl Gänge. Eine À-la-carte-Karte hat Überschriften, etwa Vorspeisen und Hauptgerichte, und einen Preis pro Gericht.", "Un menú por pasos tiene un precio por número de pasos. Una carta tiene secciones, como entrantes y principales, y un precio por plato."],
  ["Gerechten en componenten", "Dishes and components", "Gerichte und Komponenten", "Platos y componentes"],
  ["Elk gerecht bestaat uit componenten: je eigen recepten of losse ingrediënten. Klik op een gerecht om het open te klappen en in te vullen.", "Every dish is made of components: your own recipes or single ingredients. Click a dish to expand it and fill it in.", "Jedes Gericht besteht aus Komponenten: deinen eigenen Rezepten oder einzelnen Zutaten. Klicke auf ein Gericht, um es aufzuklappen und auszufüllen.", "Cada plato se compone de componentes: tus propias recetas o ingredientes sueltos. Haz clic en un plato para desplegarlo y rellenarlo."],
  ["Vier tabbladen", "Four tabs", "Vier Reiter", "Cuatro pestañas"],
  ["In een open menu zie je de kaart, de kostprijs, de mep en de allergenen. Alles over één menu op één plek.", "In an open menu you see the menu card, the cost, the mise en place and the allergens. Everything about one menu in one place.", "In einem geöffneten Menü siehst du die Karte, den Wareneinsatz, die Mise en place und die Allergene. Alles zu einem Menü an einem Ort.", "En un menú abierto ves la carta, el coste, la mise en place y los alérgenos. Todo sobre un menú en un solo lugar."],
  ["Met Mep-lijsten maken kies je per component de partie. Savour zet alles in één mep-lijst per partie en haalt nooit iets weg uit een bestaande lijst.", "With Make prep lists you choose the section for each component. Savour puts everything in one prep list per section and never removes anything from an existing list.", "Mit Mise-en-place-Listen erstellen wählst du für jede Komponente den Posten. Savour legt pro Posten eine Liste an und entfernt nie etwas aus einer bestehenden Liste.", "Con Crear listas de mise en place eliges la partida de cada componente. Savour lo pone todo en una lista por partida y nunca quita nada de una lista existente."],
  ["Maak een gangenmenu of een à la carte kaart.", "Create a set menu or an à la carte menu.", "Erstelle ein Menü oder eine À-la-carte-Karte.", "Crea un menú por pasos o una carta."],
  ["Zet je gerechten erop, met je eigen recepten als componenten.", "Add your dishes, with your own recipes as components.", "Füge deine Gerichte hinzu, mit deinen eigenen Rezepten als Komponenten.", "Añade tus platos, con tus propias recetas como componentes."],
  ["Savour maakt er mep-lijsten per partie van en rekent de kostprijs en de allergenen uit.", "Savour turns it into prep lists per section and works out the cost and the allergens.", "Savour macht daraus Mise-en-place-Listen pro Posten und berechnet Wareneinsatz und Allergene.", "Savour crea listas de mise en place por partida y calcula el coste y los alérgenos."],
  // ---- Foodcost: eerst resultaat (2026-12-20) ----
  ['Je kostprijs, nu al', 'Your cost price, right now', 'Dein Wareneinsatz, schon jetzt', 'Tu coste, ya ahora'],
  [
    'Je hebt nog geen eigen inkoopprijzen. Tot die tijd rekent Savour met richtprijzen: afgeronde horecaprijzen zonder btw, te herkennen aan ≈. Kies een recept en zie meteen wat het kost.',
    'You have no purchase prices of your own yet. Until then Savour uses guide prices: rounded trade prices excluding VAT, marked with ≈. Pick a recipe and see right away what it costs.',
    'Du hast noch keine eigenen Einkaufspreise. Bis dahin rechnet Savour mit Richtpreisen: gerundete Gastronomiepreise ohne MwSt., erkennbar an ≈. Wähle ein Rezept und sieh sofort, was es kostet.',
    'Aún no tienes precios de compra propios. Mientras tanto Savour calcula con precios orientativos: precios de hostelería redondeados sin IVA, marcados con ≈. Elige una receta y mira enseguida lo que cuesta.'
  ],
  [
    'recept heeft al een deel van de prijs (≥). Wat nog open staat, vul je in onder Prijzen.',
    'recipe already has part of its price (≥). Fill in what is still open under Prices.',
    'Rezept hat schon einen Teil des Preises (≥). Was noch offen ist, trägst du unter Preise ein.',
    'receta ya tiene parte del precio (≥). Lo que falta lo rellenas en Precios.'
  ],
  [
    'recepten hebben al een deel van de prijs (≥). Wat nog open staat, vul je in onder Prijzen.',
    'recipes already have part of their price (≥). Fill in what is still open under Prices.',
    'Rezepte haben schon einen Teil des Preises (≥). Was noch offen ist, trägst du unter Preise ein.',
    'recetas ya tienen parte del precio (≥). Lo que falta lo rellenas en Precios.'
  ],
  ['voor het hele recept', 'for the whole recipe', 'für das ganze Rezept', 'para toda la receta'],
  [
    'recepten rekent Savour nu al helemaal uit. Met je eigen prijzen klopt het precies voor jouw keuken.',
    'recipes Savour can already cost in full. With your own prices it matches your kitchen exactly.',
    'Rezepte rechnet Savour schon vollständig aus. Mit deinen eigenen Preisen stimmt es genau für deine Küche.',
    'recetas ya las calcula Savour por completo. Con tus propios precios cuadra exactamente con tu cocina.'
  ],
  // ---- Foodcost: vijf tabbladen (2026-12-20) ----
  ['Prijzen', 'Prices', 'Preise', 'Precios'],
  ['Naar prijzen', 'Go to prices', 'Zu den Preisen', 'Ir a precios'],
  [
    'Nog geen prijzen. Begin bij Prijzen: daar staan de ingrediënten die het vaakst in je recepten voorkomen. Of open een recept en kies in het menu ⋯ Kostprijs.',
    'No prices yet. Start at Prices: that is where the ingredients used most in your recipes are listed. Or open a recipe and choose Cost price in the ⋯ menu.',
    'Noch keine Preise. Fang bei Preise an: Dort stehen die Zutaten, die am häufigsten in deinen Rezepten vorkommen. Oder öffne ein Rezept und wähle im Menü ⋯ Wareneinsatz.',
    'Aún no hay precios. Empieza en Precios: ahí están los ingredientes que más aparecen en tus recetas. O abre una receta y elige Coste en el menú ⋯.'
  ],
  [
    'Vijf tabbladen, elk met één taak. Je inkoopprijzen en leveranciers staan onder Prijzen, je menu’s bij Gerechten.',
    'Five tabs, each with one job. Your purchase prices and suppliers are under Prices, your menus under Dishes.',
    'Fünf Reiter, jeder mit einer Aufgabe. Deine Einkaufspreise und Lieferanten stehen unter Preise, deine Menüs bei Gerichte.',
    'Cinco pestañas, cada una con una tarea. Tus precios de compra y proveedores están en Precios, tus menús en Platos.'
  ],
  // ---- Tools → Menu's (2026-12-18) ----
  [
    'De database is nog niet bijgewerkt. Probeer het later nog eens.',
    'The database has not been updated yet. Please try again later.',
    'Die Datenbank ist noch nicht aktualisiert. Versuche es später noch einmal.',
    'La base de datos aún no está actualizada. Inténtalo más tarde.'
  ],
  [
    'Werk je menu uit: de gerechten en per gerecht de componenten. Daaruit maak je je mep-lijsten per partie, en in Foodcost zie je meteen wat het kost.',
    'Work out your menu: the dishes and the components of each dish. From there you make your prep lists per section, and Food cost shows what it costs.',
    'Arbeite dein Menü aus: die Gerichte und pro Gericht die Komponenten. Daraus machst du deine MEP-Listen pro Posten, und unter Wareneinsatz siehst du sofort, was es kostet.',
    'Desarrolla tu menú: los platos y los componentes de cada plato. A partir de ahí haces tus listas de MEP por partida, y en Food cost ves enseguida lo que cuesta.'
  ],
  ['Mep-lijsten maken', 'Make prep lists', 'MEP-Listen erstellen', 'Crear listas de MEP'],
  ['Foodcost bekijken', 'View food cost', 'Wareneinsatz ansehen', 'Ver food cost'],
  ['partie?', 'section?', 'Posten?', '¿partida?'],
  ['Partie kiezen', 'Choose section', 'Posten wählen', 'Elegir partida'],
  [
    'Nog geen componenten. Voeg een recept toe (bijvoorbeeld 1 portie beurre blanc) of een ingrediënt (bijvoorbeeld 160 g kabeljauwfilet).',
    'No components yet. Add a recipe (for example 1 portion beurre blanc) or an ingredient (for example 160 g cod fillet).',
    'Noch keine Komponenten. Füge ein Rezept hinzu (zum Beispiel 1 Portion Beurre blanc) oder eine Zutat (zum Beispiel 160 g Kabeljaufilet).',
    'Aún no hay componentes. Añade una receta (por ejemplo 1 ración de beurre blanc) o un ingrediente (por ejemplo 160 g de filete de bacalao).'
  ],
  ['Uit dit menu halen', 'Remove from this menu', 'Aus diesem Menü nehmen', 'Quitar de este menú'],
  [
    'Geef elk component een partie (de post die het maakt). Met mep-lijsten maken komt alles in één mep-lijst per partie; een lijst met dezelfde naam vult Savour aan.',
    'Give each component a section (the station that makes it). Make prep lists puts everything in one prep list per section; Savour adds to a list with the same name.',
    'Gib jeder Komponente einen Posten (den Posten, der sie macht). Mit MEP-Listen erstellen kommt alles in eine MEP-Liste pro Posten; eine Liste mit demselben Namen ergänzt Savour.',
    'Asigna a cada componente una partida (la que lo prepara). Con Crear listas de MEP todo va a una lista de MEP por partida; Savour completa una lista con el mismo nombre.'
  ],
  ['Overzicht', 'Overview', 'Übersicht', 'Resumen'],
  ['bijv. 160 g', 'e.g. 160 g', 'z. B. 160 g', 'p. ej. 160 g'],
  ['Hoeveelheid per bord', 'Quantity per plate', 'Menge pro Teller', 'Cantidad por plato'],
  [
    'Begin met een getal, bijvoorbeeld 160 g, 40 ml of 1 portie.',
    'Start with a number, for example 160 g, 40 ml or 1 portion.',
    'Beginne mit einer Zahl, zum Beispiel 160 g, 40 ml oder 1 Portion.',
    'Empieza con un número, por ejemplo 160 g, 40 ml o 1 ración.'
  ],
  ['Naam van het onderdeel', 'Name of the component', 'Name des Bestandteils', 'Nombre del componente'],
  ['Opbrengst invullen', 'Enter yield', 'Ertrag eintragen', 'Indicar rendimiento'],
  ['gangbaar gewicht', 'usual weight', 'übliches Gewicht', 'peso habitual'],
  ['Gangbaar gewicht', 'Usual weight', 'Übliches Gewicht', 'Peso habitual'],
  ['Gangbaar gewicht overnemen', 'Use the usual weight', 'Übliches Gewicht übernehmen', 'Usar el peso habitual'],
  [
    'Dit is een ingrediënt, geen recept',
    'This is an ingredient, not a recipe',
    'Das ist eine Zutat, kein Rezept',
    'Es un ingrediente, no una receta'
  ],
  ['Koppel aan een recept', 'Link to a recipe', 'Mit einem Rezept verknüpfen', 'Vincular a una receta'],
  [
    'Dit ingrediënt staat ook in andere recepten. Waar geldt dit voor?',
    'This ingredient is also in other recipes. What does this apply to?',
    'Diese Zutat steht auch in anderen Rezepten. Wofür gilt das?',
    'Este ingrediente también está en otras recetas. ¿A cuáles se aplica?'
  ],
  [
    'Alle recepten met dit ingrediënt',
    'All recipes with this ingredient',
    'Alle Rezepte mit dieser Zutat',
    'Todas las recetas con este ingrediente'
  ],
  ['Alleen dit recept', 'Only this recipe', 'Nur dieses Rezept', 'Solo esta receta'],
  ['Alle ingrediënten samen:', 'All ingredients together:', 'Alle Zutaten zusammen:', 'Todos los ingredientes juntos:'],
  [
    'Niet meegeteld, want daar is geen gewicht van bekend:',
    'Not counted, because the weight is unknown:',
    'Nicht mitgezählt, weil kein Gewicht bekannt ist:',
    'No contado, porque no se conoce el peso:'
  ],
  [
    'Kook je het in, zeef je het of lekt het uit? Vul dan in wat er echt overblijft. De opbrengst komt ook in je recept te staan.',
    'Do you reduce, strain or drain it? Then enter what is really left. The yield is also saved in your recipe.',
    'Kochst du es ein, passierst du es oder tropft es ab? Dann trage ein, was wirklich übrig bleibt. Der Ertrag steht danach auch in deinem Rezept.',
    '¿Lo reduces, lo cuelas o lo escurres? Indica lo que queda de verdad. El rendimiento también se guarda en tu receta.'
  ],
  [
    'Hoeveel levert dit recept op? Bijvoorbeeld 2 liter, 1500 gram of 10 porties.',
    'How much does this recipe make? For example 2 liters, 1500 grams or 10 portions.',
    'Wie viel ergibt dieses Rezept? Zum Beispiel 2 Liter, 1500 Gramm oder 10 Portionen.',
    '¿Cuánto rinde esta receta? Por ejemplo 2 litros, 1500 gramos o 10 raciones.'
  ],
  [
    'Begin met een getal, bijvoorbeeld 2 liter of 1500 gram.',
    'Start with a number, for example 2 liters or 1500 grams.',
    'Beginne mit einer Zahl, zum Beispiel 2 Liter oder 1500 Gramm.',
    'Empieza con un número, por ejemplo 2 litros o 1500 gramos.'
  ],
  [
    'Gewicht overgenomen. Aanpassen kan bij het product.',
    'Weight added. You can change it in the product.',
    'Gewicht übernommen. Ändern kannst du es beim Produkt.',
    'Peso añadido. Puedes cambiarlo en el producto.'
  ],
  ['overnemen', 'use', 'übernehmen', 'usar'],
  [
    'Zet je inkoopprijzen erin',
    'Add your purchase prices',
    'Trage deine Einkaufspreise ein',
    'Añade tus precios de compra'
  ],
  [
    'Laad de prijslijst van je leverancier in (Excel, csv of plakken), of vul losse prijzen in van je factuur.',
    'Load your supplier’s price list (Excel, csv or paste), or enter single prices from your invoice.',
    'Lade die Preisliste deines Lieferanten (Excel, csv oder einfügen) oder trage einzelne Preise von deiner Rechnung ein.',
    'Carga la lista de precios de tu proveedor (Excel, csv o pegar) o indica precios sueltos de tu factura.'
  ],
  ['product met prijs', 'product with a price', 'Produkt mit Preis', 'producto con precio'],
  ['producten met prijs', 'products with a price', 'Produkte mit Preis', 'productos con precio'],
  ['Losse prijs invullen', 'Enter a single price', 'Einzelnen Preis eintragen', 'Indicar un precio suelto'],
  ['Koppel je ingrediënten', 'Link your ingredients', 'Verknüpfe deine Zutaten', 'Vincula tus ingredientes'],
  [
    'Savour zoekt bij elk ingrediënt uit je recepten het product uit je prijslijst. Jij keurt het goed.',
    'For every ingredient in your recipes, Savour finds the product in your price list. You approve it.',
    'Savour sucht zu jeder Zutat aus deinen Rezepten das Produkt aus deiner Preisliste. Du gibst es frei.',
    'Savour busca para cada ingrediente de tus recetas el producto de tu lista de precios. Tú lo apruebas.'
  ],
  [
    'ingrediënt nog zonder prijs',
    'ingredient still without a price',
    'Zutat noch ohne Preis',
    'ingrediente aún sin precio'
  ],
  [
    'ingrediënten nog zonder prijs',
    'ingredients still without a price',
    'Zutaten noch ohne Preis',
    'ingredientes aún sin precio'
  ],
  ['Ingrediënten koppelen', 'Link ingredients', 'Zutaten verknüpfen', 'Vincular ingredientes'],
  ['Maak je eerste gerecht', 'Make your first dish', 'Erstelle dein erstes Gericht', 'Crea tu primer plato'],
  [
    'Zet je recepten en ingrediënten bij elkaar zoals op het bord. Je ziet meteen de kostprijs en wat je moet vragen.',
    'Put your recipes and ingredients together as on the plate. You see the cost right away, and what to charge.',
    'Stelle deine Rezepte und Zutaten zusammen wie auf dem Teller. Du siehst sofort die Kosten und was du verlangen musst.',
    'Reúne tus recetas e ingredientes como en el plato. Ves al momento el coste y cuánto debes cobrar.'
  ],
  [
    'recepten compleet doorgerekend',
    'recipes fully costed',
    'Rezepte vollständig berechnet',
    'recetas calculadas por completo'
  ],
  [
    'In drie stappen je kostprijs',
    'Your food cost in three steps',
    'In drei Schritten zu deinen Kosten',
    'Tu coste en tres pasos'
  ],
  [
    'Alles wat een kostprijs nog onvolledig maakt. Het vaakst gebruikt staat bovenaan: daar levert invullen het meeste op.',
    'Everything that still makes a cost incomplete. Most used first: filling those in helps the most.',
    'Alles, was Kosten noch unvollständig macht. Das am häufigsten Verwendete steht oben: Dort bringt Eintragen am meisten.',
    'Todo lo que aún deja un coste incompleto. Lo más usado va primero: rellenarlo es lo que más ayuda.'
  ],
  ['Niets meer te doen.', 'Nothing left to do.', 'Nichts mehr zu tun.', 'No queda nada pendiente.'],
  [
    'Savour weet nog niet wat je hiervoor betaalt.',
    'Savour doesn’t know yet what you pay for this.',
    'Savour weiß noch nicht, was du dafür bezahlst.',
    'Savour aún no sabe cuánto pagas por esto.'
  ],
  [
    'Deze basisrecepten zitten in andere recepten, maar Savour weet niet hoeveel ze opleveren.',
    'These base recipes are used in other recipes, but Savour doesn’t know how much they make.',
    'Diese Grundrezepte stecken in anderen Rezepten, aber Savour weiß nicht, wie viel sie ergeben.',
    'Estas recetas base se usan en otras recetas, pero Savour no sabe cuánto rinden.'
  ],
  [
    'Het recept rekent in stuks, lepels of liters en je prijs in kilo’s (of andersom).',
    'The recipe uses pieces, spoons or liters and your price is per kilo (or the other way around).',
    'Das Rezept rechnet in Stück, Löffeln oder Litern und dein Preis in Kilo (oder umgekehrt).',
    'La receta usa unidades, cucharadas o litros y tu precio va por kilo (o al revés).'
  ],
  [
    'In het recept staat geen hoeveelheid bij deze regel.',
    'The recipe has no quantity on this line.',
    'Im Rezept steht bei dieser Zeile keine Menge.',
    'En la receta esta línea no tiene cantidad.'
  ],
  ['Gewicht', 'Weight', 'Gewicht', 'Peso'],
  ['Hoeveelheid', 'Quantity', 'Menge', 'Cantidad'],
  ['Zout en peper', 'Salt and pepper', 'Salz und Pfeffer', 'Sal y pimienta'],
  [
    'regel zonder hoeveelheid. Geef alle regels met alleen zout en peper in één keer een klein vast bedrag.',
    'line without a quantity. Give all lines with only salt and pepper a small fixed amount in one go.',
    'Zeile ohne Menge. Gib allen Zeilen nur mit Salz und Pfeffer auf einmal einen kleinen festen Betrag.',
    'línea sin cantidad. Da de una vez un pequeño importe fijo a todas las líneas con solo sal y pimienta.'
  ],
  [
    'regels zonder hoeveelheid. Geef alle regels met alleen zout en peper in één keer een klein vast bedrag.',
    'lines without a quantity. Give all lines with only salt and pepper a small fixed amount in one go.',
    'Zeilen ohne Menge. Gib allen Zeilen nur mit Salz und Pfeffer auf einmal einen kleinen festen Betrag.',
    'líneas sin cantidad. Da de una vez un pequeño importe fijo a todas las líneas con solo sal y pimienta.'
  ],
  ['Bedrag kiezen', 'Choose amount', 'Betrag wählen', 'Elegir importe'],
  ['Gewicht invullen', 'Enter weight', 'Gewicht eintragen', 'Indicar peso'],
  ['Kiezen', 'Choose', 'Wählen', 'Elegir'],
  [
    'Deze regel heeft in een aantal recepten geen hoeveelheid. Je recepten veranderen niet, alleen de kostprijs.',
    'This line has no quantity in some recipes. Your recipes don’t change, only the cost.',
    'Diese Zeile hat in einigen Rezepten keine Menge. Deine Rezepte ändern sich nicht, nur die Kosten.',
    'Esta línea no tiene cantidad en algunas recetas. Tus recetas no cambian, solo el coste.'
  ],
  ['Eén voor één bekijken', 'Check one by one', 'Einzeln ansehen', 'Revisar una por una'],
  ['Overal een vast bedrag', 'A fixed amount everywhere', 'Überall ein fester Betrag', 'Un importe fijo en todas'],
  ['Overal niet meetellen', 'Don’t count anywhere', 'Überall nicht mitzählen', 'No contar en ninguna'],
  [
    'Vast bedrag per recept (zonder btw), bijvoorbeeld 0,05.',
    'Fixed amount per recipe (excl. VAT), for example 0.05.',
    'Fester Betrag pro Rezept (ohne MwSt.), zum Beispiel 0,05.',
    'Importe fijo por receta (sin IVA), por ejemplo 0,05.'
  ],
  [
    'Vast bedrag per regel met alleen zout en peper, bijvoorbeeld 0,02. Geldt voor al je recepten; leeg laten: niet gebruiken.',
    'Fixed amount per line with only salt and pepper, for example 0.02. Applies to all your recipes; leave empty: don’t use.',
    'Fester Betrag pro Zeile nur mit Salz und Pfeffer, zum Beispiel 0,02. Gilt für alle deine Rezepte; leer lassen: nicht verwenden.',
    'Importe fijo por línea con solo sal y pimienta, por ejemplo 0,02. Vale para todas tus recetas; vacío: no usar.'
  ],
  [
    'Vul een bedrag in, bijvoorbeeld 0,02.',
    'Enter an amount, for example 0.02.',
    'Trage einen Betrag ein, zum Beispiel 0,02.',
    'Indica un importe, por ejemplo 0,02.'
  ],
  [
    'Zout en peper zonder hoeveelheid',
    'Salt and pepper without a quantity',
    'Salz und Pfeffer ohne Menge',
    'Sal y pimienta sin cantidad'
  ],
  ['niet gebruiken', 'don’t use', 'nicht verwenden', 'no usar'],
  [
    'Vast bedrag per regel met alleen zout en peper, bijvoorbeeld 0,02. Leeg: die regels blijven open tot je kiest.',
    'Fixed amount per line with only salt and pepper, for example 0.02. Empty: those lines stay open until you choose.',
    'Fester Betrag pro Zeile nur mit Salz und Pfeffer, zum Beispiel 0,02. Leer: Diese Zeilen bleiben offen, bis du wählst.',
    'Importe fijo por línea con solo sal y pimienta, por ejemplo 0,02. Vacío: esas líneas quedan abiertas hasta que elijas.'
  ],
  ['Kraanwater', 'Tap water', 'Leitungswasser', 'Agua del grifo'],
  ['kost niets', 'costs nothing', 'kostet nichts', 'no cuesta nada'],
  [
    'vast bedrag uit je instellingen',
    'fixed amount from your settings',
    'fester Betrag aus deinen Einstellungen',
    'importe fijo de tus ajustes'
  ],
  [
    'Nog niet compleet: een onderdeel mist een prijs of hoeveelheid.',
    'Not complete yet: a component has no price or quantity.',
    'Noch nicht vollständig: einem Bestandteil fehlt ein Preis oder eine Menge.',
    'Aún incompleto: a un componente le falta el precio o la cantidad.'
  ],
  [
    'Onder Snel rekenen vul je de ingrediënten en hun inkoopprijs in en zie je meteen wat een portie kost.',
    'Under Quick calculation you enter the ingredients and their purchase price and see right away what a portion costs.',
    'Unter Schnell rechnen trägst du die Zutaten und ihren Einkaufspreis ein und siehst sofort, was eine Portion kostet.',
    'En Cálculo rápido indicas los ingredientes y su precio de compra y ves al momento cuánto cuesta una ración.'
  ],
  ['Drie stappen', 'Three steps', 'Drei Schritte', 'Tres pasos'],
  [
    'Inkoopprijzen erin, ingrediënten koppelen en je eerste gerecht maken. De stap die aan de beurt is, licht op.',
    'Add purchase prices, link ingredients and make your first dish. The next step is highlighted.',
    'Einkaufspreise eintragen, Zutaten verknüpfen und dein erstes Gericht erstellen. Der nächste Schritt ist hervorgehoben.',
    'Añade precios de compra, vincula ingredientes y crea tu primer plato. El paso que toca está resaltado.'
  ],
  [
    'Hier staat alles wat nog ontbreekt voor een complete kostprijs, met een knop om het meteen in te vullen.',
    'Here you find everything still missing for a complete cost, with a button to fill it in right away.',
    'Hier steht alles, was für vollständige Kosten noch fehlt, mit einem Knopf, um es sofort einzutragen.',
    'Aquí está todo lo que falta para un coste completo, con un botón para rellenarlo al momento.'
  ],
  ['gang', 'course', 'Gang', 'pase'],
  ['gangen', 'courses', 'Gänge', 'pases'],
  ['Gang', 'Course', 'Gang', 'Pase'],
  [
    'Klik op een gerecht om de componenten en hoeveelheden in te vullen.',
    'Click a dish to fill in its components and quantities.',
    'Klicke auf ein Gericht, um Komponenten und Mengen einzutragen.',
    'Haz clic en un plato para rellenar componentes y cantidades.'
  ],
  ['zonder hoeveelheid', 'without quantity', 'ohne Menge', 'sin cantidad'],
  ['zonder partie', 'without section', 'ohne Posten', 'sin partida'],
  ['nog geen componenten', 'no components yet', 'noch keine Komponenten', 'aún sin componentes'],
  ['Per bord', 'Per plate', 'Pro Teller', 'Por plato'],
  ['Component', 'Component', 'Komponente', 'Componente'],
  ['Partie', 'Section', 'Posten', 'Partida'],
  ['Hele gerecht', 'Whole dish', 'Ganzes Gericht', 'Plato entero'],
  [
    'Voeg eerst componenten toe aan een gerecht.',
    'First add components to a dish.',
    'Füge zuerst Komponenten zu einem Gericht hinzu.',
    'Primero añade componentes a un plato.'
  ],
  [
    'Vul minstens één partie in.',
    'Enter at least one section.',
    'Trage mindestens einen Posten ein.',
    'Indica al menos una partida.'
  ],
  [
    'Welke partie maakt wat? Elke partie krijgt een eigen mep-lijst; een lijst met dezelfde naam vult Savour aan. Wat leeg blijft, komt niet op een lijst.',
    'Which section makes what? Each section gets its own prep list; Savour adds to a list with the same name. Anything left empty is not put on a list.',
    'Welcher Posten macht was? Jeder Posten bekommt eine eigene MEP-Liste; eine Liste mit demselben Namen ergänzt Savour. Was leer bleibt, kommt auf keine Liste.',
    '¿Qué partida hace qué? Cada partida recibe su propia lista de MEP; Savour completa una lista con el mismo nombre. Lo que queda vacío no va a ninguna lista.'
  ],
  ['Losse gerechten', 'Separate dishes', 'Einzelne Gerichte', 'Platos sueltos'],
  ['Los gerecht maken', 'Create separate dish', 'Einzelnes Gericht erstellen', 'Crear plato suelto'],
  [
    'Gerechten die in geen menu staan, bijvoorbeeld een dagschotel of een idee dat je wilt doorrekenen.',
    'Dishes that are not on a menu, such as a dish of the day or an idea you want to cost.',
    'Gerichte, die in keinem Menü stehen, zum Beispiel ein Tagesgericht oder eine Idee, die du durchrechnen willst.',
    'Platos que no están en ningún menú, por ejemplo un plato del día o una idea que quieres calcular.'
  ],
  ['Gangenmenu', 'Set menu', 'Gängemenü', 'Menú de pases'],
  ['À la carte kaart', 'À la carte menu', 'À-la-carte-Karte', 'Carta'],
  ['Wat wil je maken?', 'What do you want to make?', 'Was möchtest du erstellen?', '¿Qué quieres crear?'],
  [
    'Iedereen eet dezelfde gangen, met één vaste prijs.',
    'Everyone eats the same courses, for one fixed price.',
    'Alle essen dieselben Gänge zu einem festen Preis.',
    'Todos comen los mismos pases, a un precio fijo.'
  ],
  [
    'Losse gerechten onder koppen als Voorgerechten en Hoofdgerechten, elk met een eigen prijs.',
    'Separate dishes under headings such as Starters and Main courses, each with its own price.',
    'Einzelne Gerichte unter Überschriften wie Vorspeisen und Hauptgerichte, jedes mit eigenem Preis.',
    'Platos sueltos bajo títulos como Entrantes y Platos principales, cada uno con su precio.'
  ],
  ['Naam van het menu', 'Name of the menu', 'Name des Menüs', 'Nombre del menú'],
  ['Gangenmenu of à la carte', 'Set menu or à la carte', 'Gängemenü oder à la carte', 'Menú de pases o a la carta'],
  [
    'Een à la carte kaart: losse gerechten met hun verkoopprijs, en met je verkoopcijfers de menu engineering. Een gangenmenu: een vaste prijs voor alle gangen samen.',
    'An à la carte menu: separate dishes with their selling price, and menu engineering with your sales figures. A set menu: one fixed price for all courses together.',
    'Eine À-la-carte-Karte: einzelne Gerichte mit ihrem Verkaufspreis und mit deinen Verkaufszahlen das Menu Engineering. Ein Gängemenü: ein fester Preis für alle Gänge zusammen.',
    'Una carta: platos sueltos con su precio de venta y, con tus cifras de ventas, la ingeniería de menú. Un menú de pases: un precio fijo para todos los pases juntos.'
  ],
  ['Kostprijs gangenmenu', 'Cost of set menu', 'Wareneinsatz Menü', 'Coste del menú'],
  [
    'Prijs van het gangenmenu per persoon, zonder btw',
    'Price of the set menu per person, excluding VAT',
    'Preis des Menüs pro Person, ohne MwSt.',
    'Precio del menú por persona, sin IVA'
  ],
  ['Voorgerechten', 'Starters', 'Vorspeisen', 'Entrantes'],
  ['Tussengerechten', 'Intermediate courses', 'Zwischengerichte', 'Platos intermedios'],
  ['Hoofdgerechten', 'Main courses', 'Hauptgerichte', 'Platos principales'],
  ['Bijgerechten', 'Side dishes', 'Beilagen', 'Guarniciones'],
  ['Nagerechten', 'Desserts', 'Desserts', 'Postres'],
  ['Nog zonder kop', 'No heading yet', 'Noch ohne Überschrift', 'Aún sin título'],
  ['Zonder kop', 'No heading', 'Ohne Überschrift', 'Sin título'],
  ['Andere kop', 'Change heading', 'Andere Überschrift', 'Cambiar título'],
  ['Andere kop…', 'Other heading…', 'Andere Überschrift …', 'Otro título…'],
  ['Kop aanpassen', 'Edit heading', 'Überschrift ändern', 'Editar título'],
  ['Naam van de kop', 'Name of the heading', 'Name der Überschrift', 'Nombre del título'],
  [
    'Naam van de kop, bijvoorbeeld Om te delen',
    'Name of the heading, for example To share',
    'Name der Überschrift, zum Beispiel Zum Teilen',
    'Nombre del título, por ejemplo Para compartir'
  ],
  [
    'Onder welke kop staat dit gerecht?',
    'Which heading does this dish go under?',
    'Unter welcher Überschrift steht dieses Gericht?',
    '¿Bajo qué título va este plato?'
  ],
  [
    'Prijs op de kaart, met btw',
    'Price on the menu, including VAT',
    'Preis auf der Karte, inkl. MwSt.',
    'Precio en la carta, con IVA'
  ],
  ['bijv. 24,50', 'e.g. 24.50', 'z. B. 24,50', 'p. ej. 24,50'],
  [
    'Je gangenmenu’s en je kaart, per gerecht uitgewerkt. Daaruit maak je je mep-lijsten en je kostprijs.',
    'Your set menus and your à la carte menu, worked out dish by dish. They give you your prep lists and your food cost.',
    'Deine Gängemenüs und deine Karte, Gericht für Gericht ausgearbeitet. Daraus machst du deine MEP-Listen und deinen Wareneinsatz.',
    'Tus menús por pases y tu carta, plato a plato. De ahí salen tus listas de mise en place y tu food cost.'
  ],
  ['nog geen gerechten', 'no dishes yet', 'noch keine Gerichte', 'aún sin platos'],
  ['Menu aanpassen', 'Edit menu', 'Menü anpassen', 'Editar menú'],
  [
    'Prijs per aantal gangen',
    'Price per number of courses',
    'Preis je Anzahl Gänge',
    'Precio según el número de pases'
  ],
  [
    'Zet minstens drie gerechten in dit menu. Dan vul je hier per aantal gangen een prijs in.',
    'Add at least three dishes to this menu. Then you can enter a price here for each number of courses.',
    'Füge diesem Menü mindestens drei Gerichte hinzu. Dann gibst du hier je Anzahl Gänge einen Preis ein.',
    'Añade al menos tres platos a este menú. Después indicas aquí un precio según el número de pases.'
  ],
  [
    'Vink per aantal gangen aan welke gerechten erbij horen en vul de prijs in. Savour rekent de kostprijs uit.',
    'For each number of courses, tick the dishes that belong to it and enter the price. Savour works out the cost.',
    'Hake je Anzahl Gänge die Gerichte an, die dazugehören, und gib den Preis ein. Savour berechnet die Kosten.',
    'Marca qué platos entran en cada número de pases e indica el precio. Savour calcula el coste.'
  ],
  ['Gekozen', 'Selected', 'Gewählt', 'Elegidos'],
  ['Prijs met btw', 'Price incl. VAT', 'Preis inkl. MwSt.', 'Precio con IVA'],
  [
    'regel rust op een Savour-indicatie: een gemiddelde horecaprijs, niet je eigen inkoopprijs.',
    'line uses a Savour estimate: an average trade price, not your own purchase price.',
    'Zeile beruht auf einem Savour-Richtwert: einem durchschnittlichen Gastropreis, nicht deinem eigenen Einkaufspreis.',
    'línea se basa en una estimación de Savour: un precio medio de hostelería, no tu propio precio de compra.'
  ],
  [
    'regels rusten op een Savour-indicatie: een gemiddelde horecaprijs, niet je eigen inkoopprijs.',
    'lines use a Savour estimate: an average trade price, not your own purchase price.',
    'Zeilen beruhen auf einem Savour-Richtwert: einem durchschnittlichen Gastropreis, nicht deinem eigenen Einkaufspreis.',
    'líneas se basan en una estimación de Savour: un precio medio de hostelería, no tu propio precio de compra.'
  ],
  ['richtprijs van Savour', 'Savour guide price', 'Savour-Richtpreis', 'precio orientativo de Savour'],
  [
    'Je hebt hier zelf nog geen prijs voor. Savour rekent daarom met een gemiddelde horecaprijs. Vul je eigen inkoopprijs in voor een exacte kostprijs.',
    'You don’t have a price for this yet, so Savour uses an average trade price. Enter your own purchase price for an exact cost.',
    'Du hast hierfür noch keinen Preis. Savour rechnet deshalb mit einem durchschnittlichen Gastropreis. Gib deinen eigenen Einkaufspreis ein, um genaue Kosten zu erhalten.',
    'Aún no tienes un precio para esto, así que Savour calcula con un precio medio de hostelería. Indica tu propio precio de compra para obtener un coste exacto.'
  ],
  [
    'Voor ingrediënten waar je zelf nog geen prijs voor hebt, rekent Savour met een richtprijs: een afgeronde horecaprijs zonder btw. Delen minstens 5 keukens hun prijs anoniem, dan gebruikt Savour de mediaan daarvan. Niemand ziet ooit jouw prijzen of wie wat betaalt.',
    'For ingredients you don’t have a price for yet, Savour uses a guide price: a rounded trade price excluding VAT. When at least 5 kitchens share their price anonymously, Savour uses their median instead. Nobody ever sees your prices or who pays what.',
    'Für Zutaten, für die du noch keinen Preis hast, rechnet Savour mit einem Richtpreis: einem gerundeten Gastropreis ohne MwSt. Teilen mindestens 5 Küchen ihren Preis anonym, nimmt Savour deren Median. Niemand sieht jemals deine Preise oder wer was bezahlt.',
    'Para los ingredientes sin precio propio, Savour calcula con un precio orientativo: un precio de hostelería redondeado sin IVA. Si al menos 5 cocinas comparten su precio de forma anónima, Savour usa su mediana. Nadie ve nunca tus precios ni quién paga qué.'
  ],
  ['In menu zetten', 'Add to menu', 'In Menü setzen', 'Añadir a un menú'],
  ['In welk menu?', 'Which menu?', 'In welches Menü?', '¿En qué menú?'],
  ['Nieuw menu', 'New menu', 'Neues Menü', 'Menú nuevo'],
  [
    'Bij welk gerecht hoort dit?',
    'Which dish does this belong to?',
    'Zu welchem Gericht gehört das?',
    '¿A qué plato pertenece?'
  ],
  ['Staat nu in het menu:', 'Now on the menu:', 'Steht jetzt im Menü:', 'Ya está en el menú:'],
  ['Menu openen', 'Open menu', 'Menü öffnen', 'Abrir el menú'],
  ['Verder met dit recept', 'Continue with this recipe', 'Weiter mit diesem Rezept', 'Seguir con esta receta'],
  ['Mep-lijsten aanvullen', 'Add to prep lists', 'MEP-Listen ergänzen', 'Completar listas MEP'],
  [
    'Iets veranderd aan het menu? Maak de lijsten opnieuw: Savour vult aan en haalt nooit iets weg.',
    'Changed the menu? Make the lists again: Savour adds and never removes anything.',
    'Etwas am Menü geändert? Erstelle die Listen erneut: Savour ergänzt und entfernt nie etwas.',
    '¿Has cambiado el menú? Crea las listas de nuevo: Savour completa y nunca quita nada.'
  ],
  [
    'Kies per gerecht welke partie wat maakt. Elke partie krijgt een eigen mep-lijst.',
    'Choose per dish which section makes what. Each section gets its own prep list.',
    'Wähle pro Gericht, welcher Posten was macht. Jeder Posten bekommt eine eigene MEP-Liste.',
    'Elige por plato qué partida hace qué. Cada partida tiene su propia lista MEP.'
  ],
  [
    'component heeft nog geen partie en staat op geen enkele lijst.',
    'component has no section yet and is not on any list.',
    'Komponente hat noch keinen Posten und steht auf keiner Liste.',
    'componente aún no tiene partida y no está en ninguna lista.'
  ],
  [
    'componenten hebben nog geen partie en staan op geen enkele lijst.',
    'components have no section yet and are not on any list.',
    'Komponenten haben noch keinen Posten und stehen auf keiner Liste.',
    'componentes aún no tienen partida y no están en ninguna lista.'
  ],
  [
    'Onder Recepten staan ook je mappen: orden recepten per partie, menu of seizoen. Een recept kan in meer mappen staan.',
    'Your folders are under Recipes too: organise recipes by section, menu or season. A recipe can be in several folders.',
    'Unter Rezepte findest du auch deine Ordner: Ordne Rezepte nach Posten, Menü oder Saison. Ein Rezept kann in mehreren Ordnern liegen.',
    'En Recetas también están tus carpetas: ordena las recetas por partida, menú o temporada. Una receta puede estar en varias carpetas.'
  ],
  [
    'Zet je gerechten in een menu of kaart. Daar zie je ook de kostprijs, de mep en de allergenen.',
    'Put your dishes on a menu. There you also see the cost, the prep and the allergens.',
    'Setze deine Gerichte in ein Menü oder eine Karte. Dort siehst du auch Kosten, MEP und Allergene.',
    'Pon tus platos en un menú o una carta. Allí ves también el coste, la MEP y los alérgenos.'
  ],
  [
    'Per post een lijst met alles wat vandaag klaar moet staan. Iedereen vinkt af op de eigen telefoon.',
    'A list per section with everything that has to be ready today. Everyone ticks off on their own phone.',
    'Pro Posten eine Liste mit allem, was heute bereitstehen muss. Jeder hakt auf dem eigenen Handy ab.',
    'Una lista por partida con todo lo que debe estar listo hoy. Cada uno marca en su propio móvil.'
  ],
  [
    'Reken uit wat een gerecht kost en wat je eraan overhoudt.',
    'Work out what a dish costs and what you have left.',
    'Rechne aus, was ein Gericht kostet und was dir bleibt.',
    'Calcula cuánto cuesta un plato y cuánto te queda.'
  ],
  [
    'Hier staan je gangenmenu’s en je à la carte kaart, per gerecht uitgewerkt met je eigen recepten.',
    'Here are your set menus and your à la carte menu, worked out per dish with your own recipes.',
    'Hier stehen deine Gangmenüs und deine À-la-carte-Karte, pro Gericht ausgearbeitet mit deinen eigenen Rezepten.',
    'Aquí están tus menús de varios platos y tu carta, desarrollados por plato con tus propias recetas.'
  ],
  [
    'Kies een gangenmenu of een à la carte kaart en voeg je gerechten toe.',
    'Choose a set menu or an à la carte menu and add your dishes.',
    'Wähle ein Gangmenü oder eine À-la-carte-Karte und füge deine Gerichte hinzu.',
    'Elige un menú de varios platos o una carta y añade tus platos.'
  ],
  ['Open een menu', 'Open a menu', 'Öffne ein Menü', 'Abre un menú'],
  [
    'In een menu zie je bovenin vier tabbladen: de kaart, de kostprijs, de mep en de allergenen. Alles over één menu op één plek.',
    'In a menu you see four tabs at the top: the menu, the cost, the prep and the allergens. Everything about one menu in one place.',
    'In einem Menü siehst du oben vier Reiter: die Karte, die Kosten, die MEP und die Allergene. Alles über ein Menü an einem Ort.',
    'En un menú ves arriba cuatro pestañas: la carta, el coste, la MEP y los alérgenos. Todo sobre un menú en un solo lugar.'
  ],
  ['Mep', 'Prep', 'MEP', 'MEP'],
  ['Foodcost en mep', 'Food cost & prep', 'Wareneinsatz & MEP', 'Escandallo y MEP'],
  ['Alle menu’s', 'All menus', 'Alle Menüs', 'Todos los menús'],
  [
    'Gangenmenu’s en je kaart.',
    'Set menus and your à la carte.',
    'Gangmenüs und deine Karte.',
    'Menús de varios platos y tu carta.'
  ],
  [
    'Kostprijs en marge per gerecht.',
    'Cost and margin per dish.',
    'Kosten und Marge pro Gericht.',
    'Coste y margen por plato.'
  ],
  [
    'Wat er vandaag klaar moet staan.',
    'What has to be ready today.',
    'Was heute bereitstehen muss.',
    'Lo que debe estar listo hoy.'
  ],
  ['Van recept naar menu', 'From recipe to menu', 'Vom Rezept zum Menü', 'De la receta al menú'],
  [
    'Onder deze knop staan je menu’s, de foodcost van je gerechten en de mep-lijsten per post.',
    'Under this button you find your menus, the food cost of your dishes and the prep lists per section.',
    'Unter diesem Knopf findest du deine Menüs, den Wareneinsatz deiner Gerichte und die MEP-Listen pro Posten.',
    'En este botón están tus menús, el escandallo de tus platos y las listas MEP por partida.'
  ],
  ['Pakbon of factuur lezen', 'Read delivery note or invoice', 'Lieferschein oder Rechnung lesen', 'Leer albarán o factura'],
  ['Savour haalt de prijzen van je leverancier van de bon en rekent elke regel na. Jij kijkt ze na; er wordt pas iets opgeslagen als jij dat zegt.', 'Savour takes your supplier’s prices from the note and checks the sum on every line. You review them; nothing is saved until you say so.', 'Savour übernimmt die Preise deines Lieferanten vom Beleg und rechnet jede Zeile nach. Du prüfst sie; gespeichert wird erst, wenn du es sagst.', 'Savour toma los precios de tu proveedor del albarán y comprueba cada línea. Tú los revisas; no se guarda nada hasta que lo digas.'],
  ['De AI leest de bon. Meer pagina’s? Voeg ze daarna toe.', 'The AI reads the note. More pages? Add them afterwards.', 'Die KI liest den Beleg. Mehr Seiten? Füge sie danach hinzu.', 'La IA lee el albarán. ¿Más páginas? Añádelas después.'],
  ['PDF, Excel, csv of foto’s van één bon.', 'PDF, Excel, csv or photos of one note.', 'PDF, Excel, CSV oder Fotos eines Belegs.', 'PDF, Excel, csv o fotos de un solo albarán.'],
  ['Of plak de regels uit een e-mail', 'Or paste the lines from an email', 'Oder füge die Zeilen aus einer E-Mail ein', 'O pega las líneas de un correo'],
  ['Bijvoorbeeld: Roomboter 10 x 250 g 2 18,90 37,80', 'For example: Butter 10 x 250 g 2 18.90 37.80', 'Zum Beispiel: Butter 10 x 250 g 2 18,90 37,80', 'Por ejemplo: Mantequilla 10 x 250 g 2 18,90 37,80'],
  ['PDF, Excel en tekst leest Savour zelf. Een foto of scan telt als AI-import.', 'Savour reads PDF, Excel and text itself. A photo or scan counts as an AI import.', 'PDF, Excel und Text liest Savour selbst. Ein Foto oder Scan zählt als KI-Import.', 'Savour lee PDF, Excel y texto por sí mismo. Una foto o un escaneo cuenta como importación con IA.'],
  ['Kies één bestand tegelijk. Alleen foto’s van dezelfde bon kun je samen kiezen.', 'Choose one file at a time. Only photos of the same note can be chosen together.', 'Wähle eine Datei auf einmal. Nur Fotos desselben Belegs kannst du zusammen wählen.', 'Elige un archivo cada vez. Solo puedes elegir juntas las fotos del mismo albarán.'],
  ['Kies foto’s of een bestand, niet allebei tegelijk.', 'Choose photos or a file, not both at once.', 'Wähle Fotos oder eine Datei, nicht beides zugleich.', 'Elige fotos o un archivo, no ambos a la vez.'],
  ['Kies hooguit 10 foto’s van één bon.', 'Choose at most 10 photos of one note.', 'Wähle höchstens 10 Fotos eines Belegs.', 'Elige como máximo 10 fotos de un albarán.'],
  ['Dit soort bestand kan Savour hier niet lezen. Sla het op als PDF of .xlsx, of plak de tekst.', 'Savour cannot read this type of file here. Save it as PDF or .xlsx, or paste the text.', 'Diese Art Datei kann Savour hier nicht lesen. Speichere sie als PDF oder .xlsx, oder füge den Text ein.', 'Savour no puede leer este tipo de archivo aquí. Guárdalo como PDF o .xlsx, o pega el texto.'],
  ['De AI schrijft de bon over. Dit duurt even.', 'The AI is copying the note. This takes a moment.', 'Die KI schreibt den Beleg ab. Das dauert einen Moment.', 'La IA está copiando el albarán. Tarda un momento.'],
  ['Een foto laten lezen kan niet in de demo. Probeer een PDF of plak de tekst.', 'Reading a photo is not possible in the demo. Try a PDF or paste the text.', 'Ein Foto lesen geht in der Demo nicht. Probiere eine PDF oder füge den Text ein.', 'En la demo no se pueden leer fotos. Prueba con un PDF o pega el texto.'],
  ['Een foto van je pakbon', 'A photo of your delivery note', 'Ein Foto deines Lieferscheins', 'Una foto de tu albarán'],
  ['Dit is een gescande PDF. Die leest alleen de AI, met Savour Pro.', 'This is a scanned PDF. Only the AI can read it, with Savour Pro.', 'Das ist eine gescannte PDF. Die liest nur die KI, mit Savour Pro.', 'Este PDF está escaneado. Solo lo lee la IA, con Savour Pro.'],
  ['Deze PDF is een scan', 'This PDF is a scan', 'Diese PDF ist ein Scan', 'Este PDF es un escaneo'],
  ['Alleen de AI kan hem lezen. Aantal AI-imports dat dit kost:', 'Only the AI can read it. Number of AI imports this uses:', 'Nur die KI kann sie lesen. So viele KI-Importe kostet das:', 'Solo la IA puede leerlo. Importaciones con IA que gasta:'],
  ['Lezen gestopt.', 'Reading stopped.', 'Lesen gestoppt.', 'Lectura detenida.'],
  ['Deze bon kon niet worden gelezen.', 'This note could not be read.', 'Dieser Beleg konnte nicht gelesen werden.', 'No se pudo leer este albarán.'],
  ['Op deze bon staan geen prijzen. Neem de factuur van deze levering, daar staan ze wel op.', 'There are no prices on this note. Use the invoice for this delivery; it does show them.', 'Auf diesem Beleg stehen keine Preise. Nimm die Rechnung dieser Lieferung, dort stehen sie.', 'Este albarán no tiene precios. Usa la factura de esta entrega, ahí sí aparecen.'],
  ['Savour vond geen prijzen op deze bon.', 'Savour found no prices on this note.', 'Savour hat auf diesem Beleg keine Preise gefunden.', 'Savour no encontró precios en este albarán.'],
  ['De Savour-lezer komt er niet uit', 'The Savour reader cannot work it out', 'Der Savour-Leser kommt damit nicht zurecht', 'El lector de Savour no lo consigue'],
  ['Wil je de AI deze bon laten lezen? Dat telt als 1 AI-import.', 'Shall the AI read this note? It counts as 1 AI import.', 'Soll die KI diesen Beleg lesen? Das zählt als 1 KI-Import.', '¿Quieres que la IA lea este albarán? Cuenta como 1 importación con IA.'],
  ['Nieuw:', 'New:', 'Neu:', 'Nuevo:'],
  ['Andere leverancier toevoegen…', 'Add another supplier…', 'Anderen Lieferanten hinzufügen…', 'Añadir otro proveedor…'],
  ['Veel twijfels? Laat de AI de bon lezen (1 AI-import)', 'Many doubts? Let the AI read the note (1 AI import)', 'Viele Zweifel? Lass die KI den Beleg lesen (1 KI-Import)', '¿Muchas dudas? Deja que la IA lea el albarán (1 importación con IA)'],
  ['Bon ernaast bekijken', 'View the note alongside', 'Beleg daneben ansehen', 'Ver el albarán al lado'],
  ['Foto van de bon', 'Photo of the note', 'Foto des Belegs', 'Foto del albarán'],
  ['Niet overgenomen', 'Not included', 'Nicht übernommen', 'No incluido'],
  ['Bij deze leverancier staat een vaste korting ingesteld. Savour haalt die ook van deze prijzen af:', 'This supplier has a fixed discount set. Savour also takes it off these prices:', 'Bei diesem Lieferanten ist ein fester Rabatt eingestellt. Savour zieht ihn auch von diesen Preisen ab:', 'Este proveedor tiene un descuento fijo. Savour también lo resta de estos precios:'],
  ['Pagina toevoegen', 'Add page', 'Seite hinzufügen', 'Añadir página'],
  ['Bon nakijken', 'Review note', 'Beleg prüfen', 'Revisar albarán'],
  ['Aangevinkt wordt opgeslagen als nieuwe inkoopprijs; oude prijzen blijven bewaard. Waar Savour twijfelt, staat het vinkje uit.', 'Ticked lines are saved as a new purchase price; old prices are kept. Where Savour is in doubt, the tick is off.', 'Angehakte Zeilen werden als neuer Einkaufspreis gespeichert; alte Preise bleiben erhalten. Wo Savour zweifelt, ist der Haken aus.', 'Lo marcado se guarda como nuevo precio de compra; los precios antiguos se conservan. Donde Savour duda, la casilla está sin marcar.'],
  ['Datum van de bon', 'Date of the note', 'Datum des Belegs', 'Fecha del albarán'],
  ['Prijzen op deze bon', 'Prices on this note', 'Preise auf diesem Beleg', 'Precios de este albarán'],
  ['Savour vond geen datum. Zonder datum geldt de prijs vanaf vandaag.', 'Savour found no date. Without a date the price applies from today.', 'Savour hat kein Datum gefunden. Ohne Datum gilt der Preis ab heute.', 'Savour no encontró fecha. Sin fecha, el precio vale desde hoy.'],
  ['Alles zonder twijfel aanvinken', 'Tick everything without doubts', 'Alles ohne Zweifel anhaken', 'Marcar todo lo que no tiene dudas'],
  ['zelfde prijs', 'same price', 'gleicher Preis', 'mismo precio'],
  ['duurder', 'more expensive', 'teurer', 'más caro'],
  ['goedkoper', 'cheaper', 'günstiger', 'más barato'],
  ['Deze prijs heb je al opgeslagen.', 'You have already saved this price.', 'Diesen Preis hast du schon gespeichert.', 'Ya has guardado este precio.'],
  ['Je hebt al een nieuwere prijs; deze komt alleen in de geschiedenis.', 'You already have a newer price; this one only goes into the history.', 'Du hast schon einen neueren Preis; dieser kommt nur in den Verlauf.', 'Ya tienes un precio más reciente; este solo va al historial.'],
  ['Op de bon', 'On the note', 'Auf dem Beleg', 'En el albarán'],
  ['regel gelezen', 'line read', 'Zeile gelesen', 'línea leída'],
  ['regels gelezen', 'lines read', 'Zeilen gelesen', 'líneas leídas'],
  ['Schrijf de inhoud als gewicht, liters of stuks, bijvoorbeeld 6 x 1 kg.', 'Write the contents as weight, litres or pieces, for example 6 x 1 kg.', 'Schreibe den Inhalt als Gewicht, Liter oder Stück, zum Beispiel 6 x 1 kg.', 'Escribe el contenido en peso, litros o unidades, por ejemplo 6 x 1 kg.'],
  ['Vul een prijs in, bijvoorbeeld 12,50.', 'Enter a price, for example 12.50.', 'Gib einen Preis ein, zum Beispiel 12,50.', 'Introduce un precio, por ejemplo 12,50.'],
  ['Pakbon', 'Delivery note', 'Lieferschein', 'Albarán'],
  ['Aantal × prijs komt niet uit op het bedrag. Kijk de prijs na.', 'Quantity × price does not match the amount. Check the price.', 'Menge × Preis ergibt nicht den Betrag. Prüfe den Preis.', 'Cantidad × precio no coincide con el importe. Revisa el precio.'],
  ['Hoeveel zit er in één verpakking? Vul dat in, bijvoorbeeld 5 kg.', 'How much is in one pack? Fill that in, for example 5 kg.', 'Wie viel ist in einer Packung? Trage es ein, zum Beispiel 5 kg.', '¿Cuánto hay en un envase? Indícalo, por ejemplo 5 kg.'],
  ['Er staan twee maten in de naam. Kijk na wat er in de verpakking zit.', 'There are two sizes in the name. Check what is in the pack.', 'Im Namen stehen zwei Größen. Prüfe, was in der Packung ist.', 'Hay dos medidas en el nombre. Comprueba qué contiene el envase.'],
  ['Is dit de prijs per verpakking, of het bedrag van de hele regel?', 'Is this the price per pack, or the amount for the whole line?', 'Ist das der Preis pro Packung oder der Betrag der ganzen Zeile?', '¿Es el precio por envase o el importe de toda la línea?'],
  ['Er staat korting bij. Kijk na of de prijs met korting is.', 'There is a discount on this line. Check whether the price includes it.', 'Hier steht ein Rabatt. Prüfe, ob er im Preis enthalten ist.', 'Hay un descuento. Comprueba si el precio ya lo incluye.'],
  ['De naam is niet goed te lezen.', 'The name is hard to read.', 'Der Name ist nicht gut lesbar.', 'El nombre no se lee bien.'],
  ['Niet goed leesbaar op de foto. Kijk deze regel na.', 'Hard to read in the photo. Check this line.', 'Auf dem Foto nicht gut lesbar. Prüfe diese Zeile.', 'No se lee bien en la foto. Revisa esta línea.'],
  ['Deze prijs is heel anders dan je vorige. Klopt hij?', 'This price is very different from your previous one. Is it right?', 'Dieser Preis weicht stark von deinem letzten ab. Stimmt er?', 'Este precio es muy distinto del anterior. ¿Es correcto?'],
  ['prijs per kilo of liter, nagerekend op het bedrag', 'price per kilo or litre, checked against the amount', 'Preis pro Kilo oder Liter, am Betrag nachgerechnet', 'precio por kilo o litro, comprobado con el importe'],
  ['uitgerekend: bedrag gedeeld door het aantal', 'calculated: amount divided by the quantity', 'berechnet: Betrag geteilt durch die Menge', 'calculado: importe dividido por la cantidad'],
  ['korting van deze regel is eraf', 'this line’s discount has been taken off', 'Rabatt dieser Zeile ist abgezogen', 'descuento de esta línea ya restado'],
  ['statiegeld of kosten', 'deposit or charges', 'Pfand oder Kosten', 'depósito o gastos'],
  ['retour of creditregel', 'return or credit line', 'Retoure oder Gutschrift', 'devolución o abono'],
  ['gratis', 'free', 'gratis', 'gratis'],
  ['geen prijs op de bon', 'no price on the note', 'kein Preis auf dem Beleg', 'sin precio en el albarán'],
  ['Laat Savour een pakbon of factuur lezen, laad de prijslijst van je leverancier in, of vul losse prijzen in.', 'Let Savour read a delivery note or invoice, load your supplier’s price list, or enter single prices.', 'Lass Savour einen Lieferschein oder eine Rechnung lesen, lade die Preisliste deines Lieferanten oder trage einzelne Preise ein.', 'Deja que Savour lea un albarán o una factura, carga la lista de precios de tu proveedor o introduce precios sueltos.'],
  ['verpakking van je vorige bon', 'pack size from your previous note', 'Packung von deinem letzten Beleg', 'envase de tu albarán anterior'],
  ['Voeg je eerste gerecht toe.', 'Add your first dish.', 'Füge dein erstes Gericht hinzu.', 'Añade tu primer plato.'],
  ['Nieuw gerecht', 'New dish', 'Neues Gericht', 'Nuevo plato'],
  [
    'Dit gerecht uit dit menu halen? Het gerecht zelf blijft bestaan, ook bij Kostprijs.',
    'Remove this dish from this menu? The dish itself stays, also in Food cost.',
    'Dieses Gericht aus diesem Menü nehmen? Das Gericht selbst bleibt bestehen, auch im Wareneinsatz.',
    '¿Quitar este plato de este menú? El plato sigue existiendo, también en Food cost.'
  ],
  ['Uit menu halen', 'Remove from menu', 'Aus Menü nehmen', 'Quitar del menú'],
  [
    'Hoeveel gaat er op één bord? Bijvoorbeeld 1 portie, 40 ml of 120 g. Het recept levert:',
    'How much goes on one plate? For example 1 portion, 40 ml or 120 g. The recipe makes:',
    'Wie viel kommt auf einen Teller? Zum Beispiel 1 Portion, 40 ml oder 120 g. Das Rezept ergibt:',
    '¿Cuánto va en un plato? Por ejemplo 1 ración, 40 ml o 120 g. La receta rinde:'
  ],
  ['Andere partie…', 'Other section…', 'Anderer Posten…', 'Otra partida…'],
  ['Geen partie', 'No section', 'Kein Posten', 'Sin partida'],
  [
    'Naam van de partie, bijvoorbeeld Garde, Saucier of Patisserie',
    'Name of the section, for example Garde manger, Saucier or Pastry',
    'Name des Postens, zum Beispiel Garde-manger, Saucier oder Patisserie',
    'Nombre de la partida, por ejemplo Cuarto frío, Salsero o Pastelería'
  ],
  ['Welke partie maakt dit?', 'Which section makes this?', 'Welcher Posten macht das?', '¿Qué partida prepara esto?'],
  ['Mep-lijsten klaar', 'Prep lists ready', 'MEP-Listen fertig', 'Listas de MEP listas'],
  ['Openen', 'Open', 'Öffnen', 'Abrir'],
  ['Niet nu', 'Not now', 'Nicht jetzt', 'Ahora no'],
  [
    'In welk menu staat dit gerecht?',
    'Which menu is this dish on?',
    'Auf welchem Menü steht dieses Gericht?',
    '¿En qué menú está este plato?'
  ],
  ['Nog in geen menu', 'Not on a menu yet', 'Noch in keinem Menü', 'Aún en ningún menú'],
  [
    'Gerechten en componenten, en daaruit je mep-lijsten.',
    'Dishes and components, and your prep lists from them.',
    'Gerichte und Komponenten, und daraus deine MEP-Listen.',
    'Platos y componentes, y de ahí tus listas de MEP.'
  ],
  [
    'Je menu met gerechten en componenten, en daaruit je mep-lijsten.',
    'Your menu with dishes and components, and your prep lists from it.',
    'Dein Menü mit Gerichten und Komponenten, und daraus deine MEP-Listen.',
    'Tu menú con platos y componentes, y de ahí tus listas de MEP.'
  ],
  [
    'component heeft nog geen partie. Voor welke partie is het?',
    'component has no section yet. Which section is it for?',
    'Komponente hat noch keinen Posten. Für welchen Posten ist sie?',
    'componente aún no tiene partida. ¿Para qué partida es?'
  ],
  [
    'componenten hebben nog geen partie. Voor welke partie zijn ze?',
    'components have no section yet. Which section are they for?',
    'Komponenten haben noch keinen Posten. Für welchen Posten sind sie?',
    'componentes aún no tienen partida. ¿Para qué partida son?'
  ],
  [
    'onderdeel toegevoegd; wat er al stond, bleef staan.',
    'item added; what was already there stayed.',
    'Teil hinzugefügt; was schon da war, bleibt stehen.',
    'elemento añadido; lo que ya estaba se ha quedado.'
  ],
  [
    'onderdelen toegevoegd; wat er al stond, bleef staan.',
    'items added; what was already there stayed.',
    'Teile hinzugefügt; was schon da war, bleibt stehen.',
    'elementos añadidos; lo que ya estaba se ha quedado.'
  ],
  // ---- Foodcost: gerecht met live berekening en menu engineering (2026-12-18) ----
  ['Gerecht of basisrecept', 'Dish or base recipe', 'Gericht oder Grundrezept', 'Plato o receta base'],
  [
    'Een gerecht reken je per portie. Een basisrecept, zoals een saus of fond, reken je per kilo, liter of stuk, zodat je het in je gerechten kunt gebruiken.',
    'You calculate a dish per portion. A base recipe, such as a sauce or stock, you calculate per kilo, litre or piece, so you can use it in your dishes.',
    'Ein Gericht berechnest du pro Portion. Ein Grundrezept, etwa eine Sauce oder ein Fond, berechnest du pro Kilo, Liter oder Stück, damit du es in deinen Gerichten verwenden kannst.',
    'Un plato se calcula por ración. Una receta base, como una salsa o un fondo, se calcula por kilo, litro o unidad, para poder usarla en tus platos.'
  ],
  [
    'Hier zie je meteen de kostprijs, de verkoopprijs met en zonder btw, je foodcost en je marge. Met het slotje kies je zelf een prijs.',
    'Here you instantly see the cost price, the selling price with and without VAT, your food cost and your margin. Use the lock to set your own price.',
    'Hier siehst du sofort den Selbstkostenpreis, den Verkaufspreis mit und ohne MwSt., deinen Wareneinsatz und deine Marge. Mit dem Schloss legst du selbst einen Preis fest.',
    'Aquí ves al instante el coste, el precio de venta con y sin IVA, tu food cost y tu margen. Con el candado eliges tu propio precio.'
  ],
  ['Live berekening', 'Live calculation', 'Live-Berechnung', 'Cálculo en directo'],
  [
    'Nog niet compleet: een onderdeel mist een prijs.',
    'Not complete yet: a component has no price.',
    'Noch nicht vollständig: einem Bestandteil fehlt ein Preis.',
    'Aún incompleto: a un componente le falta el precio.'
  ],
  ['Verkoopprijs zonder btw', 'Selling price excl. VAT', 'Verkaufspreis ohne MwSt.', 'Precio de venta sin IVA'],
  ['Verkoopprijs met btw', 'Selling price incl. VAT', 'Verkaufspreis inkl. MwSt.', 'Precio de venta con IVA'],
  ['Weer uitrekenen', 'Calculate again', 'Wieder berechnen', 'Volver a calcular'],
  ['Zelf een prijs kiezen', 'Choose your own price', 'Eigenen Preis wählen', 'Elegir tu propio precio'],
  ['Eigen', 'Own', 'Eigener', 'Propio'],
  ['Auto', 'Auto', 'Auto', 'Auto'],
  [
    'Je eigen kaartprijs. Tik op het slotje om weer uit te rekenen.',
    'Your own menu price. Tap the lock to calculate again.',
    'Dein eigener Kartenpreis. Tippe auf das Schloss, um wieder zu berechnen.',
    'Tu propio precio de carta. Toca el candado para volver a calcular.'
  ],
  [
    'Uitgerekend met je doel-foodcost. Tik op het slotje om zelf een prijs te kiezen.',
    'Calculated with your target food cost. Tap the lock to choose your own price.',
    'Berechnet mit deinem Ziel-Wareneinsatz. Tippe auf das Schloss, um selbst einen Preis zu wählen.',
    'Calculado con tu food cost objetivo. Toca el candado para elegir tu propio precio.'
  ],
  ['Binnen je doel', 'Within your target', 'Innerhalb deines Ziels', 'Dentro de tu objetivo'],
  ['Boven je doel', 'Above your target', 'Über deinem Ziel', 'Por encima de tu objetivo'],
  [
    'Afgeronde prijzen met btw',
    'Rounded prices incl. VAT',
    'Gerundete Preise inkl. MwSt.',
    'Precios redondeados con IVA'
  ],
  [
    'Voeg eerst onderdelen met een prijs toe.',
    'First add components with a price.',
    'Füge zuerst Bestandteile mit Preis hinzu.',
    'Primero añade componentes con precio.'
  ],
  ['Foodcost van de verkoop', 'Food cost of sales', 'Wareneinsatz der Verkäufe', 'Food cost de las ventas'],
  ['Gemiddelde foodcost', 'Average food cost', 'Durchschnittlicher Wareneinsatz', 'Food cost medio'],
  ['Omzet zonder btw', 'Revenue excl. VAT', 'Umsatz ohne MwSt.', 'Facturación sin IVA'],
  ['Marge van de verkoop', 'Margin on sales', 'Marge der Verkäufe', 'Margen de las ventas'],
  ['Menu engineering', 'Menu engineering', 'Menu Engineering', 'Ingeniería de menús'],
  ['Populariteit', 'Popularity', 'Beliebtheit', 'Popularidad'],
  // ---- Rondleidingen per scherm (2026-12-17) ----
  ['Vorige', 'Back', 'Zurück', 'Anterior'],
  ['Rondleiding bekijken', 'Take the tour', 'Rundgang ansehen', 'Ver el recorrido'],
  [
    'Welkom in je receptenbibliotheek',
    'Welcome to your recipe library',
    'Willkommen in deiner Rezeptbibliothek',
    'Bienvenido a tu biblioteca de recetas'
  ],
  [
    'Hier staan al je eigen recepten. In een minuut zie je wat je hier allemaal kunt. Je kunt altijd overslaan.',
    'All your own recipes are here. In a minute you’ll see everything you can do. You can skip at any time.',
    'Hier stehen alle deine eigenen Rezepte. In einer Minute siehst du, was du hier alles tun kannst. Du kannst jederzeit überspringen.',
    'Aquí están todas tus recetas. En un minuto verás todo lo que puedes hacer. Puedes saltarlo cuando quieras.'
  ],
  [
    'Zoek op receptnaam, ingrediënt, component of techniek. Zo vind je ook het recept waar die ene saus in zit.',
    'Search by recipe name, ingredient, component or technique. That way you also find the recipe that uses that one sauce.',
    'Suche nach Rezeptname, Zutat, Komponente oder Technik. So findest du auch das Rezept, in dem diese eine Sauce steckt.',
    'Busca por nombre de receta, ingrediente, componente o técnica. Así encuentras también la receta que lleva esa salsa.'
  ],
  [
    'Zet je recepten erin vanuit Word, PDF, Excel, een webpagina of een foto van een kladje, of typ er zelf een. Savour leest het en jij controleert alles voordat het wordt opgeslagen.',
    'Add your recipes from Word, PDF, Excel, a web page or a photo of a handwritten note, or type one yourself. Savour reads it and you check everything before it is saved.',
    'Füge deine Rezepte aus Word, PDF, Excel, einer Webseite oder einem Foto einer Notiz hinzu, oder tippe selbst eins ein. Savour liest es, und du prüfst alles, bevor es gespeichert wird.',
    'Añade tus recetas desde Word, PDF, Excel, una página web o una foto de una nota, o escribe una tú mismo. Savour la lee y tú lo revisas todo antes de guardarla.'
  ],
  ['Op beginletter', 'By first letter', 'Nach Anfangsbuchstabe', 'Por letra inicial'],
  [
    'Met de letters spring je meteen naar recepten die met die letter beginnen.',
    'Use the letters to jump straight to recipes that start with that letter.',
    'Mit den Buchstaben springst du direkt zu Rezepten, die mit diesem Buchstaben beginnen.',
    'Con las letras saltas directamente a las recetas que empiezan por esa letra.'
  ],
  ['Categorieën en mappen', 'Categories and folders', 'Kategorien und Ordner', 'Categorías y carpetas'],
  [
    'Toon alleen één soort recept, zoals sauzen of desserts, of open een map. Met “Categorieën aanpassen” maak je je eigen indeling.',
    'Show only one kind of recipe, such as sauces or desserts, or open a folder. With “Edit categories” you make your own layout.',
    'Zeige nur eine Art von Rezept, etwa Saucen oder Desserts, oder öffne einen Ordner. Mit „Kategorien anpassen“ legst du deine eigene Einteilung fest.',
    'Muestra solo un tipo de receta, como salsas o postres, o abre una carpeta. Con «Editar categorías» creas tu propia organización.'
  ],
  ['Je recepten', 'Your recipes', 'Deine Rezepte', 'Tus recetas'],
  [
    'Tik op een recept om het te openen: kookmodus, omrekenen, printen en delen. Met het sterretje zet je het bij je favorieten.',
    'Tap a recipe to open it: cooking mode, scaling, printing and sharing. The star adds it to your favourites.',
    'Tippe auf ein Rezept, um es zu öffnen: Kochmodus, Umrechnen, Drucken und Teilen. Mit dem Stern kommt es zu deinen Favoriten.',
    'Toca una receta para abrirla: modo cocina, escalar, imprimir y compartir. Con la estrella la añades a tus favoritos.'
  ],
  [
    'Orden recepten in mappen per partie, menu of seizoen. Een recept kan in meer mappen staan.',
    'Sort recipes into folders by section, menu or season. A recipe can be in more than one folder.',
    'Ordne Rezepte in Ordnern nach Posten, Menü oder Saison. Ein Rezept kann in mehreren Ordnern stehen.',
    'Ordena las recetas en carpetas por partida, menú o temporada. Una receta puede estar en varias carpetas.'
  ],
  [
    'Deel een receptenboek met je brigade. Iedereen kookt van dezelfde versie, op de eigen telefoon.',
    'Share a recipe book with your brigade. Everyone cooks from the same version, on their own phone.',
    'Teile ein Rezeptbuch mit deiner Brigade. Alle kochen nach derselben Version, auf dem eigenen Handy.',
    'Comparte un recetario con tu brigada. Todos cocinan con la misma versión, en su propio móvil.'
  ],
  [
    'Mep-lijsten per post, allergenen per recept en de foodcost van je gerechten.',
    'Prep lists per section, allergens per recipe and the food cost of your dishes.',
    'MEP-Listen pro Posten, Allergene pro Rezept und der Wareneinsatz deiner Gerichte.',
    'Listas MEP por partida, alérgenos por receta y el food cost de tus platos.'
  ],
  [
    'Je account, Savour Pro, instellingen, taal en licht of donker. Uitleg nodig? Op elk scherm staat naast de titel een i-knopje, met daarin ook deze rondleiding.',
    'Your account, Savour Pro, settings, language and light or dark. Need help? Every screen has an i button next to the title, which also contains this tour.',
    'Dein Konto, Savour Pro, Einstellungen, Sprache und hell oder dunkel. Brauchst du Hilfe? Auf jedem Bildschirm steht neben dem Titel ein i-Knopf, dort findest du auch diesen Rundgang.',
    'Tu cuenta, Savour Pro, ajustes, idioma y claro u oscuro. ¿Necesitas ayuda? En cada pantalla hay un botón i junto al título, con este recorrido incluido.'
  ],
  ['Je recept', 'Your recipe', 'Dein Rezept', 'Tu receta'],
  [
    'Het recept staat er precies zoals jij het hebt ingevoerd. Hier zie je de opbrengst en hoeveel ingrediënten en stappen het heeft.',
    'The recipe is exactly as you entered it. Here you see the yield and how many ingredients and steps it has.',
    'Das Rezept steht genau so da, wie du es eingegeben hast. Hier siehst du die Ausbeute und wie viele Zutaten und Schritte es hat.',
    'La receta está exactamente como la introdujiste. Aquí ves el rendimiento y cuántos ingredientes y pasos tiene.'
  ],
  [
    'Grote letters en het scherm blijft aan. Handig met natte handen in de keuken.',
    'Large text and the screen stays on. Handy with wet hands in the kitchen.',
    'Große Schrift, und der Bildschirm bleibt an. Praktisch mit nassen Händen in der Küche.',
    'Letra grande y la pantalla se mantiene encendida. Práctico con las manos mojadas en la cocina.'
  ],
  [
    'Kies ½×, 2×, 5× of 10×, typ een eigen factor, of reken om naar het aantal porties of de hoeveelheid van één ingrediënt die je hebt. Het origineel blijft altijd bewaard.',
    'Choose ½×, 2×, 5× or 10×, type your own factor, or scale to a number of portions or to the amount of one ingredient you have. The original is always kept.',
    'Wähle ½×, 2×, 5× oder 10×, tippe einen eigenen Faktor ein oder rechne auf die Portionenzahl oder die Menge einer Zutat um, die du hast. Das Original bleibt immer erhalten.',
    'Elige ½×, 2×, 5× o 10×, escribe tu propio factor o escala al número de raciones o a la cantidad de un ingrediente que tienes. El original siempre se conserva.'
  ],
  [
    'Vink af wat je klaar hebt staan. De hoeveelheden rekenen mee als je omrekent.',
    'Tick off what you have ready. The quantities change along when you scale.',
    'Hake ab, was du bereitstehen hast. Die Mengen rechnen beim Umrechnen mit.',
    'Marca lo que ya tienes listo. Las cantidades cambian al escalar.'
  ],
  [
    'Bewerken, printen en delen',
    'Edit, print and share',
    'Bearbeiten, drucken und teilen',
    'Editar, imprimir y compartir'
  ],
  [
    'Pas het recept aan, print het netjes op A4 of deel een link, ook met iemand zonder account.',
    'Edit the recipe, print it neatly on A4 or share a link, also with someone without an account.',
    'Passe das Rezept an, drucke es sauber auf A4 oder teile einen Link, auch mit jemandem ohne Konto.',
    'Edita la receta, imprímela bien en A4 o comparte un enlace, también con alguien sin cuenta.'
  ],
  [
    'Onder deze knop zet je het recept in een map, maak je een kopie of verwijder je het.',
    'Under this button you put the recipe in a folder, make a copy or delete it.',
    'Unter diesem Knopf legst du das Rezept in einen Ordner, machst eine Kopie oder löschst es.',
    'Con este botón pones la receta en una carpeta, haces una copia o la eliminas.'
  ],
  [
    'Kies importeren of zelf invoeren. Importeren kan uit Word, PDF, Excel, tekst, een webpagina of een andere recepten-app; met Pro ook uit foto’s van kladjes.',
    'Choose import or enter it yourself. You can import from Word, PDF, Excel, text, a web page or another recipe app; with Pro also from photos of notes.',
    'Wähle Importieren oder selbst eingeben. Importieren geht aus Word, PDF, Excel, Text, einer Webseite oder einer anderen Rezept-App; mit Pro auch aus Fotos von Notizen.',
    'Elige importar o introducirla tú. Puedes importar desde Word, PDF, Excel, texto, una página web u otra app de recetas; con Pro también desde fotos de notas.'
  ],
  ['Jij controleert alles', 'You check everything', 'Du prüfst alles', 'Tú lo revisas todo'],
  [
    'De Savour-lezer zet ingrediënten en bereiding op de goede plek. Je ziet elk recept eerst in een controlescherm: wat twijfel geeft is gemarkeerd, en pas als jij akkoord geeft wordt het opgeslagen.',
    'The Savour reader puts ingredients and method in the right place. You first see each recipe in a review screen: anything doubtful is marked, and it is only saved once you approve.',
    'Der Savour-Leser setzt Zutaten und Zubereitung an die richtige Stelle. Du siehst jedes Rezept zuerst in einem Prüfbildschirm: Unsicheres ist markiert, und gespeichert wird erst, wenn du zustimmst.',
    'El lector de Savour pone ingredientes y elaboración en su sitio. Primero ves cada receta en una pantalla de revisión: lo dudoso está marcado y solo se guarda cuando tú das el visto bueno.'
  ],
  ['Veel tegelijk', 'Many at once', 'Viele auf einmal', 'Muchas a la vez'],
  [
    'Kies meerdere bestanden of een hele map tegelijk. Honderden recepten zijn zo binnen.',
    'Choose several files or a whole folder at once. Hundreds of recipes are in quickly.',
    'Wähle mehrere Dateien oder einen ganzen Ordner auf einmal. Hunderte Rezepte sind so schnell drin.',
    'Elige varios archivos o una carpeta entera a la vez. Cientos de recetas entran enseguida.'
  ],
  ['Een map maken', 'Create a folder', 'Einen Ordner anlegen', 'Crear una carpeta'],
  [
    'Maak een map per partie, menu of seizoen, precies zoals jouw keuken werkt.',
    'Create a folder per section, menu or season, just the way your kitchen works.',
    'Lege einen Ordner pro Posten, Menü oder Saison an, genau so, wie deine Küche arbeitet.',
    'Crea una carpeta por partida, menú o temporada, tal como trabaja tu cocina.'
  ],
  ['Je mappen', 'Your folders', 'Deine Ordner', 'Tus carpetas'],
  [
    'Open een map om recepten toe te voegen of te verwijderen. Een recept kan in meer mappen staan; het blijft één recept.',
    'Open a folder to add or remove recipes. A recipe can be in more than one folder; it stays one recipe.',
    'Öffne einen Ordner, um Rezepte hinzuzufügen oder zu entfernen. Ein Rezept kann in mehreren Ordnern stehen; es bleibt ein Rezept.',
    'Abre una carpeta para añadir o quitar recetas. Una receta puede estar en varias carpetas; sigue siendo una sola receta.'
  ],
  ['Je keukenteam', 'Your kitchen team', 'Dein Küchenteam', 'Tu equipo de cocina'],
  [
    'Eén receptenboek voor de hele brigade. Past iemand een recept aan, dan ziet iedereen dat meteen.',
    'One recipe book for the whole brigade. If someone edits a recipe, everyone sees it straight away.',
    'Ein Rezeptbuch für die ganze Brigade. Passt jemand ein Rezept an, sehen es alle sofort.',
    'Un recetario para toda la brigada. Si alguien cambia una receta, todos lo ven al instante.'
  ],
  [
    'Nodig collega’s uit en kies hun rol: sous-chef beheert mee, kok voegt toe en bewerkt, werkvloer bekijkt alleen.',
    'Invite colleagues and choose their role: sous-chef helps manage, cook adds and edits, floor staff only view.',
    'Lade Kollegen ein und wähle ihre Rolle: Sous-Chef verwaltet mit, Koch fügt hinzu und bearbeitet, Mitarbeiter sehen nur.',
    'Invita a compañeros y elige su rol: el sous-chef gestiona contigo, el cocinero añade y edita, el personal solo consulta.'
  ],
  [
    'Recepten in het team zetten',
    'Adding recipes to the team',
    'Rezepte ins Team stellen',
    'Poner recetas en el equipo'
  ],
  [
    'Zet je eigen recepten in het team. Ze blijven gekoppeld: pas je je eigen recept aan, dan verandert het teamrecept mee.',
    'Put your own recipes in the team. They stay linked: if you edit your own recipe, the team recipe changes too.',
    'Stelle deine eigenen Rezepte ins Team. Sie bleiben verknüpft: Änderst du dein eigenes Rezept, ändert sich das Teamrezept mit.',
    'Pon tus propias recetas en el equipo. Siguen vinculadas: si cambias tu receta, la del equipo cambia también.'
  ],
  [
    'Receptenbibliotheek van het team',
    'The team’s recipe library',
    'Rezeptbibliothek des Teams',
    'Biblioteca de recetas del equipo'
  ],
  [
    'Alle recepten van het team, met zoeken. Een recept openen werkt hetzelfde als in je eigen bibliotheek.',
    'All the team’s recipes, with search. Opening a recipe works the same as in your own library.',
    'Alle Rezepte des Teams, mit Suche. Ein Rezept öffnen funktioniert wie in deiner eigenen Bibliothek.',
    'Todas las recetas del equipo, con búsqueda. Abrir una receta funciona igual que en tu biblioteca.'
  ],
  ['Mappen in het team', 'Folders in the team', 'Ordner im Team', 'Carpetas del equipo'],
  [
    'Orden de teamrecepten in mappen, bijvoorbeeld per partie of per menukaart.',
    'Sort the team recipes into folders, for example per section or per menu.',
    'Ordne die Teamrezepte in Ordnern, zum Beispiel pro Posten oder pro Karte.',
    'Ordena las recetas del equipo en carpetas, por ejemplo por partida o por carta.'
  ],
  ['Mep-lijsten van het team', 'The team’s prep lists', 'MEP-Listen des Teams', 'Listas MEP del equipo'],
  [
    'Elke post zijn eigen mep-lijst. Wat iemand afvinkt, zien de anderen meteen.',
    'Each section its own prep list. What someone ticks off, the others see straight away.',
    'Jeder Posten seine eigene MEP-Liste. Was jemand abhakt, sehen die anderen sofort.',
    'Cada partida su propia lista MEP. Lo que alguien marca, los demás lo ven al instante.'
  ],
  ['Als medewerker bekijken', 'View as staff', 'Als Mitarbeiter ansehen', 'Ver como empleado'],
  [
    'Zie het team zoals een medewerker het ziet, zonder iets aan te passen.',
    'See the team the way a staff member sees it, without changing anything.',
    'Sieh das Team so, wie ein Mitarbeiter es sieht, ohne etwas zu ändern.',
    'Ve el equipo como lo ve un empleado, sin cambiar nada.'
  ],
  [
    'Print de recepten van het team, bijvoorbeeld als map voor op de pass.',
    'Print the team’s recipes, for example as a binder for the pass.',
    'Drucke die Rezepte des Teams, zum Beispiel als Mappe für den Pass.',
    'Imprime las recetas del equipo, por ejemplo como carpeta para el pase.'
  ],
  [
    'Naam, foto en categorieën van het team.',
    'The team’s name, photo and categories.',
    'Name, Foto und Kategorien des Teams.',
    'Nombre, foto y categorías del equipo.'
  ],
  [
    'Per post een lijst met alles wat vandaag klaar moet staan: per kaart, met kopjes en onderdelen. Iedereen vinkt af op de eigen telefoon.',
    'Per section a list of everything that has to be ready today: per menu, with headings and items. Everyone ticks off on their own phone.',
    'Pro Posten eine Liste mit allem, was heute bereitstehen muss: pro Karte, mit Überschriften und Positionen. Alle haken auf dem eigenen Handy ab.',
    'Por partida, una lista con todo lo que debe estar listo hoy: por carta, con apartados y elementos. Todos marcan en su propio móvil.'
  ],
  [
    'Begin een lijst voor een post, zelf of voor je keukenteam.',
    'Start a list for a section, for yourself or for your kitchen team.',
    'Beginne eine Liste für einen Posten, für dich oder dein Küchenteam.',
    'Empieza una lista para una partida, para ti o para tu equipo de cocina.'
  ],
  [
    'Heb je al een mep-lijst in Excel, Word of op papier? Savour leest hem in en jij keurt alles goed voordat hij wordt opgeslagen.',
    'Already have a prep list in Excel, Word or on paper? Savour reads it in and you approve everything before it is saved.',
    'Hast du schon eine MEP-Liste in Excel, Word oder auf Papier? Savour liest sie ein, und du bestätigst alles, bevor sie gespeichert wird.',
    '¿Ya tienes una lista MEP en Excel, Word o papel? Savour la lee y tú lo apruebas todo antes de guardarla.'
  ],
  ['Je lijsten', 'Your lists', 'Deine Listen', 'Tus listas'],
  [
    'Open een lijst om af te vinken, te bewerken of te printen. Lijsten van je keukenteam staan eronder.',
    'Open a list to tick off, edit or print. Your kitchen team’s lists are below.',
    'Öffne eine Liste zum Abhaken, Bearbeiten oder Drucken. Die Listen deines Küchenteams stehen darunter.',
    'Abre una lista para marcar, editar o imprimir. Las de tu equipo están debajo.'
  ],
  ['Lijst en Bewerken', 'List and Edit', 'Liste und Bearbeiten', 'Lista y Editar'],
  [
    'In Lijst vink je af. In Bewerken voeg je kaarten, kopjes en onderdelen toe en zet je ze in de goede volgorde.',
    'In List you tick off. In Edit you add menus, headings and items and put them in the right order.',
    'In Liste hakst du ab. In Bearbeiten fügst du Karten, Überschriften und Positionen hinzu und bringst sie in die richtige Reihenfolge.',
    'En Lista marcas. En Editar añades cartas, apartados y elementos y los ordenas.'
  ],
  ['Couverts', 'Covers', 'Gedecke', 'Cubiertos'],
  [
    'Vul per kaart het aantal couverts in. Zo weet iedereen hoeveel er vandaag nodig is.',
    'Enter the number of covers per menu. That way everyone knows how much is needed today.',
    'Trage pro Karte die Anzahl der Gedecke ein. So weiß jeder, wie viel heute gebraucht wird.',
    'Indica el número de cubiertos por carta. Así todos saben cuánto hace falta hoy.'
  ],
  ['Afvinken', 'Ticking off', 'Abhaken', 'Marcar'],
  [
    'Tik een onderdeel aan als het klaar is. Je collega’s zien het meteen, ook als je even geen internet hebt: Savour stuurt het later door.',
    'Tap an item when it is done. Your colleagues see it straight away, even if you are briefly offline: Savour sends it on later.',
    'Tippe eine Position an, wenn sie fertig ist. Deine Kollegen sehen es sofort, auch wenn du kurz kein Internet hast: Savour schickt es später nach.',
    'Toca un elemento cuando esté listo. Tus compañeros lo ven al instante, incluso si te quedas sin internet un momento: Savour lo envía después.'
  ],
  [
    'Verberg wat al klaar is, zodat je alleen ziet wat nog gedaan moet worden.',
    'Hide what is already done, so you only see what still needs doing.',
    'Blende aus, was schon fertig ist, damit du nur siehst, was noch zu tun ist.',
    'Oculta lo que ya está listo para ver solo lo que falta.'
  ],
  ['Kookmodus en printen', 'Cooking mode and printing', 'Kochmodus und Drucken', 'Modo cocina e imprimir'],
  [
    'Kookmodus geeft grote letters en houdt het scherm aan. Printen zet de hele lijst op één A4.',
    'Cooking mode gives large text and keeps the screen on. Printing puts the whole list on one A4.',
    'Der Kochmodus zeigt große Schrift und hält den Bildschirm an. Drucken bringt die ganze Liste auf ein A4.',
    'El modo cocina usa letra grande y mantiene la pantalla encendida. Imprimir pone toda la lista en un A4.'
  ],
  [
    'Maak de lijst leeg voor een nieuwe dag, geef hem een andere naam, maak een kopie of archiveer hem.',
    'Clear the list for a new day, rename it, make a copy or archive it.',
    'Leere die Liste für einen neuen Tag, benenne sie um, erstelle eine Kopie oder archiviere sie.',
    'Vacía la lista para un nuevo día, cámbiale el nombre, haz una copia o archívala.'
  ],
  [
    'Savour herkent per recept de allergenen uit de ingrediënten. Jij kijkt ze na en vult aan waar nodig.',
    'Savour recognises the allergens of each recipe from its ingredients. You check them and add to them where needed.',
    'Savour erkennt pro Rezept die Allergene aus den Zutaten. Du prüfst sie und ergänzt, wo nötig.',
    'Savour reconoce los alérgenos de cada receta a partir de sus ingredientes. Tú los revisas y completas cuando haga falta.'
  ],
  [
    'Nakijken, ingrediënten en allergenen',
    'Review, ingredients and allergens',
    'Prüfen, Zutaten und Allergene',
    'Revisar, ingredientes y alérgenos'
  ],
  [
    'Onder Nakijken staat wat Savour niet zeker weet. Bij Ingrediënten leg je per product de allergenen vast; dat geldt dan voor al je recepten.',
    'Review shows what Savour is not sure about. Under Ingredients you set the allergens per product; that then applies to all your recipes.',
    'Unter Prüfen steht, was Savour nicht sicher weiß. Bei Zutaten legst du die Allergene pro Produkt fest; das gilt dann für alle deine Rezepte.',
    'En Revisar está lo que Savour no sabe con seguridad. En Ingredientes fijas los alérgenos por producto; eso vale para todas tus recetas.'
  ],
  ['Zoeken en toevoegen', 'Search and add', 'Suchen und hinzufügen', 'Buscar y añadir'],
  [
    'Zoek een ingrediënt of voeg er een toe, bijvoorbeeld een eigen product van je leverancier.',
    'Search for an ingredient or add one, for example a product from your supplier.',
    'Suche eine Zutat oder füge eine hinzu, zum Beispiel ein Produkt deines Lieferanten.',
    'Busca un ingrediente o añade uno, por ejemplo un producto de tu proveedor.'
  ],
  [
    'Reken uit wat een gerecht kost, wat je ervoor moet vragen en wat je eraan overhoudt. Jouw prijzen zie alleen jij.',
    'Work out what a dish costs, what to charge for it and what you keep. Only you see your prices.',
    'Rechne aus, was ein Gericht kostet, was du dafür verlangen solltest und was dir bleibt. Deine Preise siehst nur du.',
    'Calcula cuánto cuesta un plato, cuánto cobrar y cuánto te queda. Solo tú ves tus precios.'
  ],
  ['Tabbladen', 'Tabs', 'Registerkarten', 'Pestañas'],
  [
    'Begin met Snel rekenen: vul de ingrediënten en hun inkoopprijs in en je ziet meteen wat een portie kost.',
    'Start with Quick calculation: enter the ingredients and their purchase price and you see straight away what a portion costs.',
    'Beginne mit Schnell rechnen: Gib die Zutaten und ihren Einkaufspreis ein, und du siehst sofort, was eine Portion kostet.',
    'Empieza con Cálculo rápido: introduce los ingredientes y su precio de compra y verás al instante cuánto cuesta una ración.'
  ],
  [
    'Je account, Savour Pro, het logo op je prints, de weergave, het menu, categorieën en het opschonen van dubbele recepten.',
    'Your account, Savour Pro, the logo on your prints, display, the menu, categories and cleaning up duplicate recipes.',
    'Dein Konto, Savour Pro, das Logo auf deinen Ausdrucken, die Ansicht, das Menü, Kategorien und das Aufräumen doppelter Rezepte.',
    'Tu cuenta, Savour Pro, el logo en tus impresiones, la vista, el menú, las categorías y la limpieza de recetas duplicadas.'
  ],
  // ---- Rondleiding: naam van de zaak als lead (2026-12-14) ----
  [
    'Vul je bij de rondleiding de naam van je zaak in, dan bewaren we die naam en de taal van de rondleiding, zodat we weten welke zaken Savour bekijken. We vragen daarbij geen e-mailadres of andere gegevens. Wil je dat we de naam weghalen, mail dan naar contact@savour.page.',
    'If you enter the name of your business in the tour, we keep that name and the language of the tour, so we know which businesses look at Savour. We don’t ask for an email address or any other details. If you want us to remove the name, email contact@savour.page.',
    'Wenn du beim Rundgang den Namen deines Betriebs eingibst, speichern wir diesen Namen und die Sprache des Rundgangs, damit wir wissen, welche Betriebe sich Savour ansehen. Wir fragen dabei keine E-Mail-Adresse und keine anderen Daten ab. Wenn wir den Namen entfernen sollen, schreib an contact@savour.page.',
    'Si escribes el nombre de tu negocio en el recorrido, guardamos ese nombre y el idioma del recorrido, para saber qué negocios ven Savour. No pedimos correo electrónico ni otros datos. Si quieres que borremos el nombre, escribe a contact@savour.page.'
  ],
  [
    'Laatst bijgewerkt: 14 december 2026.',
    'Last updated: 14 December 2026.',
    'Zuletzt aktualisiert: 14. Dezember 2026.',
    'Última actualización: 14 de diciembre de 2026.'
  ],
  // ---- Gevonden bij de rondleiding in vijf talen (2026-12-13) ----
  ['＋ Nieuwe mep-lijst', '＋ New prep list', '＋ Neue MEP-Liste', '＋ Nueva lista MEP'],
  ['＋ Medewerker aanmaken', '＋ Create staff member', '＋ Mitarbeiter anlegen', '＋ Crear empleado'],
  ['Log in', 'Log in', 'Anmelden', 'Iniciar sesión'],
  // ---- Melding bij een mislukte betaling (2026-12-10) ----
  [
    'Je betaling voor Savour Pro is niet gelukt',
    'Your payment for Savour Pro did not go through',
    'Deine Zahlung für Savour Pro hat nicht geklappt',
    'Tu pago de Savour Pro no se ha completado'
  ],
  [
    'Betaal vandaag nog, anders gaat Savour Pro op pauze tot de betaling rond is.',
    'Please pay today, otherwise Savour Pro will be paused until the payment is complete.',
    'Bitte bezahle noch heute, sonst wird Savour Pro pausiert, bis die Zahlung erledigt ist.',
    'Paga hoy mismo; si no, Savour Pro quedará en pausa hasta que se complete el pago.'
  ],
  [
    'Betaal binnen 1 dag, anders gaat Savour Pro op pauze tot de betaling rond is.',
    'Please pay within 1 day, otherwise Savour Pro will be paused until the payment is complete.',
    'Bitte bezahle innerhalb von 1 Tag, sonst wird Savour Pro pausiert, bis die Zahlung erledigt ist.',
    'Paga en el plazo de 1 día; si no, Savour Pro quedará en pausa hasta que se complete el pago.'
  ],
  [
    '^Betaal binnen (\\d+) dagen, anders gaat Savour Pro op pauze tot de betaling rond is\\.$',
    'Please pay within $1 days, otherwise Savour Pro will be paused until the payment is complete.',
    'Bitte bezahle innerhalb von $1 Tagen, sonst wird Savour Pro pausiert, bis die Zahlung erledigt ist.',
    'Paga en un plazo de $1 días; si no, Savour Pro quedará en pausa hasta que se complete el pago.'
  ],
  [
    'Op pauze zijn alleen je eerste 100 recepten open; de rest staat op slot, maar blijft bewaard.',
    'While paused, only your first 100 recipes are open; the rest is locked but kept.',
    'Während der Pause sind nur deine ersten 100 Rezepte offen; der Rest ist gesperrt, bleibt aber gespeichert.',
    'En pausa, solo tus primeras 100 recetas están abiertas; el resto queda bloqueado, pero se conserva.'
  ],
  [
    'Je eerste 100 recepten zijn open, de rest staat op slot.',
    'Your first 100 recipes are open, the rest is locked.',
    'Deine ersten 100 Rezepte sind offen, der Rest ist gesperrt.',
    'Tus primeras 100 recetas están abiertas, el resto está bloqueado.'
  ],
  [
    'Zodra je betaalt, staat Savour Pro meteen weer aan en zijn al je recepten weer open.',
    'As soon as you pay, Savour Pro is switched back on right away and all your recipes are open again.',
    'Sobald du bezahlst, ist Savour Pro sofort wieder aktiv und alle deine Rezepte sind wieder offen.',
    'En cuanto pagues, Savour Pro se reactiva al instante y todas tus recetas vuelven a estar abiertas.'
  ],
  [
    'Je betaling is nog niet binnen.',
    'Your payment has not come in yet.',
    'Deine Zahlung ist noch nicht eingegangen.',
    'Tu pago aún no ha llegado.'
  ],
  ['Op slot', 'Locked', 'Gesperrt', 'Bloqueada'],
  ['Dit recept staat op slot', 'This recipe is locked', 'Dieses Rezept ist gesperrt', 'Esta receta está bloqueada'],
  [
    'Zonder Savour Pro zijn je eerste 100 recepten open. De rest blijft bewaard en gaat meteen weer open met Savour Pro.',
    'Without Savour Pro, your first 100 recipes are open. The rest is kept and opens again right away with Savour Pro.',
    'Ohne Savour Pro sind deine ersten 100 Rezepte offen. Der Rest bleibt gespeichert und ist mit Savour Pro sofort wieder offen.',
    'Sin Savour Pro, tus primeras 100 recetas están abiertas. El resto se conserva y vuelve a abrirse al instante con Savour Pro.'
  ],
  ['Klik hier om te betalen', 'Click here to pay', 'Hier klicken zum Bezahlen', 'Haz clic aquí para pagar'],
  ['Savour Pro staat op pauze', 'Savour Pro is paused', 'Savour Pro ist pausiert', 'Savour Pro está en pausa'],
  // ---- Foto van het keukenteam en werkvloer (2026-12-08) ----
  [
    'Hier ziet de medewerker de gegevens van het werkvloer-account.',
    'This is where the staff member sees the details of the shop floor account.',
    'Hier sieht der Mitarbeiter die Daten des Arbeitsplatz-Kontos.',
    'Aquí el empleado ve los datos de la cuenta de planta.'
  ],
  [
    'Naam en wachtwoord van het werkvloer-account wijzig je als eigenaar in het keukenteam, bij Brigade → Gegevens wijzigen.',
    'As the owner, you change the name and password of the shop floor account in the kitchen team, under Brigade → Change details.',
    'Name und Passwort des Arbeitsplatz-Kontos änderst du als Inhaber im Küchenteam unter Brigade → Daten ändern.',
    'Como propietario, cambias el nombre y la contraseña de la cuenta de planta en el equipo de cocina, en Brigada → Cambiar datos.'
  ],
  ['Pro via de zaak', 'Pro through the business', 'Pro über den Betrieb', 'Pro a través del negocio'],
  [
    'Alle Pro-plekken zijn bezet. Geef eerst een plek vrij.',
    'All Pro seats are taken. Free up a seat first.',
    'Alle Pro-Plätze sind belegt. Gib zuerst einen Platz frei.',
    'Todas las plazas Pro están ocupadas. Libera primero una plaza.'
  ],
  [
    'Foto bovenaan het keukenteam',
    'Photo at the top of the kitchen team',
    'Foto oben im Küchenteam',
    'Foto en la parte superior del equipo de cocina'
  ],
  [
    'Sleep de foto naar de juiste plek. Zo staat hij bovenaan het keukenteam en bij je medewerkers boven de recepten.',
    'Drag the photo into place. This is how it appears at the top of the kitchen team and above your staff’s recipes.',
    'Zieh das Foto an die richtige Stelle. So steht es oben im Küchenteam und bei deinen Mitarbeitenden über den Rezepten.',
    'Arrastra la foto a su sitio. Así aparece en la parte superior del equipo de cocina y encima de las recetas de tu personal.'
  ],
  [
    'Staat bovenaan het keukenteam en bij je medewerkers boven de recepten.',
    'Shown at the top of the kitchen team and above your staff’s recipes.',
    'Steht oben im Küchenteam und bei deinen Mitarbeitenden über den Rezepten.',
    'Aparece en la parte superior del equipo de cocina y encima de las recetas de tu personal.'
  ],
  ['Plek aanpassen', 'Adjust position', 'Position anpassen', 'Ajustar posición'],
  [
    'Hier staan alle recepten van de zaak. Zoek op naam of kies een categorie.',
    'All of the business’s recipes are here. Search by name or pick a category.',
    'Hier findest du alle Rezepte des Betriebs. Suche nach Namen oder wähle eine Kategorie.',
    'Aquí están todas las recetas del negocio. Busca por nombre o elige una categoría.'
  ],
  ['Grootte', 'Size', 'Größe', 'Tamaño'],
  ['In het midden', 'Center', 'Zentrieren', 'Centrar'],
  // ---- Werkvloer, teaminstellingen, omrekenknoppen en Excel-import (2026-12-05) ----
  ['(mag leeg)', '(optional)', '(optional)', '(opcional)'],
  ['Aanmaken', 'Create', 'Anlegen', 'Crear'],
  ['Account aangemaakt', 'Account created', 'Konto erstellt', 'Cuenta creada'],
  [
    'Account aangemaakt. De medewerker kan inloggen met het wachtwoord dat je koos.',
    'Account created. Your staff member can log in with the password you chose.',
    'Konto erstellt. Die Person kann sich mit dem Passwort anmelden, das du gewählt hast.',
    'Cuenta creada. El empleado puede iniciar sesión con la contraseña que elegiste.'
  ],
  [
    'E-mailadres of inlognaam',
    'Email address or username',
    'E-Mail-Adresse oder Benutzername',
    'Correo electrónico o nombre de usuario'
  ],
  ['Eigen e-mailadres', 'Own email address', 'Eigene E-Mail-Adresse', 'Correo electrónico propio'],
  [
    'Geef dit door aan de medewerker. Inloggen kan op savour.page met de inlognaam in plaats van een e-mailadres.',
    'Pass this on to your staff member. They log in on savour.page with the username instead of an email address.',
    'Gib das an die Person weiter. Anmelden geht auf savour.page mit dem Benutzernamen statt einer E-Mail-Adresse.',
    'Pásaselo al empleado. Inicia sesión en savour.page con el nombre de usuario en lugar de un correo electrónico.'
  ],
  [
    'Hiermee logt de medewerker in, in plaats van een e-mailadres.',
    'Your staff member logs in with this instead of an email address.',
    'Damit meldet sich die Person an, statt mit einer E-Mail-Adresse.',
    'El empleado inicia sesión con esto en lugar de un correo electrónico.'
  ],
  ['Inloggen met', 'Log in with', 'Anmelden mit', 'Iniciar sesión con'],
  [
    'Inlognaam (geen e-mail nodig)',
    'Username (no email needed)',
    'Benutzername (keine E-Mail nötig)',
    'Nombre de usuario (sin correo)'
  ],
  ['Inlognaam', 'Username', 'Benutzername', 'Nombre de usuario'],
  [
    'Kies een inlognaam van 3 tot 40 tekens: letters, cijfers, punt of streepje.',
    'Choose a username of 3 to 40 characters: letters, numbers, dot or dash.',
    'Wähle einen Benutzernamen mit 3 bis 40 Zeichen: Buchstaben, Ziffern, Punkt oder Bindestrich.',
    'Elige un nombre de usuario de 3 a 40 caracteres: letras, números, punto o guion.'
  ],
  [
    'Kies een wachtwoord van minstens 8 tekens.',
    'Choose a password of at least 8 characters.',
    'Wähle ein Passwort mit mindestens 8 Zeichen.',
    'Elige una contraseña de al menos 8 caracteres.'
  ],
  [
    'Leeg laten: de medewerker krijgt een mail en kiest zelf een wachtwoord.',
    'Leave empty: your staff member gets an email and chooses a password.',
    'Leer lassen: Die Person bekommt eine E-Mail und wählt selbst ein Passwort.',
    'Déjalo vacío: el empleado recibe un correo y elige su contraseña.'
  ],
  [
    'Medewerker aanmaken: met een eigen e-mailadres of alleen een inlognaam. Het wachtwoord kies jij meteen, of de medewerker zelf via de mail. Kies Werkvloer voor iemand die alleen de recepten van de zaak hoeft te zien.',
    'Create staff member: with their own email address or just a username. You choose the password right away, or your staff member does via email. Choose Shop floor for someone who only needs to see the recipes of the business.',
    'Mitarbeiter anlegen: mit eigener E-Mail-Adresse oder nur einem Benutzernamen. Das Passwort wählst du sofort, oder die Person selbst per E-Mail. Wähle Arbeitsplatz für jemanden, der nur die Rezepte des Betriebs sehen muss.',
    'Crear empleado: con su propio correo o solo un nombre de usuario. Tú eliges la contraseña ahora, o el empleado por correo. Elige Planta para alguien que solo necesita ver las recetas del negocio.'
  ],
  [
    'Minstens 8 tekens. Geef het door aan de medewerker; die kan het later zelf veranderen.',
    'At least 8 characters. Pass it on to your staff member; they can change it later.',
    'Mindestens 8 Zeichen. Gib es an die Person weiter; sie kann es später selbst ändern.',
    'Al menos 8 caracteres. Pásaselo al empleado; puede cambiarla más tarde.'
  ],
  [
    'Nieuw wachtwoord bewaard. Geef het door aan de medewerker.',
    'New password saved. Pass it on to your staff member.',
    'Neues Passwort gespeichert. Gib es an die Person weiter.',
    'Nueva contraseña guardada. Pásasela al empleado.'
  ],
  [
    'Nieuw wachtwoord voor deze medewerker (minstens 8 tekens)',
    'New password for this staff member (at least 8 characters)',
    'Neues Passwort für diese Person (mindestens 8 Zeichen)',
    'Nueva contraseña para este empleado (al menos 8 caracteres)'
  ],
  [
    'Vraag de eigenaar van je keukenteam om een nieuw wachtwoord.',
    'Ask the owner of your kitchen team for a new password.',
    'Bitte die Eigentümerin oder den Eigentümer deines Küchenteams um ein neues Passwort.',
    'Pide al propietario de tu equipo de cocina una nueva contraseña.'
  ],
  ['Wat ziet de medewerker?', 'What does the staff member see?', 'Was sieht die Person?', '¿Qué ve el empleado?'],
  ['Betaalperiode', 'Billing period', 'Zahlungszeitraum', 'Periodo de pago'],
  ['Per 3 maanden', 'Every 3 months', 'Alle 3 Monate', 'Cada 3 meses'],
  ['voordeligst', 'best value', 'am günstigsten', 'más ventajoso'],
  ['Kies per 3 maanden', 'Choose every 3 months', 'Alle 3 Monate wählen', 'Elegir cada 3 meses'],
  [
    'transactiekosten per maand',
    'transaction costs per month',
    'Transaktionskosten pro Monat',
    'de costes de transacción al mes'
  ],
  ['per 3 maanden', 'every 3 months', 'alle 3 Monate', 'cada 3 meses'],
  ['transactiekosten', 'transaction costs', 'Transaktionskosten', 'de costes de transacción'],
  [
    'per jaar, zonder transactiekosten',
    'per year, no transaction costs',
    'pro Jahr, ohne Transaktionskosten',
    'al año, sin costes de transacción'
  ],
  ['voordeliger dan maandelijks', 'cheaper than monthly', 'günstiger als monatlich', 'más barato que mensual'],
  ['per persoon per maand', 'per person per month', 'pro Person pro Monat', 'por persona al mes'],
  ['personen', 'people', 'Personen', 'personas'],
  ['Voor jezelf', 'For yourself', 'Für dich selbst', 'Para ti'],
  [
    'Onbeperkt recepten bewaren',
    'Store unlimited recipes',
    'Unbegrenzt Rezepte speichern',
    'Guarda recetas ilimitadas'
  ],
  [
    'AI leest foto’s en handgeschreven recepten',
    'AI reads photos and handwritten recipes',
    'KI liest Fotos und handgeschriebene Rezepte',
    'La IA lee fotos y recetas escritas a mano'
  ],
  [
    'Zelf keukenteams maken',
    'Create your own kitchen teams',
    'Eigene Küchenteams erstellen',
    'Crea tus propios equipos de cocina'
  ],
  [
    'De 14 allergenen bij je recepten',
    'The 14 allergens on your recipes',
    'Die 14 Allergene bei deinen Rezepten',
    'Los 14 alérgenos en tus recetas'
  ],
  [
    'Savour Pro voor iedereen in je keuken',
    'Savour Pro for everyone in your kitchen',
    'Savour Pro für alle in deiner Küche',
    'Savour Pro para todos en tu cocina'
  ],
  [
    'Iedereen kan recepten toevoegen en bewerken',
    'Everyone can add and edit recipes',
    'Alle können Rezepte hinzufügen und bearbeiten',
    'Todos pueden añadir y editar recetas'
  ],
  [
    'Jij regelt het abonnement; je collega’s betalen niets',
    'You manage the plan; your colleagues pay nothing',
    'Du verwaltest das Abo; deine Kollegen zahlen nichts',
    'Tú gestionas la suscripción; tus compañeros no pagan nada'
  ],
  [
    'Een plek geef je altijd door aan iemand anders',
    'You can always pass a seat on to someone else',
    'Einen Platz kannst du jederzeit weitergeben',
    'Siempre puedes pasar una plaza a otra persona'
  ],
  ['Abonnement per 3 maanden', 'Plan every 3 months', 'Abo alle 3 Monate', 'Suscripción cada 3 meses'],
  [
    'Betalen met iDEAL, creditcard, Apple Pay, Google Pay of PayPal. Per maand en per 3 maanden komt er per betaling €0,29 transactiekosten bij; per jaar niet. Er wordt geen btw gerekend (kleineondernemersregeling). Opzeggen kan altijd; je houdt Pro tot het einde van de betaalde periode.',
    'Pay with iDEAL, credit card, Apple Pay, Google Pay or PayPal. Monthly and 3-monthly payments add €0.29 transaction costs per payment; yearly does not. No VAT is charged (Dutch small business scheme). Cancel any time; you keep Pro until the end of the paid period.',
    'Bezahlen mit iDEAL, Kreditkarte, Apple Pay, Google Pay oder PayPal. Bei monatlicher Zahlung und alle 3 Monate kommen pro Zahlung 0,29 € Transaktionskosten hinzu; bei jährlicher nicht. Es wird keine MwSt. berechnet (niederländische Kleinunternehmerregelung). Jederzeit kündbar; Pro bleibt bis zum Ende des bezahlten Zeitraums aktiv.',
    'Paga con iDEAL, tarjeta, Apple Pay, Google Pay o PayPal. Al pagar al mes o cada 3 meses se añaden 0,29 € de costes de transacción por pago; al año no. No se cobra IVA (régimen neerlandés de pequeñas empresas). Cancela cuando quieras; mantienes Pro hasta el final del periodo pagado.'
  ],
  [
    'Jij telt zelf als eerste plek mee. Een plek geef je altijd door aan iemand anders. Per 3 maanden of per jaar betalen kan ook, en is voordeliger.',
    'You count as the first seat yourself. You can always pass a seat on to someone else. Paying every 3 months or yearly is also possible, and cheaper.',
    'Du selbst zählst als erster Platz. Einen Platz kannst du jederzeit an jemand anderen weitergeben. Zahlung alle 3 Monate oder jährlich ist auch möglich und günstiger.',
    'Tú cuentas como la primera plaza. Siempre puedes pasar una plaza a otra persona. También puedes pagar cada 3 meses o al año, y sale más barato.'
  ],
  ['Inlog wijzigen', 'Change login', 'Anmeldung ändern', 'Cambiar inicio de sesión'],
  ['Inlog bewaard', 'Login saved', 'Anmeldung gespeichert', 'Inicio de sesión guardado'],
  [
    'Geef dit door aan de medewerker.',
    'Pass this on to your staff member.',
    'Gib das an die Person weiter.',
    'Pásaselo al empleado.'
  ],
  [
    'Het huidige wachtwoord kan niemand zien, ook Savour niet. Vul een nieuw in om het te veranderen (minstens 8 tekens).',
    'Nobody can see the current password, not even Savour. Enter a new one to change it (at least 8 characters).',
    'Das aktuelle Passwort kann niemand sehen, auch Savour nicht. Gib ein neues ein, um es zu ändern (mindestens 8 Zeichen).',
    'Nadie puede ver la contraseña actual, ni siquiera Savour. Escribe una nueva para cambiarla (al menos 8 caracteres).'
  ],
  [
    'zoals je het net hebt ingevuld',
    'as you just entered it',
    'wie du es gerade eingegeben hast',
    'tal como la acabas de introducir'
  ],
  [
    'Link gekopieerd. Alleen collega’s in het keukenteam kunnen het recept openen.',
    'Link copied. Only colleagues in the kitchen team can open the recipe.',
    'Link kopiert. Nur Kolleginnen und Kollegen im Küchenteam können das Rezept öffnen.',
    'Enlace copiado. Solo los compañeros del equipo de cocina pueden abrir la receta.'
  ],
  [
    'Link naar dit recept (alleen voor collega’s in het keukenteam)',
    'Link to this recipe (only for colleagues in the kitchen team)',
    'Link zu diesem Rezept (nur für Kolleginnen und Kollegen im Küchenteam)',
    'Enlace a esta receta (solo para compañeros del equipo de cocina)'
  ],
  ['Sluiten', 'Close', 'Schließen', 'Cerrar'],
  [
    'Account aangemaakt, maar de mail kon niet worden verstuurd.',
    'Account created, but the email could not be sent.',
    'Konto erstellt, aber die E-Mail konnte nicht gesendet werden.',
    'Cuenta creada, pero no se pudo enviar el correo.'
  ],
  [
    'Account aangemaakt. De medewerker krijgt een mail om een wachtwoord te kiezen.',
    'Account created. Your staff member will get an email to choose a password.',
    'Konto erstellt. Die Mitarbeiterin oder der Mitarbeiter bekommt eine E-Mail, um ein Passwort zu wählen.',
    'Cuenta creada. Tu empleado recibirá un correo para elegir una contraseña.'
  ],
  [
    'Alle recepten van de zaak. Bekijken, omrekenen, printen en delen.',
    'All the recipes of the business. View, scale, print and share.',
    'Alle Rezepte des Betriebs. Ansehen, umrechnen, drucken und teilen.',
    'Todas las recetas del negocio. Ver, escalar, imprimir y compartir.'
  ],
  [
    'Alle recepten van de zaak.',
    'All the recipes of the business.',
    'Alle Rezepte des Betriebs.',
    'Todas las recetas del negocio.'
  ],
  [
    'De snelknoppen bij elk recept van dit team. Een factor (2×) of een hoeveelheid (4 kg) voor recepten met een opbrengst in gram of liter.',
    'The quick buttons on every recipe of this team. A factor (2×) or an amount (4 kg) for recipes with a yield in grams or litres.',
    'Die Schnelltasten bei jedem Rezept dieses Teams. Ein Faktor (2×) oder eine Menge (4 kg) für Rezepte mit einer Ausbeute in Gramm oder Litern.',
    'Los botones rápidos en cada receta de este equipo. Un factor (2×) o una cantidad (4 kg) para recetas con un rendimiento en gramos o litros.'
  ],
  ['Deze knop is er al.', 'This button already exists.', 'Diese Taste gibt es schon.', 'Este botón ya existe.'],
  [
    'E-mailadres van de medewerker',
    'Staff member’s email address',
    'E-Mail-Adresse der Mitarbeiterin oder des Mitarbeiters',
    'Correo electrónico del empleado'
  ],
  [
    'Eigen omrekenknoppen kun je instellen met Savour Pro.',
    'You can set your own scaling buttons with Savour Pro.',
    'Eigene Umrechnungstasten kannst du mit Savour Pro einstellen.',
    'Puedes configurar tus propios botones de escalado con Savour Pro.'
  ],
  ['Eigen omrekenknoppen', 'Own scaling buttons', 'Eigene Umrechnungstasten', 'Botones de escalado propios'],
  ['Hooguit 8 knoppen.', 'At most 8 buttons.', 'Höchstens 8 Tasten.', 'Como máximo 8 botones.'],
  [
    'In de demo kun je geen accounts aanmaken.',
    'You cannot create accounts in the demo.',
    'In der Demo kannst du keine Konten erstellen.',
    'En la demo no puedes crear cuentas.'
  ],
  ['Instelling bewaard', 'Setting saved', 'Einstellung gespeichert', 'Ajuste guardado'],
  [
    'Je account en instellingen.',
    'Your account and settings.',
    'Dein Konto und deine Einstellungen.',
    'Tu cuenta y tus ajustes.'
  ],
  [
    'Mep-lijsten gebruiken in dit keukenteam',
    'Use MEP lists in this kitchen team',
    'MEP-Listen in diesem Küchenteam verwenden',
    'Usar listas MEP en este equipo de cocina'
  ],
  ['Medewerker aanmaken', 'Create staff member', 'Mitarbeiter anlegen', 'Crear empleado'],
  [
    'Naam van de medewerker (mag leeg)',
    'Staff member’s name (optional)',
    'Name der Person (optional)',
    'Nombre del empleado (opcional)'
  ],
  ['Omrekenknoppen bewaard', 'Scaling buttons saved', 'Umrechnungstasten gespeichert', 'Botones de escalado guardados'],
  ['Omrekenknoppen', 'Scaling buttons', 'Umrechnungstasten', 'Botones de escalado'],
  [
    'Opslaan lukte niet. Probeer het later opnieuw.',
    'Saving did not work. Please try again later.',
    'Speichern hat nicht geklappt. Versuch es später noch einmal.',
    'No se pudo guardar. Inténtalo más tarde.'
  ],
  ['Standaard', 'Default', 'Standard', 'Predeterminado'],
  [
    'Toegevoegd. Deze persoon had al een account en kan gewoon inloggen.',
    'Added. This person already had an account and can simply log in.',
    'Hinzugefügt. Diese Person hatte schon ein Konto und kann sich einfach anmelden.',
    'Añadido. Esta persona ya tenía una cuenta y puede iniciar sesión sin más.'
  ],
  [
    'Uit: het team ziet geen mep-lijsten. Er wordt niets verwijderd.',
    'Off: the team does not see MEP lists. Nothing is deleted.',
    'Aus: Das Team sieht keine MEP-Listen. Es wird nichts gelöscht.',
    'Desactivado: el equipo no ve listas MEP. No se elimina nada.'
  ],
  ['Volgende', 'Next', 'Weiter', 'Siguiente'],
  [
    'Vul een factor in (2×) of een hoeveelheid in g, kg, ml of l (4 kg).',
    'Enter a factor (2×) or an amount in g, kg, ml or l (4 kg).',
    'Gib einen Faktor (2×) oder eine Menge in g, kg, ml oder l (4 kg) ein.',
    'Introduce un factor (2×) o una cantidad en g, kg, ml o l (4 kg).'
  ],
  [
    'Wat mag deze medewerker zien?',
    'What may this staff member see?',
    'Was darf diese Person sehen?',
    '¿Qué puede ver este empleado?'
  ],
  [
    'Werkvloer is nog niet ingesteld. Probeer het later opnieuw.',
    'Shop floor is not set up yet. Please try again later.',
    'Arbeitsplatz ist noch nicht eingerichtet. Versuch es später noch einmal.',
    'Planta aún no está configurado. Inténtalo más tarde.'
  ],
  ['Werkvloer', 'Shop floor', 'Arbeitsplatz', 'Planta'],
  [
    'Werkvloer: ziet alleen de recepten van dit keukenteam, zonder eigen bibliotheek, en kan niets bewerken.',
    'Shop floor: only sees the recipes of this kitchen team, without an own library, and cannot edit anything.',
    'Arbeitsplatz: sieht nur die Rezepte dieses Küchenteams, ohne eigene Bibliothek, und kann nichts bearbeiten.',
    'Planta: solo ve las recetas de este equipo de cocina, sin biblioteca propia, y no puede editar nada.'
  ],
  ['alleen de recepten van', 'only the recipes of', 'nur die Rezepte von', 'solo las recetas de'],
  ['bijv. 2× of 4 kg', 'e.g. 2× or 4 kg', 'z. B. 2× oder 4 kg', 'p. ej. 2× o 4 kg'],
  ['nieuw', 'new', 'neu', 'nueva'],
  [
    'ook een eigen receptenboek',
    'also an own recipe book',
    'auch ein eigenes Rezeptbuch',
    'también un recetario propio'
  ],
  ['receptenmappen', 'recipe folders', 'Rezeptmappen', 'carpetas de recetas'],
  ['Receptenmappen', 'Recipe folders', 'Rezeptmappen', 'Carpetas de recetas'],
  ['standaard', 'default', 'Standard', 'predeterminado'],
  ['Excel-bestand', 'Excel file', 'Excel-Datei', 'Archivo Excel'],
  ['Excel-bestand (.xlsx)', 'Excel file (.xlsx)', 'Excel-Datei (.xlsx)', 'Archivo Excel (.xlsx)'],
  ['Bron: Excel-bestand', 'Source: Excel file', 'Quelle: Excel-Datei', 'Fuente: archivo Excel'],
  ['Excel-bestand kiezen', 'Choose Excel file', 'Excel-Datei wählen', 'Elegir archivo Excel'],
  [
    'Excel (.xlsx). Elk tabblad wordt een categorie.',
    'Excel (.xlsx). Each sheet becomes a category.',
    'Excel (.xlsx). Jedes Tabellenblatt wird eine Kategorie.',
    'Excel (.xlsx). Cada hoja se convierte en una categoría.'
  ],
  [
    'Recepten in een werkblad, ook met % en gram. Elk tabblad wordt een categorie.',
    'Recipes in a spreadsheet, also with % and grams. Each sheet becomes a category.',
    'Rezepte in einer Tabelle, auch mit % und Gramm. Jedes Tabellenblatt wird eine Kategorie.',
    'Recetas en una hoja de cálculo, también con % y gramos. Cada hoja se convierte en una categoría.'
  ],
  [
    'De snelknoppen bij elk recept. Een factor (2×) of een hoeveelheid (4 kg): die werkt bij recepten met een opbrengst in gram of liter, bijvoorbeeld 1000 g naar 4 kg. Recepten van een keukenteam gebruiken de knoppen van dat team als de eigenaar ze heeft ingesteld.',
    'The quick buttons on every recipe. A factor (2×) or an amount (4 kg): that works for recipes with a yield in grams or litres, for example 1000 g to 4 kg. Recipes of a kitchen team use that team’s buttons if the owner has set them.',
    'Die Schnelltasten bei jedem Rezept. Ein Faktor (2×) oder eine Menge (4 kg): Das funktioniert bei Rezepten mit einer Ausbeute in Gramm oder Litern, zum Beispiel 1000 g auf 4 kg. Rezepte eines Küchenteams verwenden die Tasten dieses Teams, wenn die Eigentümerin oder der Eigentümer sie eingestellt hat.',
    'Los botones rápidos en cada receta. Un factor (2×) o una cantidad (4 kg): funciona en recetas con un rendimiento en gramos o litros, por ejemplo de 1000 g a 4 kg. Las recetas de un equipo de cocina usan los botones de ese equipo si el propietario los ha configurado.'
  ],
  // ---- Foodcost op savour.page: Snel rekenen en Binnenkort (2026-11-30) ----
  [
    'Reken snel de kostprijs van een gerecht uit.',
    'Quickly work out the cost of a dish.',
    'Rechne schnell den Wareneinsatz eines Gerichts aus.',
    'Calcula rápido el coste de un plato.'
  ],
  [
    'Snel de kostprijs van een gerecht uitrekenen.',
    'Quickly work out the cost of a dish.',
    'Schnell den Wareneinsatz eines Gerichts ausrechnen.',
    'Calcular rápido el coste de un plato.'
  ],
  ['Binnenkort in Savour', 'Coming soon to Savour', 'Bald in Savour', 'Próximamente en Savour'],
  [
    'We testen een foodcost calculator die rekent met de recepten die al in Savour staan. Dit zit erin:',
    'We are testing a food cost calculator that works with the recipes already in Savour. This is what it does:',
    'Wir testen einen Wareneinsatz-Rechner, der mit den Rezepten rechnet, die schon in Savour stehen. Das kann er:',
    'Estamos probando una calculadora de escandallos que trabaja con las recetas que ya están en Savour. Esto incluye:'
  ],
  [
    'Prijslijsten van je leveranciers inladen, bijvoorbeeld uit Excel.',
    'Load your suppliers’ price lists, for example from Excel.',
    'Preislisten deiner Lieferanten einlesen, zum Beispiel aus Excel.',
    'Cargar las listas de precios de tus proveedores, por ejemplo desde Excel.'
  ],
  [
    'Producten en recepten aan je inkoopprijzen koppelen, ook door basisrecepten heen.',
    'Link products and recipes to your purchase prices, including through base recipes.',
    'Produkte und Rezepte mit deinen Einkaufspreisen verknüpfen, auch über Grundrezepte.',
    'Vincular productos y recetas a tus precios de compra, también a través de recetas base.'
  ],
  [
    'Automatisch de kostprijs van een gerecht en een menu uitrekenen, en bijwerken als een prijs verandert.',
    'Automatically work out the cost of a dish and a menu, and update it when a price changes.',
    'Den Wareneinsatz eines Gerichts und eines Menüs automatisch ausrechnen und anpassen, wenn sich ein Preis ändert.',
    'Calcular automáticamente el coste de un plato y de un menú, y actualizarlo cuando cambia un precio.'
  ],
  [
    'Een datum noemen we nog niet: eerst moet het kloppen. Tot die tijd reken je met Snel rekenen.',
    'We are not giving a date yet: it has to be right first. Until then, use Quick calculation.',
    'Ein Datum nennen wir noch nicht: Zuerst muss es stimmen. Bis dahin rechnest du mit Schnell rechnen.',
    'Aún no damos una fecha: primero tiene que ser correcto. Hasta entonces, usa Cálculo rápido.'
  ],
  [
    'Wat zou jij erin willen? Laat het ons weten',
    'What would you like in it? Let us know',
    'Was wünschst du dir? Sag es uns',
    '¿Qué te gustaría que incluyera? Cuéntanoslo'
  ],
  [
    'Testversie: dit zie je alleen op de testsite en als beheerder.',
    'Test version: you only see this on the test site and as an administrator.',
    'Testversion: Das siehst du nur auf der Testseite und als Administrator.',
    'Versión de prueba: solo la ves en el sitio de pruebas y como administrador.'
  ],
  [
    'Zo ziet foodcost eruit op savour.page.',
    'This is how food cost looks on savour.page.',
    'So sieht Wareneinsatz auf savour.page aus.',
    'Así se ve el escandallo en savour.page.'
  ],
  ['Bekijk zoals op savour.page', 'View as on savour.page', 'Wie auf savour.page ansehen', 'Ver como en savour.page'],
  ['Terug naar de testversie', 'Back to the test version', 'Zurück zur Testversion', 'Volver a la versión de prueba'],
  // ---- Concept-recepten en meldingen (2026-11-30) ----
  ['Concept', 'Draft', 'Entwurf', 'Borrador'],
  ['Concept · nog controleren', 'Draft · still to check', 'Entwurf · noch prüfen', 'Borrador · por revisar'],
  ['Bewaard als concept.', 'Saved as a draft.', 'Als Entwurf gespeichert.', 'Guardado como borrador.'],
  [
    'Je kunt dit scherm gerust sluiten: je vindt ze terug bij je recepten, met het label Concept. Keur ze goed als je ze hebt nagekeken.',
    'You can safely close this screen: you will find them with your recipes, labelled Draft. Approve them once you have checked them.',
    'Du kannst diesen Bildschirm ruhig schließen: Du findest sie bei deinen Rezepten, mit dem Hinweis Entwurf. Gib sie frei, wenn du sie geprüft hast.',
    'Puedes cerrar esta pantalla tranquilamente: las encontrarás en tus recetas, con la etiqueta Borrador. Apruébalas cuando las hayas revisado.'
  ],
  ['Alles goedkeuren', 'Approve all', 'Alle freigeben', 'Aprobar todo'],
  ['Goedkeuren', 'Approve', 'Freigeben', 'Aprobar'],
  ['Goedkeuren…', 'Approving…', 'Wird freigegeben…', 'Aprobando…'],
  ['Bewaren als concept…', 'Saving as draft…', 'Als Entwurf speichern…', 'Guardando como borrador…'],
  [
    'Goedkeuren lukte niet. Probeer het opnieuw.',
    'Approving did not work. Please try again.',
    'Freigeben hat nicht geklappt. Versuch es noch einmal.',
    'No se pudo aprobar. Inténtalo de nuevo.'
  ],
  ['Recept goedgekeurd', 'Recipe approved', 'Rezept freigegeben', 'Receta aprobada'],
  [
    '1 recept in concept: nog nakijken en goedkeuren.',
    '1 draft recipe: still to check and approve.',
    '1 Rezept als Entwurf: noch prüfen und freigeben.',
    '1 receta en borrador: falta revisarla y aprobarla.'
  ],
  ['Bekijken', 'View', 'Ansehen', 'Ver'],
  ['1 recept goedkeuren?', 'Approve 1 recipe?', '1 Rezept freigeben?', '¿Aprobar 1 receta?'],
  [
    'Heb je ze nagekeken? Daarna staan ze gewoon in je receptenboek en kun je ze delen, printen en exporteren.',
    'Have you checked them? After that they are in your recipe book and you can share, print and export them.',
    'Hast du sie geprüft? Danach stehen sie ganz normal in deinem Rezeptbuch und du kannst sie teilen, drucken und exportieren.',
    '¿Las has revisado? Después quedan en tu recetario y puedes compartirlas, imprimirlas y exportarlas.'
  ],
  ['1 recept goedgekeurd', '1 recipe approved', '1 Rezept freigegeben', '1 receta aprobada'],
  [
    'Dit recept is een concept. Controleer het en keur het goed; daarna kun je het delen, printen en exporteren.',
    'This recipe is a draft. Check it and approve it; after that you can share, print and export it.',
    'Dieses Rezept ist ein Entwurf. Prüfe es und gib es frei; danach kannst du es teilen, drucken und exportieren.',
    'Esta receta es un borrador. Revísala y apruébala; después podrás compartirla, imprimirla y exportarla.'
  ],
  [
    'Keur het recept eerst goed om het te printen.',
    'Approve the recipe first to print it.',
    'Gib das Rezept zuerst frei, um es zu drucken.',
    'Aprueba primero la receta para imprimirla.'
  ],
  [
    'Keur je recepten eerst goed om ze te downloaden.',
    'Approve your recipes first to download them.',
    'Gib deine Rezepte zuerst frei, um sie herunterzuladen.',
    'Aprueba primero tus recetas para descargarlas.'
  ],
  [
    'Keur het recept eerst goed om het te delen.',
    'Approve the recipe first to share it.',
    'Gib das Rezept zuerst frei, um es zu teilen.',
    'Aprueba primero la receta para compartirla.'
  ],
  ['Opslaan en goedkeuren', 'Save and approve', 'Speichern und freigeben', 'Guardar y aprobar'],
  [
    'Recept opgeslagen en goedgekeurd',
    'Recipe saved and approved',
    'Rezept gespeichert und freigegeben',
    'Receta guardada y aprobada'
  ],
  [
    'Nog 1 recept in concept. Bekijk en keur goed.',
    '1 draft recipe left. View and approve.',
    'Noch 1 Rezept als Entwurf. Ansehen und freigeben.',
    'Queda 1 receta en borrador. Revísala y apruébala.'
  ],
  [
    'Je proefperiode Pro loopt morgen af.',
    'Your Pro trial ends tomorrow.',
    'Deine Pro-Testphase endet morgen.',
    'Tu prueba de Pro termina mañana.'
  ],
  ['Meldingen', 'Notifications', 'Benachrichtigungen', 'Avisos'],
  [
    'Geen meldingen. Alles is bijgewerkt.',
    'No notifications. Everything is up to date.',
    'Keine Benachrichtigungen. Alles ist aktuell.',
    'No hay avisos. Todo está al día.'
  ],
  // ---- Foodcost calculator (2026-11-24, js/features/foodcost-screens.js) ----
  ['indicatie', 'estimate', 'Richtwert', 'indicativo'],
  ['Savour-indicatie', 'Savour estimate', 'Savour-Richtwert', 'Precio indicativo Savour'],
  ['mediaan van', 'median of', 'Median von', 'mediana de'],
  ['keukens', 'kitchens', 'Küchen', 'cocinas'],
  ['Indicatie voor deze regel', 'Estimate for this line', 'Richtwert für diese Zeile', 'Estimación para esta línea'],
  [
    'Je hebt hier zelf nog geen prijs voor. Savour gebruikt de mediaan van keukens die hun prijzen anoniem delen. Vul je eigen inkoopprijs in voor een exacte kostprijs.',
    'You don’t have your own price for this yet. Savour uses the median of kitchens that share their prices anonymously. Enter your own purchase price for an exact cost.',
    'Du hast hierfür noch keinen eigenen Preis. Savour nutzt den Median von Küchen, die ihre Preise anonym teilen. Trag deinen eigenen Einkaufspreis ein für einen genauen Wareneinsatz.',
    'Aún no tienes precio propio para esto. Savour usa la mediana de cocinas que comparten sus precios de forma anónima. Introduce tu precio de compra para un coste exacto.'
  ],
  [
    'regel rust op een Savour-indicatie: de mediaanprijs van keukens die hun prijzen anoniem delen, geen eigen inkoopprijs.',
    'line is based on a Savour estimate: the median price of kitchens that share their prices anonymously, not your own purchase price.',
    'Zeile beruht auf einem Savour-Richtwert: dem Medianpreis von Küchen, die ihre Preise anonym teilen, nicht deinem eigenen Einkaufspreis.',
    'línea se basa en un precio indicativo de Savour: la mediana de cocinas que comparten sus precios de forma anónima, no tu propio precio de compra.'
  ],
  [
    'regels rusten op een Savour-indicatie: de mediaanprijs van keukens die hun prijzen anoniem delen, geen eigen inkoopprijs.',
    'lines are based on a Savour estimate: the median price of kitchens that share their prices anonymously, not your own purchase price.',
    'Zeilen beruhen auf einem Savour-Richtwert: dem Medianpreis von Küchen, die ihre Preise anonym teilen, nicht deinem eigenen Einkaufspreis.',
    'líneas se basan en un precio indicativo de Savour: la mediana de cocinas que comparten sus precios de forma anónima, no tu propio precio de compra.'
  ],
  [
    'Voor ingrediënten waar je zelf nog geen prijs voor hebt: de mediaanprijs van keukens die hun prijzen anoniem delen. Alleen als minstens 5 keukens meedoen, alleen prijzen van de laatste 90 dagen. Niemand ziet ooit jouw prijzen of wie wat betaalt.',
    'For ingredients you don’t have a price for yet: the median price of kitchens that share their prices anonymously. Only when at least 5 kitchens take part, only prices from the last 90 days. Nobody ever sees your prices or who pays what.',
    'Für Zutaten, für die du noch keinen Preis hast: der Medianpreis von Küchen, die ihre Preise anonym teilen. Nur wenn mindestens 5 Küchen mitmachen, nur Preise der letzten 90 Tage. Niemand sieht je deine Preise oder wer was bezahlt.',
    'Para ingredientes de los que aún no tienes precio: la mediana de cocinas que comparten sus precios de forma anónima. Solo si participan al menos 5 cocinas y solo precios de los últimos 90 días. Nadie ve nunca tus precios ni quién paga qué.'
  ],
  [
    'Indicaties gebruiken als ik zelf geen prijs heb',
    'Use estimates when I have no price myself',
    'Richtwerte nutzen, wenn ich selbst keinen Preis habe',
    'Usar precios indicativos cuando no tengo precio propio'
  ],
  [
    'Altijd zichtbaar als indicatie (≈). Je eigen prijs gaat altijd voor.',
    'Always shown as an estimate (≈). Your own price always comes first.',
    'Immer als Richtwert sichtbar (≈). Dein eigener Preis hat immer Vorrang.',
    'Siempre visible como indicativo (≈). Tu propio precio siempre tiene prioridad.'
  ],
  [
    'ingrediënten met een indicatie.',
    'ingredients with an estimate.',
    'Zutaten mit Richtwert.',
    'ingredientes con precio indicativo.'
  ],
  [
    'Mijn prijzen anoniem delen voor de Savour-indicatie',
    'Share my prices anonymously for the Savour estimate',
    'Meine Preise anonym für den Savour-Richtwert teilen',
    'Compartir mis precios de forma anónima para el precio indicativo de Savour'
  ],
  [
    'Savour gebruikt je prijzen alleen samen met die van minstens 4 andere keukens, als mediaan. Je naam, leveranciers en losse prijzen worden nooit getoond. Zet je dit uit, dan telt je volgende berekening niet meer mee.',
    'Savour only uses your prices together with those of at least 4 other kitchens, as a median. Your name, suppliers and individual prices are never shown. If you turn this off, you no longer count from the next calculation.',
    'Savour nutzt deine Preise nur zusammen mit denen von mindestens 4 anderen Küchen, als Median. Dein Name, deine Lieferanten und einzelne Preise werden nie gezeigt. Schaltest du das aus, zählst du ab der nächsten Berechnung nicht mehr mit.',
    'Savour solo usa tus precios junto con los de al menos otras 4 cocinas, como mediana. Tu nombre, proveedores y precios sueltos nunca se muestran. Si lo desactivas, dejas de contar desde el siguiente cálculo.'
  ],
  // ---- Foodcost calculator (2026-11-24, js/features/foodcost-screens.js) ----
  ['Snel rekenen', 'Quick calculation', 'Schnell rechnen', 'Cálculo rápido'],
  [
    'Reken snel een gerecht door zonder recept in Savour: vul de ingrediënten met hun inkoopprijs in. Dit blijft alleen in deze browser staan. Voor je eigen recepten, prijslijsten en menu’s gebruik je de andere tabbladen.',
    'Quickly cost a dish without a recipe in Savour: enter the ingredients with their purchase price. This stays only in this browser. For your own recipes, price lists and menus, use the other tabs.',
    'Rechne schnell ein Gericht ohne Rezept in Savour durch: Trag die Zutaten mit ihrem Einkaufspreis ein. Das bleibt nur in diesem Browser. Für deine eigenen Rezepte, Preislisten und Menüs nutzt du die anderen Reiter.',
    'Calcula rápido un plato sin receta en Savour: introduce los ingredientes con su precio de compra. Esto solo se queda en este navegador. Para tus recetas, listas de precios y menús, usa las otras pestañas.'
  ],
  // ---- Foodcost calculator (2026-11-24, js/features/foodcost-screens.js) ----
  ['Alles in één keer koppelen', 'Link everything at once', 'Alles auf einmal verknüpfen', 'Vincular todo de una vez'],
  [
    'Per ingrediënt uit je recepten het beste voorstel uit je prijslijst. Schrijfwijzen van hetzelfde product staan samen. Zekere voorstellen staan aangevinkt; kijk de rest na en kies zo nodig een ander product. Er wordt niets gekoppeld voordat je op Koppelen drukt.',
    'For each ingredient in your recipes, the best match from your price list. Spellings of the same product are grouped. Certain matches are ticked; check the rest and choose another product if needed. Nothing is linked until you press Link.',
    'Für jede Zutat aus deinen Rezepten der beste Vorschlag aus deiner Preisliste. Schreibweisen desselben Produkts stehen zusammen. Sichere Vorschläge sind angehakt; prüfe den Rest und wähle bei Bedarf ein anderes Produkt. Nichts wird verknüpft, bevor du auf Verknüpfen drückst.',
    'Para cada ingrediente de tus recetas, la mejor propuesta de tu lista de precios. Las formas de escribir el mismo producto van juntas. Las propuestas seguras están marcadas; revisa el resto y elige otro producto si hace falta. No se vincula nada hasta que pulses Vincular.'
  ],
  ['Alleen zekere aanvinken', 'Tick only certain ones', 'Nur sichere anhaken', 'Marcar solo las seguras'],
  [
    'Alles met een voorstel aanvinken',
    'Tick all with a suggestion',
    'Alle mit Vorschlag anhaken',
    'Marcar todo con propuesta'
  ],
  [
    'Geen voorstellen gevonden.',
    'No suggestions found.',
    'Keine Vorschläge gefunden.',
    'No se encontraron propuestas.'
  ],
  ['niet koppelen', 'don’t link', 'nicht verknüpfen', 'no vincular'],
  ['controleer', 'check', 'prüfen', 'revisar'],
  [
    'ingrediënt zonder voorstel: dat vul je later zelf in.',
    'ingredient without a suggestion: fill it in yourself later.',
    'Zutat ohne Vorschlag: trag sie später selbst ein.',
    'ingrediente sin propuesta: lo completas tú más tarde.'
  ],
  [
    'ingrediënten zonder voorstel: die vul je later zelf in.',
    'ingredients without a suggestion: fill them in yourself later.',
    'Zutaten ohne Vorschlag: trag sie später selbst ein.',
    'ingredientes sin propuesta: los completas tú más tarde.'
  ],
  ['ingrediënt koppelen', 'link ingredient', 'Zutat verknüpfen', 'vincular ingrediente'],
  ['ingrediënten koppelen', 'link ingredients', 'Zutaten verknüpfen', 'vincular ingredientes'],
  [
    '^(\\d+) ingrediënt(?:en)? gekoppeld$',
    '$1 ingredient(s) linked',
    '$1 Zutat(en) verknüpft',
    '$1 ingrediente(s) vinculado(s)'
  ],
  [
    'Een product heeft het maximum van 80 schrijfwijzen bereikt; de rest is niet gekoppeld.',
    'A product has reached the maximum of 80 spellings; the rest was not linked.',
    'Ein Produkt hat das Maximum von 80 Schreibweisen erreicht; der Rest wurde nicht verknüpft.',
    'Un producto ha alcanzado el máximo de 80 formas de escribirlo; el resto no se ha vinculado.'
  ],
  [
    'product zonder prijs heeft dezelfde naam als een product met prijs:',
    'product without a price has the same name as a product with a price:',
    'Produkt ohne Preis hat denselben Namen wie ein Produkt mit Preis:',
    'producto sin precio tiene el mismo nombre que un producto con precio:'
  ],
  [
    'producten zonder prijs hebben dezelfde naam als een product met prijs:',
    'products without a price have the same name as a product with a price:',
    'Produkte ohne Preis haben denselben Namen wie ein Produkt mit Preis:',
    'productos sin precio tienen el mismo nombre que un producto con precio:'
  ],
  [
    'Samenvoegen zet je koppelingen over naar het product met prijs.',
    'Merging moves your links to the product with a price.',
    'Zusammenführen verschiebt deine Verknüpfungen zum Produkt mit Preis.',
    'Al combinar, tus vínculos pasan al producto con precio.'
  ],
  ['Samenvoegen', 'Merge', 'Zusammenführen', 'Combinar'],
  [
    'Samenvoegen? De namen waaronder deze producten in je recepten staan gaan naar het product met prijs; het product zonder prijs verdwijnt. Je recepten veranderen niet.',
    'Merge? The names these products have in your recipes move to the product with a price; the product without a price disappears. Your recipes don’t change.',
    'Zusammenführen? Die Namen, unter denen diese Produkte in deinen Rezepten stehen, gehen zum Produkt mit Preis; das Produkt ohne Preis verschwindet. Deine Rezepte ändern sich nicht.',
    '¿Combinar? Los nombres con los que estos productos aparecen en tus recetas pasan al producto con precio; el producto sin precio desaparece. Tus recetas no cambian.'
  ],
  [
    '^(\\d+) product(?:en)? samengevoegd$',
    '$1 product(s) merged',
    '$1 Produkt(e) zusammengeführt',
    '$1 producto(s) combinado(s)'
  ],
  // ---- Foodcost calculator (2026-11-24, js/features/foodcost-screens.js) ----
  ['Bezig met opslaan…', 'Saving…', 'Wird gespeichert…', 'Guardando…'],
  ['Ongedaan maken', 'Undo', 'Rückgängig machen', 'Deshacer'],
  ['Prijslijst', 'Price list', 'Preisliste', 'Lista de precios'],
  [
    '^(.+): (\\d+) prijzen, (\\d+) producten$',
    '$1: $2 prices, $3 products',
    '$1: $2 Preise, $3 Produkte',
    '$1: $2 precios, $3 productos'
  ],
  [
    'Deze prijslijst ongedaan maken? De prijzen uit deze lijst en de producten die alleen uit deze lijst komen, worden verwijderd. Producten die je zelf hebt gekoppeld of die nog een andere prijs hebben, blijven staan. Je recepten veranderen niet.',
    'Undo this price list? The prices from this list and the products that only come from this list are deleted. Products you linked yourself or that have another price stay. Your recipes don’t change.',
    'Diese Preisliste rückgängig machen? Die Preise aus dieser Liste und die Produkte, die nur aus dieser Liste stammen, werden gelöscht. Produkte, die du selbst verknüpft hast oder die noch einen anderen Preis haben, bleiben. Deine Rezepte ändern sich nicht.',
    '¿Deshacer esta lista de precios? Se eliminan los precios de esta lista y los productos que solo vienen de ella. Los productos que vinculaste tú o que tienen otro precio se quedan. Tus recetas no cambian.'
  ],
  ['Prijslijst ongedaan gemaakt', 'Price list undone', 'Preisliste rückgängig gemacht', 'Lista de precios deshecha'],
  ['Lijkt op', 'Looks like', 'Ähnlich wie', 'Se parece a'],
  // ---- Foodcost calculator (2026-11-24, js/features/foodcost-screens.js) ----
  ['Toon alle', 'Show all', 'Alle anzeigen', 'Mostrar todo'],
  // ---- Foodcost calculator (2026-11-24, js/features/foodcost-screens.js) ----
  [
    'Staat dit ingrediënt al in je prijslijst, bijvoorbeeld uit een ingeladen lijst van je leverancier? Kies het daar; Savour onthoudt dat deze naam bij dat product hoort.',
    'Is this ingredient already in your price list, for example from a supplier list you loaded? Choose it there; Savour remembers that this name belongs to that product.',
    'Steht diese Zutat schon in deiner Preisliste, zum Beispiel aus einer geladenen Lieferantenliste? Wähle sie dort; Savour merkt sich, dass dieser Name zu dem Produkt gehört.',
    '¿Este ingrediente ya está en tu lista de precios, por ejemplo de una lista de proveedor que cargaste? Elígelo ahí; Savour recuerda que este nombre corresponde a ese producto.'
  ],
  [
    'Kies uit je prijslijst',
    'Choose from your price list',
    'Aus deiner Preisliste wählen',
    'Elegir de tu lista de precios'
  ],
  [
    'of vul een nieuwe prijs in:',
    'or enter a new price:',
    'oder trag einen neuen Preis ein:',
    'o introduce un precio nuevo:'
  ],
  [
    'Kies het product uit je prijslijst dat bij dit ingrediënt hoort.',
    'Choose the product from your price list that belongs to this ingredient.',
    'Wähle das Produkt aus deiner Preisliste, das zu dieser Zutat gehört.',
    'Elige el producto de tu lista de precios que corresponde a este ingrediente.'
  ],
  ['Zoek in je prijslijst', 'Search your price list', 'In deiner Preisliste suchen', 'Buscar en tu lista de precios'],
  [
    'Niets gevonden. Probeer een ander woord.',
    'Nothing found. Try another word.',
    'Nichts gefunden. Versuch ein anderes Wort.',
    'No se encontró nada. Prueba otra palabra.'
  ],
  ['Gekoppeld', 'Linked', 'Verknüpft', 'Vinculado'],
  [
    'Alleen de eerste 2000 regels van het bestand staan hier; de rest is niet ingelezen.',
    'Only the first 2000 lines of the file are shown here; the rest was not read.',
    'Hier stehen nur die ersten 2000 Zeilen der Datei; der Rest wurde nicht eingelesen.',
    'Aquí solo aparecen las primeras 2000 líneas del archivo; el resto no se ha leído.'
  ],
  // ---- Foodcost: gerechten (2026-11-24) ----
  [
    'Nog geen prijzen. Begin bij Ingrediënten: daar staan de ingrediënten die het vaakst in je recepten voorkomen. Of open een recept en kies in het menu ⋯ Kostprijs.',
    'No prices yet. Start at Ingredients: it lists the ingredients used most often in your recipes. Or open a recipe and choose Cost price in the ⋯ menu.',
    'Noch keine Preise. Fang bei Zutaten an: Dort stehen die Zutaten, die am häufigsten in deinen Rezepten vorkommen. Oder öffne ein Rezept und wähle im Menü ⋯ Wareneinsatz.',
    'Aún no hay precios. Empieza en Ingredientes: ahí están los ingredientes que más aparecen en tus recetas. O abre una receta y elige Coste en el menú ⋯.'
  ],
  ['Gerecht maken', 'Create dish', 'Gericht erstellen', 'Crear plato'],
  [
    'Een gerecht is een bord zoals het op de kaart staat: porties van je recepten en losse ingrediënten, met een verkoopprijs. Bijvoorbeeld 160 g kabeljauw, 1 portie beurre blanc en 1 portie bloemkoolcrème.',
    'A dish is a plate as it appears on the menu: portions of your recipes and single ingredients, with a selling price. For example 160 g cod, 1 portion of beurre blanc and 1 portion of cauliflower cream.',
    'Ein Gericht ist ein Teller, wie er auf der Karte steht: Portionen deiner Rezepte und einzelne Zutaten, mit einem Verkaufspreis. Zum Beispiel 160 g Kabeljau, 1 Portion Beurre blanc und 1 Portion Blumenkohlcreme.',
    'Un plato es un pase tal como figura en la carta: raciones de tus recetas e ingredientes sueltos, con un precio de venta. Por ejemplo 160 g de bacalao, 1 ración de beurre blanc y 1 ración de crema de coliflor.'
  ],
  [
    'Naam van het gerecht, zoals op de kaart',
    'Name of the dish, as on the menu',
    'Name des Gerichts, wie auf der Karte',
    'Nombre del plato, como en la carta'
  ],
  ['Kostprijs per bord', 'Cost per plate', 'Wareneinsatz pro Teller', 'Coste por plato'],
  [
    'Nog geen onderdelen. Voeg een recept toe (bijvoorbeeld 1 portie beurre blanc) of een ingrediënt (bijvoorbeeld 160 g kabeljauwfilet).',
    'No components yet. Add a recipe (for example 1 portion of beurre blanc) or an ingredient (for example 160 g cod fillet).',
    'Noch keine Bestandteile. Füge ein Rezept hinzu (zum Beispiel 1 Portion Beurre blanc) oder eine Zutat (zum Beispiel 160 g Kabeljaufilet).',
    'Aún no hay componentes. Añade una receta (por ejemplo 1 ración de beurre blanc) o un ingrediente (por ejemplo 160 g de lomo de bacalao).'
  ],
  ['Onderdelen per bord', 'Components per plate', 'Bestandteile pro Teller', 'Componentes por plato'],
  ['Ingrediënt toevoegen', 'Add ingredient', 'Zutat hinzufügen', 'Añadir ingrediente'],
  ['Gerecht verwijderen', 'Delete dish', 'Gericht löschen', 'Eliminar plato'],
  [
    '^Hoeveel gaat er op één bord\\? Bijvoorbeeld 1 portie, 40 ml of 120 g\\. Het recept levert: (.*)$',
    'How much goes on one plate? For example 1 portion, 40 ml or 120 g. The recipe makes: $1',
    'Wie viel kommt auf einen Teller? Zum Beispiel 1 Portion, 40 ml oder 120 g. Das Rezept ergibt: $1',
    '¿Cuánto va en un plato? Por ejemplo 1 ración, 40 ml o 120 g. La receta da: $1'
  ],
  [
    'Begin met een hoeveelheid, bijvoorbeeld 1 portie of 40 ml.',
    'Start with a quantity, for example 1 portion or 40 ml.',
    'Beginne mit einer Menge, zum Beispiel 1 Portion oder 40 ml.',
    'Empieza con una cantidad, por ejemplo 1 ración o 40 ml.'
  ],
  [
    'Ingrediënt met de hoeveelheid per bord, bijvoorbeeld 160 g kabeljauwfilet of 3 blaadjes shiso.',
    'Ingredient with the quantity per plate, for example 160 g cod fillet or 3 shiso leaves.',
    'Zutat mit der Menge pro Teller, zum Beispiel 160 g Kabeljaufilet oder 3 Blätter Shiso.',
    'Ingrediente con la cantidad por plato, por ejemplo 160 g de lomo de bacalao o 3 hojas de shiso.'
  ],
  [
    'Begin met een hoeveelheid, bijvoorbeeld 160 g kabeljauwfilet.',
    'Start with a quantity, for example 160 g cod fillet.',
    'Beginne mit einer Menge, zum Beispiel 160 g Kabeljaufilet.',
    'Empieza con una cantidad, por ejemplo 160 g de lomo de bacalao.'
  ],
  [
    'Dit gerecht verwijderen? Het gaat ook uit je menu’s. Je recepten veranderen niet.',
    'Delete this dish? It is also removed from your menus. Your recipes don’t change.',
    'Dieses Gericht löschen? Es verschwindet auch aus deinen Menüs. Deine Rezepte ändern sich nicht.',
    '¿Eliminar este plato? También sale de tus menús. Tus recetas no cambian.'
  ],
  [
    'Maak eerst een gerecht: een bord uit je recepten en ingrediënten.',
    'First create a dish: a plate made from your recipes and ingredients.',
    'Erstelle zuerst ein Gericht: einen Teller aus deinen Rezepten und Zutaten.',
    'Primero crea un plato: un pase con tus recetas e ingredientes.'
  ],
  ['Welk gerecht?', 'Which dish?', 'Welches Gericht?', '¿Qué plato?'],
  ['Per liter', 'Per litre', 'Pro Liter', 'Por litro'],
  ['Per kilo', 'Per kilo', 'Pro Kilo', 'Por kilo'],
  ['portie', 'portion', 'Portion', 'ración'],
  // ---- Foodcost calculator (2026-11-24, js/features/foodcost-screens.js) ----
  ['Foodcost %', 'Food cost %', 'Wareneinsatzquote', '% de coste'],
  ['Foodcost', 'Food cost', 'Wareneinsatz', 'Escandallo'],
  [
    'Kostprijs per gerecht en per menu.',
    'Cost per dish and per menu.',
    'Wareneinsatz pro Gericht und pro Menü.',
    'Coste por plato y por menú.'
  ],
  [
    'Kostprijs per gerecht en per menu, met je eigen inkoopprijzen. Alleen jij ziet ze.',
    'Cost per dish and per menu, with your own purchase prices. Only you can see them.',
    'Wareneinsatz pro Gericht und pro Menü, mit deinen eigenen Einkaufspreisen. Nur du siehst sie.',
    'Coste por plato y por menú, con tus propios precios de compra. Solo tú los ves.'
  ],
  ['Kostprijs', 'Cost price', 'Wareneinsatz', 'Coste'],
  ['nog geen prijzen', 'no prices yet', 'noch keine Preise', 'aún sin precios'],
  ['minstens', 'at least', 'mindestens', 'como mínimo'],
  ['per portie', 'per portion', 'pro Portion', 'por ración'],
  ['Per portie', 'Per portion', 'Pro Portion', 'Por ración'],
  ['Totaal', 'Total', 'Gesamt', 'Total'],
  ['totaal', 'total', 'gesamt', 'total'],
  ['doel', 'target', 'Ziel', 'objetivo'],
  ['Marge per bord', 'Margin per plate', 'Marge pro Teller', 'Margen por plato'],
  ['factor', 'factor', 'Faktor', 'factor'],
  [
    'Hoeveel porties levert dit recept? Dan rekent Savour de prijs per portie uit.',
    'How many portions does this recipe make? Then Savour works out the price per portion.',
    'Wie viele Portionen ergibt dieses Rezept? Dann rechnet Savour den Preis pro Portion aus.',
    '¿Cuántas raciones da esta receta? Así Savour calcula el precio por ración.'
  ],
  ['Porties invullen', 'Enter portions', 'Portionen eintragen', 'Indicar raciones'],
  [
    'Porties door jou ingevuld bij de kostprijs.',
    'Portions entered by you for the cost price.',
    'Portionen von dir beim Wareneinsatz eingetragen.',
    'Raciones indicadas por ti para el coste.'
  ],
  ['Verkoopprijs per portie', 'Selling price per portion', 'Verkaufspreis pro Portion', 'Precio de venta por ración'],
  ['zonder btw', 'excl. VAT', 'ohne MwSt.', 'sin IVA'],
  ['(zonder btw)', '(excl. VAT)', '(ohne MwSt.)', '(sin IVA)'],
  ['Doel foodcost (%)', 'Target food cost (%)', 'Ziel-Wareneinsatz (%)', 'Objetivo de coste (%)'],
  ['Voorgestelde prijs bij', 'Suggested price at', 'Vorgeschlagener Preis bei', 'Precio sugerido con'],
  ['met btw', 'incl. VAT', 'inkl. MwSt.', 'con IVA'],
  [
    'of meer: nog niet compleet',
    'or more: not complete yet',
    'oder mehr: noch nicht vollständig',
    'o más: aún incompleto'
  ],
  ['Op de kaart', 'On the menu', 'Auf der Karte', 'En la carta'],
  [
    'Boven je doel: deze prijs geeft meer foodcost dan je wilt.',
    'Above your target: this price gives more food cost than you want.',
    'Über deinem Ziel: Bei diesem Preis ist der Wareneinsatz höher als gewünscht.',
    'Por encima de tu objetivo: este precio da más coste del que quieres.'
  ],
  ['Omgerekend', 'Scaled', 'Umgerechnet', 'Escalado'],
  ['Nog niet compleet', 'Not complete yet', 'Noch nicht vollständig', 'Aún incompleto'],
  ['regel', 'line', 'Zeile', 'línea'],
  ['regels', 'lines', 'Zeilen', 'líneas'],
  [
    'Het totaal is daarom een ondergrens; Savour telt nooit een ontbrekende prijs als € 0.',
    'So the total is a minimum; Savour never counts a missing price as € 0.',
    'Die Summe ist daher eine Untergrenze; Savour zählt einen fehlenden Preis nie als 0 €.',
    'Por eso el total es un mínimo; Savour nunca cuenta un precio que falta como 0 €.'
  ],
  ['vast bedrag', 'fixed amount', 'fester Betrag', 'importe fijo'],
  [
    'Prijzen zonder btw. Alleen jij ziet je prijzen, ook in een keukenteam.',
    'Prices excl. VAT. Only you see your prices, also in a kitchen team.',
    'Preise ohne MwSt. Nur du siehst deine Preise, auch im Küchenteam.',
    'Precios sin IVA. Solo tú ves tus precios, también en un equipo de cocina.'
  ],
  ['Alle prijzen', 'All prices', 'Alle Preise', 'Todos los precios'],
  [
    'Vul een bedrag in, bijvoorbeeld 24,50.',
    'Enter an amount, for example 24.50.',
    'Gib einen Betrag ein, zum Beispiel 24,50.',
    'Introduce un importe, por ejemplo 24,50.'
  ],
  [
    'Vul een percentage tussen 1 en 99 in.',
    'Enter a percentage between 1 and 99.',
    'Gib einen Prozentsatz zwischen 1 und 99 ein.',
    'Introduce un porcentaje entre 1 y 99.'
  ],
  [
    'Hoeveel porties levert dit recept? Leeg laten: Savour gebruikt de opbrengst van het recept.',
    'How many portions does this recipe make? Leave empty: Savour uses the recipe’s yield.',
    'Wie viele Portionen ergibt dieses Rezept? Leer lassen: Savour nimmt die Ausbeute des Rezepts.',
    '¿Cuántas raciones da esta receta? Déjalo vacío: Savour usa el rendimiento de la receta.'
  ],
  [
    'Vul een aantal in, bijvoorbeeld 12.',
    'Enter a number, for example 12.',
    'Gib eine Anzahl ein, zum Beispiel 12.',
    'Introduce un número, por ejemplo 12.'
  ],
  [
    'Prijzen invullen kan met Savour Pro.',
    'Entering prices is available with Savour Pro.',
    'Preise eintragen geht mit Savour Pro.',
    'Introducir precios es posible con Savour Pro.'
  ],
  ['voor', 'for', 'für', 'por'],
  ['per stuk', 'per piece', 'pro Stück', 'por unidad'],
  ['per kg', 'per kg', 'pro kg', 'por kg'],
  ['per liter', 'per litre', 'pro Liter', 'por litro'],
  ['(hoogste waarde)', '(highest value)', '(höchster Wert)', '(valor más alto)'],
  ['inkoop', 'purchase', 'Einkauf', 'compra'],
  [
    'niet ingevuld, gerekend met 100%',
    'not entered, calculated at 100%',
    'nicht eingetragen, mit 100 % gerechnet',
    'sin indicar, calculado al 100%'
  ],
  ['Basisrecept', 'Base recipe', 'Grundrezept', 'Receta base'],
  ['Kosten basisrecept', 'Cost of base recipe', 'Kosten Grundrezept', 'Coste receta base'],
  ['Opbrengst basisrecept', 'Yield of base recipe', 'Ausbeute Grundrezept', 'Rendimiento receta base'],
  ['Gebruikt', 'Used', 'Verwendet', 'Usado'],
  ['Deel van het basisrecept', 'Share of the base recipe', 'Anteil am Grundrezept', 'Parte de la receta base'],
  ['Inkoopprijs', 'Purchase price', 'Einkaufspreis', 'Precio de compra'],
  ['Korting leverancier', 'Supplier discount', 'Lieferantenrabatt', 'Descuento del proveedor'],
  ['Prijs per eenheid', 'Price per unit', 'Preis pro Einheit', 'Precio por unidad'],
  ['In het recept', 'In the recipe', 'Im Rezept', 'En la receta'],
  ['Omgerekend naar de prijs', 'Converted to the price', 'Umgerechnet auf den Preis', 'Convertido al precio'],
  ['Opbrengst na schoonmaken', 'Yield after trimming', 'Ausbeute nach dem Putzen', 'Rendimiento tras limpiar'],
  [
    'Opbrengst na schoonmaken (%)',
    'Yield after trimming (%)',
    'Ausbeute nach dem Putzen (%)',
    'Rendimiento tras limpiar (%)'
  ],
  ['Telt bewust niet mee', 'Deliberately not counted', 'Zählt bewusst nicht mit', 'No se cuenta a propósito'],
  ['Kosten van deze regel', 'Cost of this line', 'Kosten dieser Zeile', 'Coste de esta línea'],
  [
    'Savour weet nog niet wat je hiervoor betaalt. Vul de prijs in zoals op je factuur.',
    'Savour doesn’t know yet what you pay for this. Enter the price as on your invoice.',
    'Savour weiß noch nicht, was du dafür bezahlst. Trag den Preis wie auf deiner Rechnung ein.',
    'Savour aún no sabe lo que pagas por esto. Introduce el precio como en tu factura.'
  ],
  [
    'Er staat nog geen prijs bij dit product.',
    'This product has no price yet.',
    'Dieses Produkt hat noch keinen Preis.',
    'Este producto aún no tiene precio.'
  ],
  [
    'Er staat geen hoeveelheid in deze regel. Kies of hij niet meetelt of een vast bedrag krijgt, of zet een hoeveelheid in het recept.',
    'This line has no quantity. Choose whether it doesn’t count or gets a fixed amount, or add a quantity to the recipe.',
    'Diese Zeile hat keine Menge. Wähle, ob sie nicht mitzählt oder einen festen Betrag bekommt, oder trag eine Menge ins Rezept ein.',
    'Esta línea no tiene cantidad. Elige si no cuenta o recibe un importe fijo, o pon una cantidad en la receta.'
  ],
  [
    'Het recept rekent in liters of lepels, de prijs in kilo’s (of andersom). Vul in hoeveel 1 liter weegt.',
    'The recipe uses litres or spoons, the price kilos (or the other way round). Enter what 1 litre weighs.',
    'Das Rezept rechnet in Litern oder Löffeln, der Preis in Kilo (oder umgekehrt). Trag ein, wie viel 1 Liter wiegt.',
    'La receta usa litros o cucharadas y el precio kilos (o al revés). Indica cuánto pesa 1 litro.'
  ],
  [
    'Het recept rekent in stuks, de prijs in kilo’s (of andersom). Vul in hoeveel 1 stuk weegt.',
    'The recipe uses pieces, the price kilos (or the other way round). Enter what 1 piece weighs.',
    'Das Rezept rechnet in Stück, der Preis in Kilo (oder umgekehrt). Trag ein, wie viel 1 Stück wiegt.',
    'La receta usa unidades y el precio kilos (o al revés). Indica cuánto pesa 1 unidad.'
  ],
  [
    'De hoeveelheid past niet bij de opbrengst van het basisrecept (bijvoorbeeld gram tegenover liter). Vul bij het basisrecept in hoeveel 1 liter weegt.',
    'The quantity doesn’t match the yield of the base recipe (for example grams against litres). Enter what 1 litre of the base recipe weighs.',
    'Die Menge passt nicht zur Ausbeute des Grundrezepts (zum Beispiel Gramm gegenüber Liter). Trag beim Grundrezept ein, wie viel 1 Liter wiegt.',
    'La cantidad no encaja con el rendimiento de la receta base (por ejemplo gramos frente a litros). Indica cuánto pesa 1 litro de la receta base.'
  ],
  [
    'Vul in hoeveel deze eenheid weegt.',
    'Enter what this unit weighs.',
    'Trag ein, wie viel diese Einheit wiegt.',
    'Indica cuánto pesa esta unidad.'
  ],
  [
    'Het basisrecept is zelf nog niet compleet. Open het en vul daar de ontbrekende prijzen in.',
    'The base recipe itself is not complete yet. Open it and fill in the missing prices there.',
    'Das Grundrezept selbst ist noch nicht vollständig. Öffne es und trag dort die fehlenden Preise ein.',
    'La receta base aún no está completa. Ábrela e introduce allí los precios que faltan.'
  ],
  [
    'Het basisrecept heeft geen opbrengst die Savour kan lezen, zoals "2 liter" of "10 porties".',
    'The base recipe has no yield Savour can read, such as "2 litres" or "10 portions".',
    'Das Grundrezept hat keine Ausbeute, die Savour lesen kann, etwa „2 Liter“ oder „10 Portionen“.',
    'La receta base no tiene un rendimiento que Savour pueda leer, como "2 litros" o "10 raciones".'
  ],
  [
    'Dit basisrecept gebruikt dit recept zelf weer. Savour telt het daarom niet mee.',
    'This base recipe uses this recipe itself again. So Savour does not count it.',
    'Dieses Grundrezept verwendet wiederum dieses Rezept. Savour zählt es daher nicht mit.',
    'Esta receta base vuelve a usar esta misma receta. Por eso Savour no la cuenta.'
  ],
  ['Prijs of product aanpassen', 'Change price or product', 'Preis oder Produkt ändern', 'Cambiar precio o producto'],
  ['Prijs invullen', 'Enter price', 'Preis eintragen', 'Introducir precio'],
  ['Gewicht per liter invullen', 'Enter weight per litre', 'Gewicht pro Liter eintragen', 'Indicar peso por litro'],
  ['Weer gewoon meetellen', 'Count normally again', 'Wieder normal mitzählen', 'Volver a contar normalmente'],
  ['Telt niet mee', 'Don’t count', 'Zählt nicht mit', 'No contar'],
  ['Vast bedrag', 'Fixed amount', 'Fester Betrag', 'Importe fijo'],
  [
    'Vast bedrag voor deze regel in het hele recept (zonder btw), bijvoorbeeld 0,10 voor wat zout en peper.',
    'Fixed amount for this line in the whole recipe (excl. VAT), for example 0.10 for some salt and pepper.',
    'Fester Betrag für diese Zeile im ganzen Rezept (ohne MwSt.), zum Beispiel 0,10 für etwas Salz und Pfeffer.',
    'Importe fijo para esta línea en toda la receta (sin IVA), por ejemplo 0,10 para algo de sal y pimienta.'
  ],
  [
    'Vul een bedrag in, bijvoorbeeld 0,10.',
    'Enter an amount, for example 0.10.',
    'Gib einen Betrag ein, zum Beispiel 0,10.',
    'Introduce un importe, por ejemplo 0,10.'
  ],
  [
    'Hoeveel kilo weegt 1 liter van dit basisrecept? Bijvoorbeeld 1 voor een saus of fond, 1,3 voor een siroop.',
    'How many kilos does 1 litre of this base recipe weigh? For example 1 for a sauce or stock, 1.3 for a syrup.',
    'Wie viel Kilo wiegt 1 Liter dieses Grundrezepts? Zum Beispiel 1 für eine Sauce oder einen Fond, 1,3 für einen Sirup.',
    '¿Cuántos kilos pesa 1 litro de esta receta base? Por ejemplo 1 para una salsa o un fondo, 1,3 para un almíbar.'
  ],
  [
    'Vul een getal in, bijvoorbeeld 1,05.',
    'Enter a number, for example 1.05.',
    'Gib eine Zahl ein, zum Beispiel 1,05.',
    'Introduce un número, por ejemplo 1,05.'
  ],
  ['Prijs en product', 'Price and product', 'Preis und Produkt', 'Precio y producto'],
  ['Geen leverancier', 'No supplier', 'Kein Lieferant', 'Sin proveedor'],
  ['Nieuwe leverancier…', 'New supplier…', 'Neuer Lieferant…', 'Nuevo proveedor…'],
  ['Prijshistorie', 'Price history', 'Preisverlauf', 'Historial de precios'],
  [
    'Gescheiden door komma’s. Elke naam koppelt de ingrediëntregels met die naam aan deze prijs.',
    'Separated by commas. Each name links the ingredient lines with that name to this price.',
    'Durch Kommas getrennt. Jeder Name verknüpft die Zutatenzeilen mit diesem Namen mit diesem Preis.',
    'Separados por comas. Cada nombre vincula las líneas de ingredientes con ese nombre a este precio.'
  ],
  [
    'Nieuwe prijs (de oude blijft bewaard)',
    'New price (the old one is kept)',
    'Neuer Preis (der alte bleibt gespeichert)',
    'Nuevo precio (el anterior se guarda)'
  ],
  ['Prijs', 'Price', 'Preis', 'Precio'],
  ['Leverancier', 'Supplier', 'Lieferant', 'Proveedor'],
  [
    'Verpakking zoals op de factuur',
    'Pack size as on the invoice',
    'Gebinde wie auf der Rechnung',
    'Envase como en la factura'
  ],
  [
    'Bijv. doos 6 × 1 kg, fles 0,75 l, per stuk',
    'E.g. box 6 × 1 kg, bottle 0.75 l, per piece',
    'Z. B. Karton 6 × 1 kg, Flasche 0,75 l, pro Stück',
    'P. ej. caja 6 × 1 kg, botella 0,75 l, por unidad'
  ],
  ['Inhoud', 'Contents', 'Inhalt', 'Contenido'],
  ['Prijs zonder btw (€)', 'Price excl. VAT (€)', 'Preis ohne MwSt. (€)', 'Precio sin IVA (€)'],
  ['Prijs zonder btw', 'Price excl. VAT', 'Preis ohne MwSt.', 'Precio sin IVA'],
  [
    'Laat de prijs leeg om niets te veranderen.',
    'Leave the price empty to change nothing.',
    'Lass den Preis leer, um nichts zu ändern.',
    'Deja el precio vacío para no cambiar nada.'
  ],
  ['Geldig vanaf', 'Valid from', 'Gültig ab', 'Válido desde'],
  [
    'Leeg: Savour rekent met 100% en zegt dat erbij.',
    'Empty: Savour calculates with 100% and says so.',
    'Leer: Savour rechnet mit 100 % und sagt das dazu.',
    'Vacío: Savour calcula con el 100% y lo indica.'
  ],
  ['Gangbaar', 'Common', 'Üblich', 'Habitual'],
  ['1 stuk weegt (g)', '1 piece weighs (g)', '1 Stück wiegt (g)', '1 unidad pesa (g)'],
  ['1 liter weegt (kg)', '1 litre weighs (kg)', '1 Liter wiegt (kg)', '1 litro pesa (kg)'],
  ['weegt (g)', 'weighs (g)', 'wiegt (g)', 'pesa (g)'],
  [
    'Alleen nodig als het recept in stuks of lepels rekent en de prijs in kilo’s (of andersom). Savour vult dit nooit zelf in.',
    'Only needed if the recipe uses pieces or spoons and the price kilos (or the other way round). Savour never fills this in itself.',
    'Nur nötig, wenn das Rezept in Stück oder Löffeln rechnet und der Preis in Kilo (oder umgekehrt). Savour trägt das nie selbst ein.',
    'Solo hace falta si la receta usa unidades o cucharadas y el precio kilos (o al revés). Savour nunca lo rellena por sí mismo.'
  ],
  ['Product verwijderen', 'Delete product', 'Produkt löschen', 'Eliminar producto'],
  ['Vul een naam in.', 'Enter a name.', 'Gib einen Namen ein.', 'Introduce un nombre.'],
  [
    'Controleer de getallen: opbrengst tussen 1 en 100%, gewichten groter dan 0.',
    'Check the numbers: yield between 1 and 100%, weights greater than 0.',
    'Prüfe die Zahlen: Ausbeute zwischen 1 und 100 %, Gewichte größer als 0.',
    'Revisa los números: rendimiento entre 1 y 100%, pesos mayores que 0.'
  ],
  [
    'Vul een prijs in, bijvoorbeeld 18,90.',
    'Enter a price, for example 18.90.',
    'Gib einen Preis ein, zum Beispiel 18,90.',
    'Introduce un precio, por ejemplo 18,90.'
  ],
  [
    'Vul de inhoud van de verpakking in, bijvoorbeeld 6 kg.',
    'Enter the contents of the pack, for example 6 kg.',
    'Gib den Inhalt des Gebindes ein, zum Beispiel 6 kg.',
    'Introduce el contenido del envase, por ejemplo 6 kg.'
  ],
  [
    'Deze prijs verwijderen? Gebruik dit alleen voor een vergissing: een nieuwe prijs voeg je toe, dan blijft de oude bewaard.',
    'Delete this price? Only use this for a mistake: add a new price instead, then the old one is kept.',
    'Diesen Preis löschen? Nur bei einem Versehen: Einen neuen Preis fügst du hinzu, dann bleibt der alte gespeichert.',
    '¿Eliminar este precio? Úsalo solo para un error: un precio nuevo se añade y el anterior se guarda.'
  ],
  [
    'Product en alle prijzen verwijderen? Je recepten veranderen niet.',
    'Delete the product and all prices? Your recipes don’t change.',
    'Produkt und alle Preise löschen? Deine Rezepte ändern sich nicht.',
    '¿Eliminar el producto y todos los precios? Tus recetas no cambian.'
  ],
  ['Naam van de leverancier', 'Name of the supplier', 'Name des Lieferanten', 'Nombre del proveedor'],
  [
    'Korting die je bij deze leverancier hebt afgesproken, in procenten. Leeg of 0: geen korting.',
    'Discount you agreed with this supplier, in percent. Empty or 0: no discount.',
    'Rabatt, den du mit diesem Lieferanten vereinbart hast, in Prozent. Leer oder 0: kein Rabatt.',
    'Descuento acordado con este proveedor, en porcentaje. Vacío o 0: sin descuento.'
  ],
  [
    'Vul een percentage tussen 0 en 99 in.',
    'Enter a percentage between 0 and 99.',
    'Gib einen Prozentsatz zwischen 0 und 99 ein.',
    'Introduce un porcentaje entre 0 y 99.'
  ],
  [
    'De foodcost calculator staat klaar, maar de database is nog niet bijgewerkt. Probeer het later nog eens.',
    'The food cost calculator is ready, but the database has not been updated yet. Please try again later.',
    'Der Kalkulator ist bereit, aber die Datenbank ist noch nicht aktualisiert. Versuch es später noch einmal.',
    'La calculadora está lista, pero la base de datos aún no se ha actualizado. Inténtalo más tarde.'
  ],
  ['Kostprijs per gerecht', 'Food cost per dish', 'Wareneinsatz pro Gericht', 'Escandallo por plato'],
  [
    'Savour rekent de kostprijs van je gerechten uit met de recepten die er al staan: per portie, door basisrecepten heen, met je eigen inkoopprijzen en korting. Een ontbrekende prijs telt nooit als € 0. Alleen jij ziet je prijzen.',
    'Savour works out the cost of your dishes from the recipes already there: per portion, through base recipes, with your own purchase prices and discount. A missing price never counts as € 0. Only you see your prices.',
    'Savour rechnet den Wareneinsatz deiner Gerichte mit den vorhandenen Rezepten aus: pro Portion, über Grundrezepte hinweg, mit deinen eigenen Einkaufspreisen und Rabatten. Ein fehlender Preis zählt nie als 0 €. Nur du siehst deine Preise.',
    'Savour calcula el coste de tus platos con las recetas que ya tienes: por ración, a través de las recetas base, con tus propios precios de compra y descuentos. Un precio que falta nunca cuenta como 0 €. Solo tú ves tus precios.'
  ],
  ['Gerechten', 'Dishes', 'Gerichte', 'Platos'],
  ['Met prijzen', 'With prices', 'Mit Preisen', 'Con precios'],
  ['Niet compleet', 'Not complete', 'Nicht vollständig', 'Incompletos'],
  ['Boven doel', 'Above target', 'Über Ziel', 'Por encima del objetivo'],
  ['Nog zonder prijzen', 'No prices yet', 'Noch ohne Preise', 'Aún sin precios'],
  [
    'Nog geen prijzen. Begin bij Ingrediënten: daar staan de ingrediënten die het vaakst in je recepten voorkomen. Of open een recept en klik bij Kostprijs op een regel.',
    'No prices yet. Start at Ingredients: it lists the ingredients used most often in your recipes. Or open a recipe and click a line under Cost price.',
    'Noch keine Preise. Fang bei Zutaten an: Dort stehen die Zutaten, die am häufigsten in deinen Rezepten vorkommen. Oder öffne ein Rezept und klick unter Wareneinsatz auf eine Zeile.',
    'Aún no hay precios. Empieza en Ingredientes: ahí están los ingredientes que más aparecen en tus recetas. O abre una receta y pulsa una línea en Coste.'
  ],
  ['Naar ingrediënten', 'To ingredients', 'Zu den Zutaten', 'Ir a ingredientes'],
  ['Verkoopprijs', 'Selling price', 'Verkaufspreis', 'Precio de venta'],
  ['open', 'open', 'offen', 'pendientes'],
  ['boven doel', 'above target', 'über Ziel', 'por encima del objetivo'],
  [
    'Geen recepten in deze lijst.',
    'No recipes in this list.',
    'Keine Rezepte in dieser Liste.',
    'No hay recetas en esta lista.'
  ],
  ['Nog in te vullen', 'Still to fill in', 'Noch einzutragen', 'Por completar'],
  [
    'Het vaakst gebruikt bovenaan: daar levert een prijs het meeste op.',
    'Most used at the top: that’s where a price helps most.',
    'Am häufigsten verwendet oben: Dort bringt ein Preis am meisten.',
    'Los más usados arriba: ahí un precio aporta más.'
  ],
  ['recept', 'recipe', 'Rezept', 'receta'],
  ['recepten', 'recipes', 'Rezepte', 'recetas'],
  ['prijs invullen', 'enter price', 'Preis eintragen', 'introducir precio'],
  ['geen hoeveelheid', 'no quantity', 'keine Menge', 'sin cantidad'],
  ['gewicht per liter?', 'weight per litre?', 'Gewicht pro Liter?', '¿peso por litro?'],
  ['gewicht per stuk?', 'weight per piece?', 'Gewicht pro Stück?', '¿peso por unidad?'],
  ['^gewicht per (.+)\\?$', 'weight per $1?', 'Gewicht pro $1?', '¿peso por $1?'],
  ['omrekening?', 'conversion?', 'Umrechnung?', '¿conversión?'],
  ['basisrecept niet compleet', 'base recipe incomplete', 'Grundrezept unvollständig', 'receta base incompleta'],
  ['opbrengst basisrecept?', 'yield of base recipe?', 'Ausbeute Grundrezept?', '¿rendimiento receta base?'],
  ['kring', 'loop', 'Kreislauf', 'bucle'],
  ['telt niet mee', 'not counted', 'zählt nicht', 'no cuenta'],
  ['Je prijzen', 'Your prices', 'Deine Preise', 'Tus precios'],
  ['Prijslijst inladen', 'Load price list', 'Preisliste laden', 'Cargar lista de precios'],
  ['Product toevoegen', 'Add product', 'Produkt hinzufügen', 'Añadir producto'],
  ['Inkoop', 'Purchase', 'Einkauf', 'Compra'],
  ['Per eenheid', 'Per unit', 'Pro Einheit', 'Por unidad'],
  ['geen prijs', 'no price', 'kein Preis', 'sin precio'],
  ['Nog geen prijzen.', 'No prices yet.', 'Noch keine Preise.', 'Aún no hay precios.'],
  ['Leverancier toevoegen', 'Add supplier', 'Lieferant hinzufügen', 'Añadir proveedor'],
  [
    'De korting die je met een leverancier hebt afgesproken, telt bij elke prijs van die leverancier. De lijstprijs blijft zo herkenbaar.',
    'The discount you agreed with a supplier applies to every price from that supplier. That way the list price stays recognisable.',
    'Der mit einem Lieferanten vereinbarte Rabatt gilt für jeden Preis dieses Lieferanten. So bleibt der Listenpreis erkennbar.',
    'El descuento acordado con un proveedor se aplica a cada precio de ese proveedor. Así el precio de lista sigue siendo reconocible.'
  ],
  ['korting', 'discount', 'Rabatt', 'descuento'],
  ['geen korting', 'no discount', 'kein Rabatt', 'sin descuento'],
  ['prijs', 'price', 'Preis', 'precio'],
  ['prijzen', 'prices', 'Preise', 'precios'],
  ['Nog geen leveranciers.', 'No suppliers yet.', 'Noch keine Lieferanten.', 'Aún no hay proveedores.'],
  [
    'Standaard voor al je gerechten',
    'Default for all your dishes',
    'Standard für alle deine Gerichte',
    'Valor por defecto para todos tus platos'
  ],
  [
    '30% is netjes voor fine dining; banqueting en grote aantallen zitten vaak lager. Per gerecht kun je een ander doel kiezen.',
    '30% is good for fine dining; banqueting and large volumes are often lower. You can choose a different target per dish.',
    '30 % ist gut für Fine Dining; Bankett und große Mengen liegen oft niedriger. Pro Gericht kannst du ein anderes Ziel wählen.',
    'El 30% está bien para alta cocina; banquetes y grandes cantidades suelen estar por debajo. Puedes elegir otro objetivo por plato.'
  ],
  ['Btw op eten (%)', 'VAT on food (%)', 'MwSt. auf Speisen (%)', 'IVA en comida (%)'],
  [
    'Savour rekent altijd zonder btw. De btw gebruikt het alleen om de prijs op de kaart te tonen.',
    'Savour always calculates excl. VAT. It only uses VAT to show the menu price.',
    'Savour rechnet immer ohne MwSt. Die MwSt. nutzt es nur, um den Preis auf der Karte zu zeigen.',
    'Savour siempre calcula sin IVA. Solo usa el IVA para mostrar el precio en carta.'
  ],
  ['Menu’s', 'Menus', 'Menüs', 'Menús'],
  ['Menu’s en kaarten', 'Menus and cards', 'Menüs und Karten', 'Menús y cartas'],
  ['Menu maken', 'Create menu', 'Menü erstellen', 'Crear menú'],
  [
    'Een kaart: losse gerechten met hun verkoopprijs, en met je verkoopcijfers de menu engineering. Een arrangement: een vaste prijs voor alle gangen samen.',
    'A card: single dishes with their selling price, and menu engineering with your sales figures. A set menu: one fixed price for all courses together.',
    'Eine Karte: einzelne Gerichte mit Verkaufspreis, und mit deinen Verkaufszahlen das Menu Engineering. Ein Menü: ein fester Preis für alle Gänge zusammen.',
    'Una carta: platos sueltos con su precio de venta y, con tus cifras de venta, la ingeniería de menú. Un menú cerrado: un precio fijo para todos los platos juntos.'
  ],
  ['Nog geen menu’s.', 'No menus yet.', 'Noch keine Menüs.', 'Aún no hay menús.'],
  [
    'Naam van het menu of de kaart',
    'Name of the menu or card',
    'Name des Menüs oder der Karte',
    'Nombre del menú o la carta'
  ],
  ['Wat voor menu?', 'What kind of menu?', 'Was für ein Menü?', '¿Qué tipo de menú?'],
  [
    'Losse gerechten, met menu engineering',
    'Single dishes, with menu engineering',
    'Einzelne Gerichte, mit Menu Engineering',
    'Platos sueltos, con ingeniería de menú'
  ],
  ['Arrangement', 'Set menu', 'Menü', 'Menú cerrado'],
  [
    'Vaste prijs voor alle gangen samen',
    'Fixed price for all courses together',
    'Fester Preis für alle Gänge zusammen',
    'Precio fijo para todos los platos juntos'
  ],
  ['gerecht', 'dish', 'Gericht', 'plato'],
  ['gerechten', 'dishes', 'Gerichte', 'platos'],
  ['Gerecht toevoegen', 'Add dish', 'Gericht hinzufügen', 'Añadir plato'],
  ['porties?', 'portions?', 'Portionen?', '¿raciones?'],
  ['Kostprijs arrangement', 'Cost of set menu', 'Wareneinsatz Menü', 'Coste del menú'],
  ['Voeg de gangen toe.', 'Add the courses.', 'Füge die Gänge hinzu.', 'Añade los platos.'],
  ['prijs?', 'price?', 'Preis?', '¿precio?'],
  ['Gerecht', 'Dish', 'Gericht', 'Plato'],
  ['Marge', 'Margin', 'Marge', 'Margen'],
  ['Verkocht', 'Sold', 'Verkauft', 'Vendidos'],
  [
    'Menu engineering volgens Kasavana en Smith: populair is minstens 70% van een gelijk aandeel',
    'Menu engineering after Kasavana and Smith: popular means at least 70% of an equal share',
    'Menu Engineering nach Kasavana und Smith: beliebt ist mindestens 70 % eines gleichen Anteils',
    'Ingeniería de menú según Kasavana y Smith: popular es al menos el 70% de una cuota igual'
  ],
  ['van de verkoop', 'of sales', 'des Verkaufs', 'de las ventas'],
  [
    'winstgevend is een marge van minstens het gewogen gemiddelde',
    'profitable means a margin of at least the weighted average',
    'profitabel ist eine Marge von mindestens dem gewichteten Durchschnitt',
    'rentable es un margen de al menos la media ponderada'
  ],
  [
    'populair en winstgevend: zo laten',
    'popular and profitable: keep as is',
    'beliebt und profitabel: so lassen',
    'popular y rentable: dejarlo así'
  ],
  [
    'populair, weinig marge: kijk naar portie of prijs',
    'popular, low margin: look at portion or price',
    'beliebt, wenig Marge: Portion oder Preis prüfen',
    'popular, poco margen: revisa ración o precio'
  ],
  [
    'winstgevend, weinig verkocht: betere plek of beschrijving',
    'profitable, few sold: better place or description',
    'profitabel, wenig verkauft: bessere Platzierung oder Beschreibung',
    'rentable, pocas ventas: mejor sitio o descripción'
  ],
  [
    'weinig verkocht en weinig marge: vervangen?',
    'few sold and low margin: replace?',
    'wenig verkauft und wenig Marge: ersetzen?',
    'pocas ventas y poco margen: ¿sustituir?'
  ],
  [
    'gerecht telt nog niet mee: kostprijs niet compleet of geen verkoopprijs.',
    'dish doesn’t count yet: cost incomplete or no selling price.',
    'Gericht zählt noch nicht: Wareneinsatz unvollständig oder kein Verkaufspreis.',
    'plato aún no cuenta: coste incompleto o sin precio de venta.'
  ],
  [
    'gerechten tellen nog niet mee: kostprijs niet compleet of geen verkoopprijs.',
    'dishes don’t count yet: cost incomplete or no selling price.',
    'Gerichte zählen noch nicht: Wareneinsatz unvollständig oder kein Verkaufspreis.',
    'platos aún no cuentan: coste incompleto o sin precio de venta.'
  ],
  [
    'Vul per gerecht in hoe vaak het verkocht is (bijvoorbeeld uit je kassa over een maand). Dan deelt Savour je kaart in: Stars, Plowhorses, Puzzles en Dogs.',
    'Enter per dish how often it was sold (for example from your till over a month). Then Savour sorts your card into Stars, Plowhorses, Puzzles and Dogs.',
    'Trag pro Gericht ein, wie oft es verkauft wurde (zum Beispiel aus deiner Kasse über einen Monat). Dann teilt Savour deine Karte ein: Stars, Plowhorses, Puzzles und Dogs.',
    'Indica por plato cuántas veces se vendió (por ejemplo de tu caja durante un mes). Así Savour clasifica tu carta: Stars, Plowhorses, Puzzles y Dogs.'
  ],
  ['Voeg gerechten toe.', 'Add dishes.', 'Füge Gerichte hinzu.', 'Añade platos.'],
  [
    'Dit gerecht staat al in dit menu.',
    'This dish is already on this menu.',
    'Dieses Gericht ist schon in diesem Menü.',
    'Este plato ya está en este menú.'
  ],
  [
    'Vul een aantal in, bijvoorbeeld 120.',
    'Enter a number, for example 120.',
    'Gib eine Anzahl ein, zum Beispiel 120.',
    'Introduce un número, por ejemplo 120.'
  ],
  [
    'Prijs van het arrangement per persoon, zonder btw',
    'Price of the set menu per person, excl. VAT',
    'Preis des Menüs pro Person, ohne MwSt.',
    'Precio del menú por persona, sin IVA'
  ],
  ['Naam aanpassen', 'Change name', 'Namen ändern', 'Cambiar nombre'],
  [
    'Periode van de verkoopcijfers',
    'Period of the sales figures',
    'Zeitraum der Verkaufszahlen',
    'Periodo de las cifras de venta'
  ],
  ['Menu archiveren', 'Archive menu', 'Menü archivieren', 'Archivar menú'],
  [
    'Over welke periode gaan de verkoopcijfers? Bijvoorbeeld: november 2026',
    'Which period do the sales figures cover? For example: November 2026',
    'Welchen Zeitraum umfassen die Verkaufszahlen? Zum Beispiel: November 2026',
    '¿Qué periodo cubren las cifras de venta? Por ejemplo: noviembre 2026'
  ],
  [
    'Dit menu archiveren? Er wordt niets verwijderd.',
    'Archive this menu? Nothing is deleted.',
    'Dieses Menü archivieren? Es wird nichts gelöscht.',
    '¿Archivar este menú? No se elimina nada.'
  ],
  ['Kaart (voorbeeld)', 'Card (example)', 'Karte (Beispiel)', 'Carta (ejemplo)'],
  ['Groothandel', 'Wholesaler', 'Großhändler', 'Mayorista'],
  ['Grondstoffen vandaag', 'Ingredients today', 'Waren heute', 'Materia prima hoy'],
  [
    'Alleen onderdelen met een gekoppeld recept en een portie per couvert tellen mee.',
    'Only items with a linked recipe and a portion per cover count.',
    'Nur Posten mit verknüpftem Rezept und einer Portion pro Gedeck zählen.',
    'Solo cuentan los elementos con una receta vinculada y una ración por cubierto.'
  ],
  ['onderdeel telt niet mee.', 'item doesn’t count.', 'Posten zählt nicht.', 'elemento no cuenta.'],
  ['onderdelen tellen niet mee.', 'items don’t count.', 'Posten zählen nicht.', 'elementos no cuentan.'],
  [
    'recept is nog niet compleet.',
    'recipe is not complete yet.',
    'Rezept ist noch nicht vollständig.',
    'receta aún no está completa.'
  ],
  [
    'recepten zijn nog niet compleet.',
    'recipes are not complete yet.',
    'Rezepte sind noch nicht vollständig.',
    'recetas aún no están completas.'
  ],
  [
    'Alleen jij ziet deze bedragen.',
    'Only you see these amounts.',
    'Nur du siehst diese Beträge.',
    'Solo tú ves estos importes.'
  ],
  [
    'Een prijslijst van je leverancier als Excel (.xlsx) of CSV, of geplakt uit een e-mail. Savour leest de kolommen; daarna keur je elke regel zelf goed. Er wordt niets opgeslagen voordat jij dat doet.',
    'A price list from your supplier as Excel (.xlsx) or CSV, or pasted from an email. Savour reads the columns; then you approve every line yourself. Nothing is saved before you do.',
    'Eine Preisliste deines Lieferanten als Excel (.xlsx) oder CSV, oder aus einer E-Mail eingefügt. Savour liest die Spalten; danach genehmigst du jede Zeile selbst. Nichts wird gespeichert, bevor du das tust.',
    'Una lista de precios de tu proveedor en Excel (.xlsx) o CSV, o pegada de un correo. Savour lee las columnas; después apruebas tú cada línea. No se guarda nada antes.'
  ],
  ['Of plak de lijst hier', 'Or paste the list here', 'Oder füge die Liste hier ein', 'O pega la lista aquí'],
  [
    'Dit bestand kon niet worden geopend. Sla het opnieuw op als .xlsx of .csv, of plak de tekst.',
    'This file couldn’t be opened. Save it again as .xlsx or .csv, or paste the text.',
    'Diese Datei konnte nicht geöffnet werden. Speichere sie neu als .xlsx oder .csv, oder füge den Text ein.',
    'No se pudo abrir este archivo. Guárdalo de nuevo como .xlsx o .csv, o pega el texto.'
  ],
  [
    'Plak eerst de prijslijst.',
    'Paste the price list first.',
    'Füge zuerst die Preisliste ein.',
    'Pega primero la lista de precios.'
  ],
  ['geplakte tekst', 'pasted text', 'eingefügter Text', 'texto pegado'],
  [
    'Savour vond geen regels in deze lijst.',
    'Savour found no lines in this list.',
    'Savour hat keine Zeilen in dieser Liste gefunden.',
    'Savour no encontró líneas en esta lista.'
  ],
  ['^Kolom (\\d+): (.*)$', 'Column $1: $2', 'Spalte $1: $2', 'Columna $1: $2'],
  ['verpakking?', 'pack size?', 'Gebinde?', '¿envase?'],
  ['nieuw product', 'new product', 'neues Produkt', 'producto nuevo'],
  ['Prijslijst controleren', 'Check price list', 'Preisliste prüfen', 'Revisar lista de precios'],
  [
    'Kijk na wat Savour las. Aangevinkt wordt opgeslagen als nieuwe prijs; de oude prijzen blijven bewaard. Vink alleen aan wat klopt. Een regel zonder leesbare verpakking kan niet: vul die prijs met de hand in.',
    'Check what Savour read. Ticked lines are saved as a new price; the old prices are kept. Only tick what is right. A line without a readable pack size can’t be used: enter that price by hand.',
    'Prüfe, was Savour gelesen hat. Angehakte Zeilen werden als neuer Preis gespeichert; die alten Preise bleiben erhalten. Hak nur an, was stimmt. Eine Zeile ohne lesbares Gebinde geht nicht: Trag diesen Preis von Hand ein.',
    'Revisa lo que leyó Savour. Lo marcado se guarda como precio nuevo; los anteriores se conservan. Marca solo lo correcto. Una línea sin envase legible no se puede usar: introduce ese precio a mano.'
  ],
  ['Verpakking', 'Pack size', 'Gebinde', 'Envase'],
  ['Prijzen in deze lijst', 'Prices in this list', 'Preise in dieser Liste', 'Precios de esta lista'],
  [
    '^met ([\\d.,]+%) btw \\(Savour haalt die eraf\\)$',
    'incl. $1 VAT (Savour removes it)',
    'inkl. $1 MwSt. (Savour rechnet sie heraus)',
    'con $1 de IVA (Savour lo descuenta)'
  ],
  ['Alles met verpakking aanvinken', 'Tick all with a pack size', 'Alle mit Gebinde anhaken', 'Marcar todo con envase'],
  ['Niets aanvinken', 'Tick nothing', 'Nichts anhaken', 'No marcar nada'],
  [
    'Alleen de eerste 400 regels staan hier.',
    'Only the first 400 lines are shown here.',
    'Hier stehen nur die ersten 400 Zeilen.',
    'Aquí solo aparecen las primeras 400 líneas.'
  ],
  ['prijs opslaan', 'save price', 'Preis speichern', 'guardar precio'],
  ['prijzen opslaan', 'save prices', 'Preise speichern', 'guardar precios'],
  [
    '^(\\d+) prijs opgeslagen · (\\d+) gerecht(?:en)? duurder · (\\d+) boven doel$',
    '$1 price saved · $2 dish(es) more expensive · $3 above target',
    '$1 Preis gespeichert · $2 Gericht(e) teurer · $3 über Ziel',
    '$1 precio guardado · $2 plato(s) más caro(s) · $3 por encima del objetivo'
  ],
  [
    '^(\\d+) prijzen opgeslagen · (\\d+) gerecht(?:en)? duurder · (\\d+) boven doel$',
    '$1 prices saved · $2 dish(es) more expensive · $3 above target',
    '$1 Preise gespeichert · $2 Gericht(e) teurer · $3 über Ziel',
    '$1 precios guardados · $2 plato(s) más caro(s) · $3 por encima del objetivo'
  ],
  ['Ingeladen prijslijsten', 'Loaded price lists', 'Geladene Preislisten', 'Listas de precios cargadas'],
  [
    'Opslaan lukt alleen met Savour Pro.',
    'Saving only works with Savour Pro.',
    'Speichern geht nur mit Savour Pro.',
    'Guardar solo es posible con Savour Pro.'
  ],
  [
    'Verwijderen lukte niet. Probeer het opnieuw.',
    'Deleting failed. Please try again.',
    'Löschen hat nicht geklappt. Versuch es noch einmal.',
    'No se pudo eliminar. Inténtalo de nuevo.'
  ],
  ['stuk', 'piece', 'Stück', 'unidad'],
  ['stuks', 'pieces', 'Stück', 'unidades'],
  ['Leveranciers', 'Suppliers', 'Lieferanten', 'Proveedores'],
  // ---- Fase 4: lege controle na weghalen (2026-11-19) ----
  [
    'Je hebt alle recepten weggehaald. Er wordt niets opgeslagen.',
    'You removed all recipes. Nothing will be saved.',
    'Du hast alle Rezepte entfernt. Es wird nichts gespeichert.',
    'Has quitado todas las recetas. No se guardará nada.'
  ],
  // ---- Fase 3: MEP op Pro-pagina, AI-teller in losse zinnen (2026-11-19) ----
  [
    'In de proefweek leest de AI tot 15 imports.',
    'In the trial week the AI reads up to 15 imports.',
    'In der Testwoche liest die KI bis zu 15 Importe.',
    'En la semana de prueba la IA lee hasta 15 importaciones.'
  ],
  [
    'Mep-lijsten maken en beheren',
    'Create and manage prep lists',
    'MEP-Listen erstellen und verwalten',
    'Crear y gestionar listas MEP'
  ],
  [
    'Afvinken op een mep-lijst in een keukenteam',
    'Tick off on a prep list in a kitchen team',
    'Auf einer MEP-Liste im Küchenteam abhaken',
    'Marcar en una lista MEP de un equipo de cocina'
  ],
  ['proefperiode', 'trial', 'Testphase', 'periodo de prueba'],
  [
    'Eerst leest de Savour-lezer alles, gratis. Alleen waar die twijfelt, leest de AI automatisch na: alleen dat telt mee.',
    'First the Savour reader reads everything, for free. Only where it is unsure does the AI check automatically: only that counts.',
    'Zuerst liest der Savour-Leser alles, kostenlos. Nur wo er unsicher ist, liest die KI automatisch nach: nur das zählt.',
    'Primero el lector de Savour lo lee todo, gratis. Solo donde duda, la IA revisa automáticamente: solo eso cuenta.'
  ],
  // ---- Fase 2: losse zinnen, voorwaarden bij aanmelden (2026-11-18) ----
  [
    'Met een account ga je akkoord met:',
    'By creating an account you agree to:',
    'Mit einem Konto stimmst du zu:',
    'Al crear una cuenta aceptas:'
  ],
  [
    'Savour vond alleen kopjes, geen onderdelen. Zet elk onderdeel op een eigen regel of in een eigen cel, bijvoorbeeld "gravlax 60 g", en probeer het opnieuw.',
    'Savour only found headings, no items. Put each item on its own line or in its own cell, for example "gravlax 60 g", and try again.',
    'Savour hat nur Überschriften gefunden, keine Posten. Setze jeden Posten in eine eigene Zeile oder Zelle, zum Beispiel "Gravlax 60 g", und versuche es noch einmal.',
    'Savour solo encontró encabezados, ningún elemento. Pon cada elemento en su propia línea o celda, por ejemplo "gravlax 60 g", e inténtalo de nuevo.'
  ],
  // ---- Fase 1: dubbele recepten, allergenen, bestanden (2026-11-18) ----
  ['Overslaan', 'Skip', 'Überspringen', 'Omitir'],
  [
    'Alleen de nieuwe recepten opslaan. Je bestaande recepten blijven zoals ze zijn.',
    'Only save the new recipes. Your existing recipes stay as they are.',
    'Nur die neuen Rezepte speichern. Deine bestehenden Rezepte bleiben, wie sie sind.',
    'Guardar solo las recetas nuevas. Tus recetas existentes se quedan como están.'
  ],
  [
    'Alleen de gewijzigde opslaan',
    'Only save the changed ones',
    'Nur die geänderten speichern',
    'Guardar solo las modificadas'
  ],
  [
    'Recepten met dezelfde naam maar een andere inhoud komen naast het bestaande recept; precies dezelfde sla je over.',
    'Recipes with the same name but different content are added next to the existing recipe; exact copies are skipped.',
    'Rezepte mit gleichem Namen, aber anderem Inhalt kommen neben das bestehende Rezept; genau gleiche werden übersprungen.',
    'Las recetas con el mismo nombre pero distinto contenido se añaden junto a la existente; las idénticas se omiten.'
  ],
  [
    'Ze komen er dan nog een keer bij, naast het bestaande recept.',
    'They will then be added again, next to the existing recipe.',
    'Sie kommen dann noch einmal dazu, neben das bestehende Rezept.',
    'Se añadirán otra vez, junto a la receta existente.'
  ],
  [
    '1 recept staat al in je receptenboek',
    '1 recipe is already in your recipe book',
    '1 Rezept ist schon in deinem Rezeptbuch',
    '1 receta ya está en tu recetario'
  ],
  ['Dit recept', 'This recipe', 'Dieses Rezept', 'Esta receta'],
  [
    'Dit recept niet opslaan? Het verdwijnt uit deze import.',
    "Don't save this recipe? It will be removed from this import.",
    'Dieses Rezept nicht speichern? Es verschwindet aus diesem Import.',
    '¿No guardar esta receta? Desaparecerá de esta importación.'
  ],
  ['Niet opslaan', "Don't save", 'Nicht speichern', 'No guardar'],
  [
    'Dit bestand kon niet worden geopend. Misschien is het beschadigd of geen echt Excel- of Word-bestand. Open het in Excel of Word, sla het opnieuw op en probeer het nog eens. Plakken van de tekst kan ook.',
    "This file couldn't be opened. It may be damaged or not a real Excel or Word file. Open it in Excel or Word, save it again and try once more. You can also paste the text.",
    'Diese Datei konnte nicht geöffnet werden. Vielleicht ist sie beschädigt oder keine echte Excel- oder Word-Datei. Öffne sie in Excel oder Word, speichere sie neu und versuche es noch einmal. Du kannst den Text auch einfügen.',
    'No se pudo abrir este archivo. Puede que esté dañado o que no sea un archivo real de Excel o Word. Ábrelo en Excel o Word, guárdalo de nuevo e inténtalo otra vez. También puedes pegar el texto.'
  ],
  [
    'Dit bestand kon niet worden geopend. Misschien is het beschadigd. Open het, sla het opnieuw op en probeer het nog eens.',
    "This file couldn't be opened. It may be damaged. Open it, save it again and try once more.",
    'Diese Datei konnte nicht geöffnet werden. Vielleicht ist sie beschädigt. Öffne sie, speichere sie neu und versuche es noch einmal.',
    'No se pudo abrir este archivo. Puede que esté dañado. Ábrelo, guárdalo de nuevo e inténtalo otra vez.'
  ],
  [
    'Savour zoekt bij elk ingrediënt zelf de allergenen op. Je hoeft niets te doen; aanpassen mag altijd.',
    'Savour looks up the allergens for every ingredient itself. You don’t have to do anything; you can always adjust them.',
    'Savour sucht die Allergene für jede Zutat selbst heraus. Du musst nichts tun; anpassen kannst du immer.',
    'Savour busca por sí mismo los alérgenos de cada ingrediente. No tienes que hacer nada; siempre puedes ajustarlos.'
  ],
  [
    'Savour zoekt bij elk ingrediënt in je recepten zelf de allergenen op en telt ze per recept op, ook via basisrecepten. Je hoeft niets te doen. De allergenen komen ook op je prints.',
    'Savour looks up the allergens for every ingredient in your recipes and adds them up per recipe, including base recipes. You don’t have to do anything. The allergens also appear on your prints.',
    'Savour sucht die Allergene jeder Zutat in deinen Rezepten selbst heraus und zählt sie pro Rezept zusammen, auch über Grundrezepte. Du musst nichts tun. Die Allergene erscheinen auch auf deinen Ausdrucken.',
    'Savour busca los alérgenos de cada ingrediente de tus recetas y los suma por receta, también a través de recetas base. No tienes que hacer nada. Los alérgenos también aparecen en tus impresiones.'
  ],
  [
    'Savour kent 1 ingrediënt nog niet.',
    "Savour doesn't know 1 ingredient yet.",
    'Savour kennt 1 Zutat noch nicht.',
    'Savour aún no conoce 1 ingrediente.'
  ],
  ['Kan per merk verschillen', 'May differ by brand', 'Kann je nach Marke abweichen', 'Puede variar según la marca'],
  ['kan per merk verschillen', 'may differ by brand', 'kann je nach Marke abweichen', 'puede variar según la marca'],
  [
    'Controleer het etiket van jouw merk.',
    'Check the label of your brand.',
    'Prüfe das Etikett deiner Marke.',
    'Revisa la etiqueta de tu marca.'
  ],
  [
    'Door Savour ingevuld uit de Savour-lijst. Aanpassen mag altijd.',
    'Filled in by Savour from the Savour list. You can always adjust it.',
    'Von Savour aus der Savour-Liste ausgefüllt. Anpassen kannst du immer.',
    'Rellenado por Savour desde la lista de Savour. Siempre puedes ajustarlo.'
  ],
  ['Kent Savour nog niet', "Savour doesn't know this yet", 'Kennt Savour noch nicht', 'Savour aún no lo conoce'],
  [
    '1 ingrediënt heeft een naam in een andere taal',
    '1 ingredient has a name in another language',
    '1 Zutat hat einen Namen in einer anderen Sprache',
    '1 ingrediente tiene un nombre en otro idioma'
  ],
  ['Namen omzetten', 'Convert names', 'Namen umwandeln', 'Convertir nombres'],
  [
    'Namen omzetten naar je eigen taal?',
    'Convert names to your own language?',
    'Namen in deine eigene Sprache umwandeln?',
    '¿Convertir los nombres a tu idioma?'
  ],
  [
    'De oude naam blijft bewaard als andere schrijfwijze. Allergenen en koppelingen veranderen niet.',
    'The old name is kept as an alternative spelling. Allergens and links do not change.',
    'Der alte Name bleibt als andere Schreibweise erhalten. Allergene und Verknüpfungen ändern sich nicht.',
    'El nombre antiguo se guarda como otra forma de escribirlo. Los alérgenos y los vínculos no cambian.'
  ],
  ['Omzetten', 'Convert', 'Umwandeln', 'Convertir'],
  ['1 naam omgezet', '1 name converted', '1 Name umgewandelt', '1 nombre convertido'],
  // ---- mep-lijsten (2026-11-17, js/features/mep.js, mep-import.js) ----
  ['Hoe wil je printen?', 'How do you want to print?', 'Wie möchtest du drucken?', '¿Cómo quieres imprimir?'],
  ['A4 staand', 'A4 portrait', 'A4 Hochformat', 'A4 vertical'],
  ['A4 liggend', 'A4 landscape', 'A4 Querformat', 'A4 horizontal'],
  [
    'Kaarten onder en naast elkaar, zoals een gewone lijst.',
    'Menus below and next to each other, like a normal list.',
    'Karten unter- und nebeneinander, wie eine normale Liste.',
    'Cartas una debajo y al lado de otra, como una lista normal.'
  ],
  [
    'Meer kolommen naast elkaar, handig bij meerdere kaarten.',
    'More columns side by side, handy with several menus.',
    'Mehr Spalten nebeneinander, praktisch bei mehreren Karten.',
    'Más columnas una al lado de otra, práctico con varias cartas.'
  ],
  // ---- mep-lijsten (2026-11-17, js/features/mep.js, mep-import.js) ----
  ['Couverts en hoeveelheden', 'Covers and quantities', 'Gedecke und Mengen', 'Cubiertos y cantidades'],
  [
    'Vul naast de naam van elke kaart het aantal couverts in; Savour rekent per onderdeel uit hoeveel je nodig hebt (40 couverts × 60 g = 2,4 kg). Elke dag begint de lijst leeg. Met ⋯ Lijst leegmaken haal je de vinkjes ook tussendoor weg.',
    'Fill in the number of covers next to the name of each menu; Savour works out how much you need of each item (40 covers × 60 g = 2.4 kg). Every day the list starts empty. With ⋯ Clear list you remove the ticks in between too.',
    'Trag neben dem Namen jeder Karte die Anzahl Gedecke ein; Savour rechnet pro Posten aus, wie viel du brauchst (40 Gedecke × 60 g = 2,4 kg). Jeden Tag beginnt die Liste leer. Mit ⋯ Liste leeren entfernst du die Häkchen auch zwischendurch.',
    'Introduce junto al nombre de cada carta el número de cubiertos; Savour calcula cuánto necesitas de cada elemento (40 cubiertos × 60 g = 2,4 kg). Cada día la lista empieza vacía. Con ⋯ Vaciar lista quitas las marcas también entre medias.'
  ],
  // ---- mep-lijsten (2026-11-17, js/features/mep.js, mep-import.js) ----
  ['Portie', 'Portion', 'Portion', 'Ración'],
  [
    'Vul bij portie een getal in, bijvoorbeeld 40 of 0,5. Of laat het leeg.',
    'Enter a number for the portion, for example 40 or 0.5. Or leave it empty.',
    'Trag bei Portion eine Zahl ein, zum Beispiel 40 oder 0,5. Oder lass es leer.',
    'Introduce un número en la ración, por ejemplo 40 o 0,5. O déjalo vacío.'
  ],
  [
    'Wat al klaar is, staat afgevinkt.',
    'What’s already done is ticked.',
    'Was schon fertig ist, ist abgehakt.',
    'Lo que ya está listo aparece marcado.'
  ],
  [
    'Mep-lijsten maken is Savour Pro',
    'Creating prep lists is Savour Pro',
    'MEP-Listen erstellen gehört zu Savour Pro',
    'Crear listas MEP es Savour Pro'
  ],
  [
    'Met Savour Pro maak en beheer je mep-lijsten voor jezelf en je keukenteam. Afvinken en printen blijft voor iedereen gratis.',
    'With Savour Pro you create and manage prep lists for yourself and your kitchen team. Ticking off and printing stay free for everyone.',
    'Mit Savour Pro erstellst und verwaltest du MEP-Listen für dich und dein Küchenteam. Abhaken und Drucken bleiben für alle kostenlos.',
    'Con Savour Pro creas y gestionas listas MEP para ti y tu equipo de cocina. Marcar e imprimir sigue siendo gratis para todos.'
  ],
  [
    'Per post een lijst met alles wat klaar moet staan. Vink af wat er staat; je collega’s zien het live. Vul de couverts in en Savour rekent uit hoeveel je nodig hebt.',
    'One list per station with everything that needs to be ready. Tick off what’s there; your colleagues see it live. Fill in the covers and Savour works out how much you need.',
    'Pro Posten eine Liste mit allem, was bereitstehen muss. Hak ab, was da ist; deine Kollegen sehen es live. Trag die Gedecke ein, und Savour rechnet aus, wie viel du brauchst.',
    'Una lista por partida con todo lo que debe estar listo. Marca lo que ya está; tus compañeros lo ven en directo. Introduce los cubiertos y Savour calcula cuánto necesitas.'
  ],
  [
    'Je lijsten blijven bewaard. Aanpassen kan met Savour Pro; afvinken en printen blijft gratis.',
    'Your lists are kept. Editing is part of Savour Pro; ticking off and printing stay free.',
    'Deine Listen bleiben gespeichert. Bearbeiten geht mit Savour Pro; Abhaken und Drucken bleiben kostenlos.',
    'Tus listas se conservan. Editar es con Savour Pro; marcar e imprimir sigue siendo gratis.'
  ],
  ['Lijst leegmaken', 'Clear list', 'Liste leeren', 'Vaciar lista'],
  ['Alleen wat nog moet', 'Only what’s still to do', 'Nur was noch zu tun ist', 'Solo lo que falta'],
  [
    'Er staan geen vinkjes op de lijst.',
    'There are no ticks on the list.',
    'Auf der Liste ist nichts abgehakt.',
    'No hay nada marcado en la lista.'
  ],
  ['Lijst leegmaken?', 'Clear the list?', 'Liste leeren?', '¿Vaciar la lista?'],
  [
    'Alle vinkjes van vandaag gaan weg, ook bij je collega’s. De lijst zelf blijft staan.',
    'All of today’s ticks are removed, for your colleagues too. The list itself stays.',
    'Alle Häkchen von heute verschwinden, auch bei deinen Kollegen. Die Liste selbst bleibt.',
    'Se quitan todas las marcas de hoy, también para tus compañeros. La lista se queda.'
  ],
  ['Leegmaken', 'Clear', 'Leeren', 'Vaciar'],
  ['Lijst leeggemaakt', 'List cleared', 'Liste geleert', 'Lista vaciada'],
  ['vandaag', 'today', 'heute', 'hoy'],
  [
    'De lijst van een post, voor het hele team',
    'The list of a station, for the whole team',
    'Die Liste eines Postens, für das ganze Team',
    'La lista de una partida, para todo el equipo'
  ],
  // ---- mep-lijsten (2026-11-17, js/features/mep.js, mep-import.js) ----
  [
    'Alle kopjes en onderdelen op deze kaart gaan mee. Dit kan niet ongedaan worden gemaakt.',
    'All headings and items on this menu are deleted too. This can’t be undone.',
    'Alle Überschriften und Posten auf dieser Karte werden mitgelöscht. Das kann nicht rückgängig gemacht werden.',
    'También se eliminan todos los títulos y elementos de esta carta. No se puede deshacer.'
  ],
  [
    'Alle onderdelen onder dit kopje gaan mee. Dit kan niet ongedaan worden gemaakt.',
    'All items under this heading are deleted too. This can’t be undone.',
    'Alle Posten unter dieser Überschrift werden mitgelöscht. Das kann nicht rückgängig gemacht werden.',
    'También se eliminan todos los elementos de este título. No se puede deshacer.'
  ],
  [
    'Met couverts en hoeveelheden: vandaag',
    'With covers and quantities: today',
    'Mit Gedecken und Mengen: heute',
    'Con cubiertos y cantidades: hoy'
  ],
  [
    'Met couverts en hoeveelheden: morgen',
    'With covers and quantities: tomorrow',
    'Mit Gedecken und Mengen: morgen',
    'Con cubiertos y cantidades: mañana'
  ],
  [
    'Met couverts en hoeveelheden: gisteren',
    'With covers and quantities: yesterday',
    'Mit Gedecken und Mengen: gestern',
    'Con cubiertos y cantidades: ayer'
  ],
  [
    'Voorraad overnemen van gisteren',
    'Take over stock from yesterday',
    'Vorrat von gestern übernehmen',
    'Pasar el stock de ayer'
  ],
  [
    'Voorraad overnemen van vandaag',
    'Take over stock from today',
    'Vorrat von heute übernehmen',
    'Pasar el stock de hoy'
  ],
  [
    'Wat staat er nog van gisteren?',
    'What is left from yesterday?',
    'Was ist von gestern noch übrig?',
    '¿Qué queda de ayer?'
  ],
  ['Wat staat er nog van vandaag?', 'What is left from today?', 'Was ist von heute noch übrig?', '¿Qué queda de hoy?'],
  // ---- mep-lijsten (2026-11-17, js/features/mep.js, mep-import.js) ----
  ['Zo werken mep-lijsten', 'How prep lists work', 'So funktionieren MEP-Listen', 'Así funcionan las listas MEP'],
  ['Per post een lijst', 'One list per station', 'Pro Posten eine Liste', 'Una lista por partida'],
  [
    'Een mep-lijst is de lijst van je post: kaarten (à la carte, banqueting), kopjes per gang of gerecht en daaronder wat er klaar moet staan. Je leest hem van boven naar beneden, in de volgorde van het menu.',
    'A prep list is the list for your station: menus (à la carte, banqueting), a heading per course or dish and below it what needs to be ready. You read it from top to bottom, in the order of the menu.',
    'Eine MEP-Liste ist die Liste deines Postens: Karten (à la carte, Bankett), Überschriften pro Gang oder Gericht und darunter, was bereitstehen muss. Du liest sie von oben nach unten, in der Reihenfolge des Menüs.',
    'Una lista MEP es la lista de tu partida: cartas (a la carta, banquetes), un título por pase o plato y debajo lo que debe estar listo. Se lee de arriba abajo, en el orden del menú.'
  ],
  ['Lijst en kookmodus', 'List and cooking mode', 'Liste und Kochmodus', 'Lista y modo cocina'],
  [
    'Lijst toont alles in de stijl van Savour, met een hokje bij elk onderdeel. Afvinken zet het voor vandaag op klaar, voor je hele team. De kookmodus laat alleen de lijst zien, groot, en houdt je scherm aan.',
    'List shows everything in Savour’s style, with a box next to each item. Ticking it marks it done for today, for your whole team. Cooking mode shows only the list, large, and keeps your screen on.',
    'Liste zeigt alles im Stil von Savour, mit einem Kästchen bei jedem Posten. Abhaken setzt ihn für heute auf fertig, für dein ganzes Team. Der Kochmodus zeigt nur die Liste, groß, und hält deinen Bildschirm an.',
    'Lista lo muestra todo con el estilo de Savour, con una casilla en cada elemento. Al marcarla queda listo para hoy, para todo tu equipo. El modo cocina muestra solo la lista, en grande, y mantiene la pantalla encendida.'
  ],
  ['Vandaag: couverts en voorraad', 'Today: covers and stock', 'Heute: Gedecke und Vorrat', 'Hoy: cubiertos y stock'],
  [
    'Vul per kaart de couverts in; Savour rekent per onderdeel uit hoeveel je nodig hebt (40 couverts × 60 g = 2,4 kg). Tik een regel aan voor nodig, bezig of klaar, of zet hem op voorraad. Een dag begint leeg; voorraad van de vorige dag neem je met één knop over.',
    'Fill in the covers per menu; Savour works out how much you need of each item (40 covers × 60 g = 2.4 kg). Tap a line for needed, in progress or done, or put it in stock. A day starts empty; you take over stock from the previous day with one button.',
    'Trag pro Karte die Gedecke ein; Savour rechnet pro Posten aus, wie viel du brauchst (40 Gedecke × 60 g = 2,4 kg). Tippe eine Zeile an für nötig, in Arbeit oder fertig, oder setz sie auf Vorrat. Ein Tag beginnt leer; den Vorrat vom Vortag übernimmst du mit einem Knopf.',
    'Introduce los cubiertos de cada carta; Savour calcula cuánto necesitas de cada elemento (40 cubiertos × 60 g = 2,4 kg). Toca una línea para necesario, en curso o listo, o ponla en stock. Cada día empieza vacío; el stock del día anterior lo pasas con un botón.'
  ],
  ['Samen in een keukenteam', 'Together in a kitchen team', 'Gemeinsam im Küchenteam', 'Juntos en un equipo de cocina'],
  [
    'Een mep-lijst in een keukenteam ziet iedereen van het team. Wat een collega afvinkt, zie je meteen, met naam en tijd. Afvinken mag iedereen, ook zonder Savour Pro. Zonder internet blijft wat je aantikt staan en gaat het mee zodra je weer verbinding hebt.',
    'Everyone in the team sees a prep list in a kitchen team. What a colleague ticks off appears straight away, with name and time. Anyone can tick off, even without Savour Pro. Without internet what you tap stays and is sent as soon as you’re connected again.',
    'Eine MEP-Liste im Küchenteam sieht das ganze Team. Was ein Kollege abhakt, siehst du sofort, mit Name und Uhrzeit. Abhaken darf jeder, auch ohne Savour Pro. Ohne Internet bleibt, was du antippst, stehen und wird gesendet, sobald du wieder Verbindung hast.',
    'Todo el equipo ve una lista MEP de un equipo de cocina. Lo que marca un compañero aparece al instante, con nombre y hora. Cualquiera puede marcar, también sin Savour Pro. Sin internet lo que tocas se queda y se envía en cuanto vuelvas a tener conexión.'
  ],
  [
    'Heb je je lijst al in Excel, Word of op papier? Kies Importeren. Savour deelt hem in en jij kijkt alles na voordat het wordt opgeslagen. Een foto leest de AI, met Savour Pro.',
    'Already have your list in Excel, Word or on paper? Choose Import. Savour sorts it and you check everything before it is saved. A photo is read by the AI, with Savour Pro.',
    'Hast du deine Liste schon in Excel, Word oder auf Papier? Wähle Importieren. Savour teilt sie auf und du prüfst alles, bevor es gespeichert wird. Ein Foto liest die KI, mit Savour Pro.',
    '¿Ya tienes tu lista en Excel, Word o en papel? Elige Importar. Savour la organiza y tú lo revisas todo antes de guardarlo. Una foto la lee la IA, con Savour Pro.'
  ],
  [
    'Print de lijst op één A4, staand of liggend, met hokjes om af te vinken, net als je Excel-lijst. Datum en couverts staan er niet op, zodat je hem elke dag kunt gebruiken. Met Savour Pro staat het logo van je restaurant erop.',
    'Print the list on one A4, portrait or landscape, with boxes to tick, just like your Excel list. The date and covers are left off, so you can use it every day. With Savour Pro your restaurant’s logo is on it.',
    'Druck die Liste auf ein A4-Blatt, hoch oder quer, mit Kästchen zum Abhaken, genau wie deine Excel-Liste. Datum und Gedecke stehen nicht darauf, so kannst du sie jeden Tag nutzen. Mit Savour Pro steht das Logo deines Restaurants darauf.',
    'Imprime la lista en un A4, vertical u horizontal, con casillas para marcar, igual que tu lista de Excel. La fecha y los cubiertos no aparecen, así puedes usarla cada día. Con Savour Pro lleva el logo de tu restaurante.'
  ],
  [
    'Mep-lijsten maken en beheren kan met Savour Pro. Afvinken kan iedereen in het keukenteam, ook met een gratis account. Stop je met Pro, dan blijven je lijsten bewaard.',
    'Creating and managing prep lists works with Savour Pro. Anyone in the kitchen team can tick off, even with a free account. If you stop Pro, your lists are kept.',
    'MEP-Listen erstellen und verwalten geht mit Savour Pro. Abhaken kann jeder im Küchenteam, auch mit einem kostenlosen Konto. Hörst du mit Pro auf, bleiben deine Listen erhalten.',
    'Crear y gestionar listas MEP se hace con Savour Pro. Cualquiera del equipo de cocina puede marcar, también con una cuenta gratuita. Si dejas Pro, tus listas se conservan.'
  ],
  // ---- mep-lijsten (2026-11-17, js/features/mep.js, mep-import.js) ----
  [
    'Mep-lijsten worden nog ingericht. Probeer het straks opnieuw.',
    'Prep lists are still being set up. Please try again shortly.',
    'MEP-Listen werden noch eingerichtet. Versuch es gleich noch einmal.',
    'Las listas MEP aún se están preparando. Inténtalo de nuevo en un momento.'
  ],
  [
    'Dit mag je in deze lijst niet aanpassen. Vraag de eigenaar van het keukenteam of kijk bij Savour Pro.',
    'You can’t change this list. Ask the kitchen team owner or have a look at Savour Pro.',
    'Diese Liste darfst du nicht ändern. Frag den Eigentümer des Küchenteams oder schau dir Savour Pro an.',
    'No puedes cambiar esta lista. Pregunta al propietario del equipo de cocina o mira Savour Pro.'
  ],
  [
    'Geen verbinding. Probeer het opnieuw zodra je weer online bent.',
    'No connection. Try again as soon as you’re back online.',
    'Keine Verbindung. Versuch es noch einmal, sobald du wieder online bist.',
    'Sin conexión. Inténtalo de nuevo cuando vuelvas a estar en línea.'
  ],
  [
    'Demo: niets wordt opgeslagen',
    'Demo: nothing is saved',
    'Demo: nichts wird gespeichert',
    'Demo: no se guarda nada'
  ],
  ['Opgeslagen', 'Saved', 'Gespeichert', 'Guardado'],
  [
    'Meer mep-lijsten is Savour Pro',
    'More prep lists is Savour Pro',
    'Mehr MEP-Listen gibt es mit Savour Pro',
    'Más listas MEP es Savour Pro'
  ],
  [
    'Met een gratis account probeer je één mep-lijst. Met Savour Pro maak en beheer je zoveel lijsten als je wilt; afvinken blijft voor iedereen gratis.',
    'With a free account you can try one prep list. With Savour Pro you create and manage as many lists as you like; ticking off stays free for everyone.',
    'Mit einem kostenlosen Konto probierst du eine MEP-Liste aus. Mit Savour Pro erstellst und verwaltest du so viele Listen, wie du willst; Abhaken bleibt für alle kostenlos.',
    'Con una cuenta gratuita pruebas una lista MEP. Con Savour Pro creas y gestionas todas las listas que quieras; marcar sigue siendo gratis para todos.'
  ],
  ['Probeer het opnieuw', 'Try again', 'Noch einmal versuchen', 'Inténtalo de nuevo'],
  ['1 kaart', '1 menu', '1 Karte', '1 carta'],
  ['1 onderdeel', '1 item', '1 Posten', '1 elemento'],
  ['Mep-lijsten', 'Prep lists', 'MEP-Listen', 'Listas MEP'],
  ['Mijn lijsten', 'My lists', 'Meine Listen', 'Mis listas'],
  [
    'Per post een lijst met alles wat klaar moet staan. Vul de couverts in, en Savour rekent uit hoeveel je nodig hebt. Je collega’s zien live wat klaar is.',
    'One list per station with everything that needs to be ready. Fill in the covers and Savour works out how much you need. Your colleagues see live what’s done.',
    'Pro Posten eine Liste mit allem, was bereitstehen muss. Trag die Gedecke ein, und Savour rechnet aus, wie viel du brauchst. Deine Kollegen sehen live, was fertig ist.',
    'Una lista por partida con todo lo que debe estar listo. Introduce los cubiertos y Savour calcula cuánto necesitas. Tus compañeros ven en directo qué está listo.'
  ],
  ['Nieuwe mep-lijst', 'New prep list', 'Neue MEP-Liste', 'Nueva lista MEP'],
  ['Importeren', 'Import', 'Importieren', 'Importar'],
  ['Nog geen mep-lijsten', 'No prep lists yet', 'Noch keine MEP-Listen', 'Aún no hay listas MEP'],
  [
    'Begin met de lijst van je eigen post: kopjes per gerecht, en daaronder wat er klaar moet staan.',
    'Start with the list for your own station: a heading per dish, and below it what needs to be ready.',
    'Fang mit der Liste deines eigenen Postens an: eine Überschrift pro Gericht und darunter, was bereitstehen muss.',
    'Empieza con la lista de tu partida: un título por plato y debajo lo que debe estar listo.'
  ],
  ['Gearchiveerd', 'Archived', 'Archiviert', 'Archivado'],
  [
    'Dit keukenteam staat op slot tot de eigenaar Savour Pro heeft. Alles blijft bewaard.',
    'This kitchen team is locked until the owner has Savour Pro. Everything is kept.',
    'Dieses Küchenteam ist gesperrt, bis der Eigentümer Savour Pro hat. Alles bleibt gespeichert.',
    'Este equipo de cocina está bloqueado hasta que el propietario tenga Savour Pro. Todo se conserva.'
  ],
  [
    'Je bekijkt deze lijst. De eigenaar of een sous-chef van het keukenteam past hem aan.',
    'You are viewing this list. The owner or a sous-chef of the kitchen team edits it.',
    'Du siehst dir diese Liste an. Der Eigentümer oder ein Sous-Chef des Küchenteams bearbeitet sie.',
    'Estás viendo esta lista. El propietario o un sous-chef del equipo de cocina la edita.'
  ],
  [
    'Je bent sous-chef of eigenaar in dit keukenteam. Lijsten aanpassen kan met Savour Pro.',
    'You are a sous-chef or owner in this kitchen team. Editing lists is part of Savour Pro.',
    'Du bist Sous-Chef oder Eigentümer in diesem Küchenteam. Listen bearbeiten geht mit Savour Pro.',
    'Eres sous-chef o propietario en este equipo de cocina. Editar listas es con Savour Pro.'
  ],
  [
    'Met een gratis account beheer je één mep-lijst. Deze lijst blijft bewaard; aanpassen kan weer met Savour Pro.',
    'With a free account you manage one prep list. This list is kept; you can edit it again with Savour Pro.',
    'Mit einem kostenlosen Konto verwaltest du eine MEP-Liste. Diese Liste bleibt gespeichert; bearbeiten geht wieder mit Savour Pro.',
    'Con una cuenta gratuita gestionas una lista MEP. Esta lista se conserva; puedes volver a editarla con Savour Pro.'
  ],
  ['Kopie maken', 'Make a copy', 'Kopie erstellen', 'Hacer una copia'],
  ['Terugzetten uit archief', 'Restore from archive', 'Aus dem Archiv zurückholen', 'Restaurar del archivo'],
  ['Lijst', 'List', 'Liste', 'Lista'],
  ['Vandaag', 'Today', 'Heute', 'Hoy'],
  ['Alle mep-lijsten', 'All prep lists', 'Alle MEP-Listen', 'Todas las listas MEP'],
  [
    'Deze lijst heeft nog geen kaart.',
    'This list has no menu yet.',
    'Diese Liste hat noch keine Karte.',
    'Esta lista aún no tiene carta.'
  ],
  ['Naam kaart', 'Menu name', 'Name der Karte', 'Nombre de la carta'],
  ['Kaart naar links', 'Move menu left', 'Karte nach links', 'Carta a la izquierda'],
  ['Kaart naar rechts', 'Move menu right', 'Karte nach rechts', 'Carta a la derecha'],
  ['Kaart verwijderen', 'Delete menu', 'Karte löschen', 'Eliminar carta'],
  [
    'Nieuw kopje, bijvoorbeeld een gang of gerecht',
    'New heading, for example a course or dish',
    'Neue Überschrift, zum Beispiel ein Gang oder Gericht',
    'Nuevo título, por ejemplo un pase o un plato'
  ],
  ['Kopje toevoegen', 'Add heading', 'Überschrift hinzufügen', 'Añadir título'],
  ['Deze kaart is nog leeg.', 'This menu is still empty.', 'Diese Karte ist noch leer.', 'Esta carta aún está vacía.'],
  ['Naar andere kaart', 'Move to another menu', 'Auf eine andere Karte', 'A otra carta'],
  ['Kopiëren naar kaart', 'Copy to menu', 'Auf Karte kopieren', 'Copiar a carta'],
  ['Kopje verwijderen', 'Delete heading', 'Überschrift löschen', 'Eliminar título'],
  ['Kopje', 'Heading', 'Überschrift', 'Título'],
  ['Nieuw onderdeel', 'New item', 'Neuer Posten', 'Nuevo elemento'],
  ['Per couvert', 'Per cover', 'Pro Gedeck', 'Por cubierto'],
  ['Eenheid', 'Unit', 'Einheit', 'Unidad'],
  ['Onderdeel', 'Item', 'Posten', 'Elemento'],
  ['Nog geen onderdelen.', 'No items yet.', 'Noch keine Posten.', 'Aún no hay elementos.'],
  ['Onderdeel verwijderen', 'Delete item', 'Posten löschen', 'Eliminar elemento'],
  [
    'Voor wie is deze mep-lijst?',
    'Who is this prep list for?',
    'Für wen ist diese MEP-Liste?',
    '¿Para quién es esta lista MEP?'
  ],
  ['Alleen voor mij', 'Just for me', 'Nur für mich', 'Solo para mí'],
  [
    'Keukenteam: je collega’s vinken mee af',
    'Kitchen team: your colleagues tick off too',
    'Küchenteam: deine Kollegen haken mit ab',
    'Equipo de cocina: tus compañeros también marcan'
  ],
  [
    'Naam van de lijst, bijvoorbeeld je post (Garde, Entremetier)',
    'Name of the list, for example your station (Garde manger, Entremetier)',
    'Name der Liste, zum Beispiel dein Posten (Garde-Manger, Entremetier)',
    'Nombre de la lista, por ejemplo tu partida (cuarto frío, guarniciones)'
  ],
  ['Maken', 'Create', 'Erstellen', 'Crear'],
  ['À la carte', 'À la carte', 'À la carte', 'A la carta'],
  ['Naam van de lijst', 'Name of the list', 'Name der Liste', 'Nombre de la lista'],
  [
    'Lijst gearchiveerd. Je vindt hem onderaan het overzicht.',
    'List archived. You’ll find it at the bottom of the overview.',
    'Liste archiviert. Du findest sie unten in der Übersicht.',
    'Lista archivada. La encontrarás al final del resumen.'
  ],
  ['Lijst teruggezet', 'List restored', 'Liste zurückgeholt', 'Lista restaurada'],
  [
    'Mep-lijst definitief verwijderen?',
    'Delete prep list permanently?',
    'MEP-Liste endgültig löschen?',
    '¿Eliminar la lista MEP definitivamente?'
  ],
  [
    'Ook de afgevinkte dagen gaan weg. Dit kan niet ongedaan worden gemaakt.',
    'The ticked-off days are deleted too. This can’t be undone.',
    'Auch die abgehakten Tage werden gelöscht. Das kann nicht rückgängig gemacht werden.',
    'También se eliminan los días marcados. No se puede deshacer.'
  ],
  ['Mep-lijst verwijderd', 'Prep list deleted', 'MEP-Liste gelöscht', 'Lista MEP eliminada'],
  ['Lege lijst verwijderd', 'Empty list deleted', 'Leere Liste gelöscht', 'Lista vacía eliminada'],
  ['Naam van de kopie', 'Name of the copy', 'Name der Kopie', 'Nombre de la copia'],
  ['kopie', 'copy', 'Kopie', 'copia'],
  [
    'De kopie is niet helemaal gelukt. Kijk de lijst na.',
    'The copy didn’t fully work. Please check the list.',
    'Die Kopie hat nicht ganz geklappt. Prüf die Liste.',
    'La copia no salió del todo bien. Revisa la lista.'
  ],
  ['Kopie gemaakt', 'Copy made', 'Kopie erstellt', 'Copia hecha'],
  [
    'Naam van de kaart, bijvoorbeeld Banqueting of een evenement',
    'Name of the menu, for example Banqueting or an event',
    'Name der Karte, zum Beispiel Bankett oder eine Veranstaltung',
    'Nombre de la carta, por ejemplo Banquetes o un evento'
  ],
  ['Naam van de kaart', 'Name of the menu', 'Name der Karte', 'Nombre de la carta'],
  ['1 kopje', '1 heading', '1 Überschrift', '1 título'],
  ['leeg', 'empty', 'leer', 'vacía'],
  ['Kaart verwijderen?', 'Delete menu?', 'Karte löschen?', '¿Eliminar carta?'],
  [
    'Een kopje heeft een naam nodig.',
    'A heading needs a name.',
    'Eine Überschrift braucht einen Namen.',
    'Un título necesita un nombre.'
  ],
  ['Kopje verwijderen?', 'Delete heading?', 'Überschrift löschen?', '¿Eliminar título?'],
  ['Huidige kaart', 'Current menu', 'Aktuelle Karte', 'Carta actual'],
  ['Naar welke kaart?', 'To which menu?', 'Auf welche Karte?', '¿A qué carta?'],
  ['Kopje verplaatst', 'Heading moved', 'Überschrift verschoben', 'Título movido'],
  ['Kopie naar welke kaart?', 'Copy to which menu?', 'Kopie auf welche Karte?', '¿Copiar a qué carta?'],
  ['Kopje gekopieerd', 'Heading copied', 'Überschrift kopiert', 'Título copiado'],
  [
    'Vul bij per couvert een getal in, bijvoorbeeld 40 of 0,5. Of laat het leeg.',
    'Enter a number per cover, for example 40 or 0.5. Or leave it empty.',
    'Trag pro Gedeck eine Zahl ein, zum Beispiel 40 oder 0,5. Oder lass es leer.',
    'Introduce un número por cubierto, por ejemplo 40 o 0,5. O déjalo vacío.'
  ],
  [
    'Een onderdeel heeft een naam nodig.',
    'An item needs a name.',
    'Ein Posten braucht einen Namen.',
    'Un elemento necesita un nombre.'
  ],
  ['Onderdeel verwijderen?', 'Delete item?', 'Posten löschen?', '¿Eliminar elemento?'],
  [
    'Dit keukenteam heeft nog geen recepten.',
    'This kitchen team has no recipes yet.',
    'Dieses Küchenteam hat noch keine Rezepte.',
    'Este equipo de cocina aún no tiene recetas.'
  ],
  [
    'Je hebt nog geen recepten.',
    'You don’t have any recipes yet.',
    'Du hast noch keine Rezepte.',
    'Aún no tienes recetas.'
  ],
  ['Welk recept hoort bij', 'Which recipe goes with', 'Welches Rezept gehört zu', '¿Qué receta va con'],
  [
    'Geen recept gevonden dat lijkt op',
    'No recipe found that looks like',
    'Kein Rezept gefunden, das ähnelt:',
    'No se encontró ninguna receta parecida a'
  ],
  ['Ander recept zoeken', 'Search for another recipe', 'Anderes Rezept suchen', 'Buscar otra receta'],
  ['Zoek een recept op naam', 'Search a recipe by name', 'Rezept nach Namen suchen', 'Busca una receta por nombre'],
  ['Kies het recept', 'Choose the recipe', 'Wähle das Rezept', 'Elige la receta'],
  ['Geen recept gevonden met', 'No recipe found with', 'Kein Rezept gefunden mit', 'No se encontró ninguna receta con'],
  ['couverts', 'covers', 'Gedecke', 'cubiertos'],
  [
    'Nog leeg. Kies Bewerken om kopjes en onderdelen toe te voegen.',
    'Still empty. Choose Edit to add headings and items.',
    'Noch leer. Wähle Bearbeiten, um Überschriften und Posten hinzuzufügen.',
    'Aún vacía. Elige Editar para añadir títulos y elementos.'
  ],
  ['Datum', 'Date', 'Datum', 'Fecha'],
  [
    'Deze lijst is langer dan één A4. Bij printen loopt hij door op een tweede blad.',
    'This list is longer than one A4. When printed it continues on a second page.',
    'Diese Liste ist länger als eine A4-Seite. Beim Drucken geht sie auf einem zweiten Blatt weiter.',
    'Esta lista ocupa más de un A4. Al imprimir continúa en una segunda hoja.'
  ],
  [
    'Deze lijst heeft nog geen onderdelen om te printen.',
    'This list has no items to print yet.',
    'Diese Liste hat noch keine Posten zum Drucken.',
    'Esta lista aún no tiene elementos para imprimir.'
  ],
  ['Wat wil je printen?', 'What do you want to print?', 'Was möchtest du drucken?', '¿Qué quieres imprimir?'],
  [
    'Met couverts en hoeveelheden',
    'With covers and quantities',
    'Mit Gedecken und Mengen',
    'Con cubiertos y cantidades'
  ],
  [
    'Wat al klaar is staat afgevinkt, voorraad met een V.',
    'What’s already done is ticked, stock is marked with a V.',
    'Was schon fertig ist, ist abgehakt, Vorrat mit einem V.',
    'Lo que ya está listo aparece marcado, el stock con una V.'
  ],
  ['Lege lijst', 'Empty list', 'Leere Liste', 'Lista vacía'],
  [
    'Zoals je Excel-lijst, met een regel voor de datum.',
    'Like your Excel list, with a line for the date.',
    'Wie deine Excel-Liste, mit einer Zeile für das Datum.',
    'Como tu lista de Excel, con una línea para la fecha.'
  ],
  ['Gisteren', 'Yesterday', 'Gestern', 'Ayer'],
  ['Morgen', 'Tomorrow', 'Morgen', 'Mañana'],
  [
    'Dit keukenteam staat op slot tot de eigenaar Savour Pro heeft. Je kunt de lijst bekijken, maar niet afvinken.',
    'This kitchen team is locked until the owner has Savour Pro. You can view the list, but not tick it off.',
    'Dieses Küchenteam ist gesperrt, bis der Eigentümer Savour Pro hat. Du kannst die Liste ansehen, aber nicht abhaken.',
    'Este equipo de cocina está bloqueado hasta que el propietario tenga Savour Pro. Puedes ver la lista, pero no marcarla.'
  ],
  ['Collega', 'Colleague', 'Kollege', 'Compañero'],
  ['p.p.', 'per cover', 'p. P.', 'p. p.'],
  ['Vorige dag', 'Previous day', 'Vorheriger Tag', 'Día anterior'],
  ['Volgende dag', 'Next day', 'Nächster Tag', 'Día siguiente'],
  ['Naar vandaag', 'Go to today', 'Zu heute', 'Ir a hoy'],
  [
    'Deze lijst heeft nog geen onderdelen.',
    'This list has no items yet.',
    'Diese Liste hat noch keine Posten.',
    'Esta lista aún no tiene elementos.'
  ],
  ['Lijst bewerken', 'Edit list', 'Liste bearbeiten', 'Editar lista'],
  ['Nog te doen', 'Still to do', 'Noch zu tun', 'Por hacer'],
  ['klaar', 'done', 'fertig', 'listo'],
  ['op voorraad', 'in stock', 'auf Vorrat', 'en stock'],
  ['bezig', 'in progress', 'in Arbeit', 'en curso'],
  ['nog te doen', 'still to do', 'noch zu tun', 'por hacer'],
  ['Voorraad overnemen van', 'Take over stock from', 'Vorrat übernehmen von', 'Pasar el stock de'],
  ['Alles staat klaar.', 'Everything is ready.', 'Alles ist bereit.', 'Todo está listo.'],
  ['Tik voor', 'Tap for', 'Tippen für', 'Toca para'],
  ['Voorraad', 'Stock', 'Vorrat', 'Stock'],
  [
    'Vul een aantal couverts in tussen 0 en 9999.',
    'Enter a number of covers between 0 and 9999.',
    'Trag eine Anzahl Gedecke zwischen 0 und 9999 ein.',
    'Introduce un número de cubiertos entre 0 y 9999.'
  ],
  [
    'Er stond niets op voorraad of klaar.',
    'Nothing was in stock or done.',
    'Es war nichts auf Vorrat oder fertig.',
    'No había nada en stock ni listo.'
  ],
  ['Wat staat er nog van', 'What is left from', 'Was ist noch übrig von', '¿Qué queda de'],
  ['Wat op voorraad stond', 'What was in stock', 'Was auf Vorrat war', 'Lo que estaba en stock'],
  ['Ook wat klaar was', 'Also what was done', 'Auch was fertig war', 'También lo que estaba listo'],
  ['Dat staat dan op voorraad.', 'That will then be in stock.', 'Das steht dann auf Vorrat.', 'Eso quedará en stock.'],
  ['1 onderdeel op voorraad gezet', '1 item put in stock', '1 Posten auf Vorrat gesetzt', '1 elemento puesto en stock'],
  ['onderdelen op voorraad gezet', 'items put in stock', 'Posten auf Vorrat gesetzt', 'elementos puestos en stock'],
  [
    'Wat je offline afvinkte, is nu bewaard.',
    'What you ticked off offline is now saved.',
    'Was du offline abgehakt hast, ist jetzt gespeichert.',
    'Lo que marcaste sin conexión ya está guardado.'
  ],
  [
    'Offline · wordt bewaard zodra je verbinding hebt',
    'Offline · saved as soon as you’re connected',
    'Offline · wird gespeichert, sobald du Verbindung hast',
    'Sin conexión · se guarda en cuanto tengas conexión'
  ],
  ['Live met je team', 'Live with your team', 'Live mit deinem Team', 'En directo con tu equipo'],
  ['Live', 'Live', 'Live', 'En directo'],
  ['Verbinden…', 'Connecting…', 'Verbinden…', 'Conectando…'],
  ['Mep-lijst', 'Prep list', 'MEP-Liste', 'Lista MEP'],
  ['Couverts invullen', 'Fill in covers', 'Gedecke eintragen', 'Introducir cubiertos'],
  ['nog geen couverts ingevuld', 'no covers filled in yet', 'noch keine Gedecke eingetragen', 'aún no hay cubiertos'],
  ['Garde', 'Garde manger', 'Garde-Manger', 'Cuarto frío'],
  ['Voor', 'Starter', 'Vorspeise', 'Entrante'],
  ['Tussen', 'Middle course', 'Zwischengang', 'Plato intermedio'],
  ['Banqueting', 'Banqueting', 'Bankett', 'Banquetes'],
  ['Dessert', 'Dessert', 'Dessert', 'Postre'],
  ['Friandises', 'Petit fours', 'Friandises', 'Petit fours'],
  ['st', 'pc', 'Stk.', 'ud.'],
  [
    'Stoppen met importeren? Wat je hier nakeek, wordt niet opgeslagen.',
    'Stop importing? What you checked here won’t be saved.',
    'Import abbrechen? Was du hier geprüft hast, wird nicht gespeichert.',
    '¿Dejar de importar? Lo que revisaste aquí no se guardará.'
  ],
  ['Stoppen', 'Stop', 'Abbrechen', 'Parar'],
  ['Mep-lijst importeren', 'Import prep list', 'MEP-Liste importieren', 'Importar lista MEP'],
  ['Bezig met lezen…', 'Reading…', 'Wird gelesen…', 'Leyendo…'],
  [
    'Heb je je mep-lijst al in Excel, Word of op papier? Savour leest hem in en deelt hem in: kaarten, kopjes en onderdelen. Daarna kijk je alles na voordat het wordt opgeslagen.',
    'Already have your prep list in Excel, Word or on paper? Savour reads it and sorts it into menus, headings and items. Then you check everything before it is saved.',
    'Hast du deine MEP-Liste schon in Excel, Word oder auf Papier? Savour liest sie ein und teilt sie auf: Karten, Überschriften und Posten. Danach prüfst du alles, bevor es gespeichert wird.',
    '¿Ya tienes tu lista MEP en Excel, Word o en papel? Savour la lee y la organiza en cartas, títulos y elementos. Después lo revisas todo antes de guardarlo.'
  ],
  ['Bestand kiezen', 'Choose file', 'Datei wählen', 'Elegir archivo'],
  [
    'Excel (.xlsx, .csv), Word (.docx), tekst of een foto. Een foto leest de AI: alleen met Savour Pro.',
    'Excel (.xlsx, .csv), Word (.docx), text or a photo. A photo is read by the AI: Savour Pro only.',
    'Excel (.xlsx, .csv), Word (.docx), Text oder ein Foto. Ein Foto liest die KI: nur mit Savour Pro.',
    'Excel (.xlsx, .csv), Word (.docx), texto o una foto. Una foto la lee la IA: solo con Savour Pro.'
  ],
  ['Of plak je lijst hier', 'Or paste your list here', 'Oder füge deine Liste hier ein', 'O pega tu lista aquí'],
  ['Bijvoorbeeld:', 'For example:', 'Zum Beispiel:', 'Por ejemplo:'],
  ['Lezen', 'Read', 'Lesen', 'Leer'],
  [
    'Oude Excel-bestanden (.xls) kan Savour niet lezen. Sla het bestand in Excel op als .xlsx.',
    'Savour can’t read old Excel files (.xls). Save the file in Excel as .xlsx.',
    'Alte Excel-Dateien (.xls) kann Savour nicht lesen. Speichere die Datei in Excel als .xlsx.',
    'Savour no puede leer archivos de Excel antiguos (.xls). Guarda el archivo en Excel como .xlsx.'
  ],
  [
    'Sla het bestand in Word op als .docx en probeer het opnieuw.',
    'Save the file in Word as .docx and try again.',
    'Speichere die Datei in Word als .docx und versuch es noch einmal.',
    'Guarda el archivo en Word como .docx e inténtalo de nuevo.'
  ],
  [
    'Een foto laten lezen kan niet in de demo. Probeer een Excel-bestand of plak je lijst.',
    'Reading a photo isn’t possible in the demo. Try an Excel file or paste your list.',
    'Ein Foto lesen lassen geht in der Demo nicht. Probier eine Excel-Datei oder füge deine Liste ein.',
    'Leer una foto no es posible en la demo. Prueba un archivo de Excel o pega tu lista.'
  ],
  ['Een foto van je mep-lijst', 'A photo of your prep list', 'Ein Foto deiner MEP-Liste', 'Una foto de tu lista MEP'],
  [
    'De AI schrijft je lijst over. Dit duurt even.',
    'The AI is transcribing your list. This takes a moment.',
    'Die KI schreibt deine Liste ab. Das dauert einen Moment.',
    'La IA está transcribiendo tu lista. Tarda un momento.'
  ],
  [
    'Dit bestand kon niet worden gelezen.',
    'This file could not be read.',
    'Diese Datei konnte nicht gelesen werden.',
    'No se pudo leer este archivo.'
  ],
  [
    'Er stond niets in dat op een mep-lijst lijkt.',
    'There was nothing in it that looks like a prep list.',
    'Darin stand nichts, was nach einer MEP-Liste aussieht.',
    'No había nada que se pareciera a una lista MEP.'
  ],
  [
    'Dit Excel-bestand is leeg.',
    'This Excel file is empty.',
    'Diese Excel-Datei ist leer.',
    'Este archivo de Excel está vacío.'
  ],
  [
    'Welk blad is de mep-lijst?',
    'Which sheet is the prep list?',
    'Welches Blatt ist die MEP-Liste?',
    '¿Qué hoja es la lista MEP?'
  ],
  ['Importeren gestopt.', 'Import stopped.', 'Import abgebrochen.', 'Importación detenida.'],
  [
    'Op deze foto kon geen lijst worden gelezen.',
    'No list could be read from this photo.',
    'Auf diesem Foto konnte keine Liste gelesen werden.',
    'No se pudo leer ninguna lista en esta foto.'
  ],
  ['Voor wie', 'For whom', 'Für wen', 'Para quién'],
  ['kaarten', 'menus', 'Karten', 'cartas'],
  ['kopjes', 'headings', 'Überschriften', 'títulos'],
  ['onderdelen', 'items', 'Posten', 'elementos'],
  ['om na te kijken', 'to check', 'zu prüfen', 'por revisar'],
  [
    'Kijk na wat Savour las. Per regel kies je of het een kaart, kopje of onderdeel is. De oorspronkelijke tekst staat er klein onder; gele regels zijn om na te kijken. Er wordt pas iets opgeslagen als je op Opslaan drukt.',
    'Check what Savour read. For each line choose whether it’s a menu, heading or item. The original text is shown small underneath; yellow lines need checking. Nothing is saved until you press Save.',
    'Prüf, was Savour gelesen hat. Pro Zeile wählst du, ob es eine Karte, Überschrift oder ein Posten ist. Der Originaltext steht klein darunter; gelbe Zeilen solltest du prüfen. Gespeichert wird erst, wenn du auf Speichern drückst.',
    'Revisa lo que leyó Savour. En cada línea eliges si es una carta, un título o un elemento. El texto original aparece en pequeño debajo; las líneas amarillas hay que revisarlas. No se guarda nada hasta que pulses Guardar.'
  ],
  ['Opslaan als mep-lijst', 'Save as prep list', 'Als MEP-Liste speichern', 'Guardar como lista MEP'],
  ['Soort regel', 'Line type', 'Art der Zeile', 'Tipo de línea'],
  ['Stond er', 'Original', 'Stand da', 'Ponía'],
  [
    'Toegevoegd door Savour: de regels hiervoor hadden nog geen kaart.',
    'Added by Savour: the lines before this had no menu yet.',
    'Von Savour hinzugefügt: die Zeilen davor hatten noch keine Karte.',
    'Añadido por Savour: las líneas anteriores aún no tenían carta.'
  ],
  ['Geef de lijst een naam.', 'Give the list a name.', 'Gib der Liste einen Namen.', 'Ponle un nombre a la lista.'],
  [
    'Er staat geen enkel onderdeel in.',
    'There isn’t a single item in it.',
    'Darin steht kein einziger Posten.',
    'No hay ningún elemento.'
  ],
  [
    'regels zijn nog niet nagekeken',
    'lines have not been checked yet',
    'Zeilen sind noch nicht geprüft',
    'líneas aún no se han revisado'
  ],
  [
    'Ze worden opgeslagen zoals ze er nu staan. Je kunt ze later nog aanpassen bij Bewerken.',
    'They will be saved as they are now. You can still change them later under Edit.',
    'Sie werden so gespeichert, wie sie jetzt dastehen. Du kannst sie später unter Bearbeiten noch ändern.',
    'Se guardarán tal como están ahora. Puedes cambiarlas más tarde en Editar.'
  ],
  ['Toch opslaan', 'Save anyway', 'Trotzdem speichern', 'Guardar de todos modos'],
  [
    'De lijst is niet helemaal opgeslagen. Kijk hem na bij Bewerken.',
    'The list wasn’t fully saved. Check it under Edit.',
    'Die Liste wurde nicht ganz gespeichert. Prüf sie unter Bearbeiten.',
    'La lista no se guardó del todo. Revísala en Editar.'
  ],
  ['Mep-lijst opgeslagen', 'Prep list saved', 'MEP-Liste gespeichert', 'Lista MEP guardada'],
  [
    'Per post, met couverts en afvinken.',
    'Per station, with covers and ticking off.',
    'Pro Posten, mit Gedecken und Abhaken.',
    'Por partida, con cubiertos y marcado.'
  ],
  ['Nodig', 'Needed', 'Nötig', 'Necesario'],
  ['Bezig', 'In progress', 'In Arbeit', 'En curso'],
  ['Op voorraad', 'In stock', 'Auf Vorrat', 'En stock'],
  ['Weglaten', 'Leave out', 'Weglassen', 'Omitir'],
  ['ongeveer', 'approximately', 'ungefähr', 'aproximadamente'],
  ['per couvert?', 'per cover?', 'pro Gedeck?', '¿por cubierto?'],
  ['getal zonder eenheid', 'number without unit', 'Zahl ohne Einheit', 'número sin unidad'],
  ['kopje of onderdeel?', 'heading or item?', 'Überschrift oder Posten?', '¿título o elemento?'],
  [
    'In de proefweek kan een keukenteam hooguit 10 recepten hebben.',
    'During the trial week a kitchen team can have up to 10 recipes.',
    'In der Testwoche kann ein Küchenteam höchstens 10 Rezepte haben.',
    'Durante la semana de prueba un equipo de cocina puede tener como máximo 10 recetas.'
  ],
  [
    'Dit keukenteam heeft al 10 recepten. In de proefweek kan een keukenteam hooguit 10 recepten hebben.',
    'This kitchen team already has 10 recipes. During the trial week a kitchen team can have up to 10 recipes.',
    'Dieses Küchenteam hat schon 10 Rezepte. In der Testwoche kann ein Küchenteam höchstens 10 Rezepte haben.',
    'Este equipo de cocina ya tiene 10 recetas. Durante la semana de prueba un equipo de cocina puede tener como máximo 10 recetas.'
  ],
  [
    'In de proefweek kan een keukenteam hooguit 10 recepten hebben. Er is nog ruimte voor',
    'During the trial week a kitchen team can have up to 10 recipes. There is room left for',
    'In der Testwoche kann ein Küchenteam höchstens 10 Rezepte haben. Platz ist noch für',
    'Durante la semana de prueba un equipo de cocina puede tener como máximo 10 recetas. Queda espacio para'
  ],
  [
    'Keukenteam in de proefweek',
    'Kitchen team in the trial week',
    'Küchenteam in der Testwoche',
    'Equipo de cocina en la semana de prueba'
  ],
  [
    'Met Savour Pro is er geen grens.',
    'With Savour Pro there is no limit.',
    'Mit Savour Pro gibt es keine Grenze.',
    'Con Savour Pro no hay límite.'
  ],
  [
    'Met Savour Pro van de eigenaar is er geen grens.',
    'With the owner’s Savour Pro there is no limit.',
    'Mit Savour Pro des Eigentümers gibt es keine Grenze.',
    'Con Savour Pro del propietario no hay límite.'
  ],
  ['Kopie naar mijn recepten', 'Copy to my recipes', 'In meine Rezepte kopieren', 'Copiar a mis recetas'],
  [
    'Kopiëren naar je eigen recepten is onderdeel van Savour Pro',
    'Copying to your own recipes is part of Savour Pro',
    'In deine eigenen Rezepte kopieren gehört zu Savour Pro',
    'Copiar a tus propias recetas es parte de Savour Pro'
  ],
  [
    'Als lid van een keukenteam bekijk, print en reken je de recepten gratis om. Een eigen kopie maken om zelf aan te passen kan met Savour Pro.',
    'As a kitchen team member you view, print and scale the recipes for free. Making your own copy to edit yourself is part of Savour Pro.',
    'Als Mitglied eines Küchenteams siehst, druckst und rechnest du die Rezepte kostenlos um. Eine eigene Kopie zum Bearbeiten geht mit Savour Pro.',
    'Como miembro de un equipo de cocina ves, imprimes y escalas las recetas gratis. Hacer tu propia copia para editarla es con Savour Pro.'
  ],
  ['Open het keukenteam', 'Open the kitchen team', 'Öffne das Küchenteam', 'Abre el equipo de cocina'],
  [
    'Alle recepten van je keuken op één plek, op elke telefoon.',
    'All your kitchen’s recipes in one place, on every phone.',
    'Alle Rezepte deiner Küche an einem Ort, auf jedem Handy.',
    'Todas las recetas de tu cocina en un solo lugar, en cada teléfono.'
  ],
  ['Kook, reken om en print', 'Cook, scale and print', 'Kochen, umrechnen und drucken', 'Cocina, escala e imprime'],
  [
    'Open een recept, kies de kookmodus of reken om naar je aantal.',
    'Open a recipe, choose cooking mode or scale to your number.',
    'Öffne ein Rezept, wähle den Kochmodus oder rechne auf deine Menge um.',
    'Abre una receta, elige el modo cocina o escala a tu cantidad.'
  ],
  ['Ook je eigen recepten', 'Your own recipes too', 'Auch deine eigenen Rezepte', 'También tus propias recetas'],
  [
    'Je eigen recepten zet je in je eigen receptenboek.',
    'Your own recipes go in your own recipe book.',
    'Deine eigenen Rezepte kommen in dein eigenes Rezeptbuch.',
    'Tus propias recetas van en tu propio recetario.'
  ],
  [
    'Je keukenteam staat klaar.',
    'Your kitchen team is ready.',
    'Dein Küchenteam ist bereit.',
    'Tu equipo de cocina está listo.'
  ],
  ['Je bent lid van', 'You are a member of', 'Du bist Mitglied von', 'Eres miembro de'],
  [
    'De recepten van je keuken staan daar.',
    'Your kitchen’s recipes are there.',
    'Dort stehen die Rezepte deiner Küche.',
    'Ahí están las recetas de tu cocina.'
  ],
  ['Open', 'Open', 'Öffnen', 'Abrir'],
  [
    'Eigen recepten importeren',
    'Import your own recipes',
    'Eigene Rezepte importieren',
    'Importar tus propias recetas'
  ],
  [
    'De recepten van je keuken staan in het keukenteam',
    'Your kitchen’s recipes are in the kitchen team',
    'Die Rezepte deiner Küche stehen im Küchenteam',
    'Las recetas de tu cocina están en el equipo de cocina'
  ],
  [
    'Je eigen receptenboek is nog leeg; daar zet je recepten die alleen van jou zijn.',
    'Your own recipe book is still empty; that is for recipes that are only yours.',
    'Dein eigenes Rezeptbuch ist noch leer; dort kommen Rezepte hin, die nur dir gehören.',
    'Tu propio recetario aún está vacío; ahí van las recetas que son solo tuyas.'
  ],
  // ---- Algemeen ----
  [
    'Savour — professioneel receptbeheer',
    'Savour — professional recipe management',
    'Savour — professionelle Rezeptverwaltung',
    'Savour — gestión profesional de recetas'
  ],
  // ---- Startpagina (2026-10-22): zoektermen en echte keukentaal ----
  [
    'Savour — receptenapp voor chefs: recepten organiseren en delen',
    'Savour — recipe app for chefs: organise and share recipes',
    'Savour — Rezept-App für Köche: Rezepte organisieren und teilen',
    'Savour — app de recetas para chefs: organiza y comparte recetas'
  ],
  [
    'Receptenapp voor chefs en keukenteams',
    'Recipe app for chefs and kitchen teams',
    'Rezept-App für Köche und Küchenteams',
    'App de recetas para chefs y equipos de cocina'
  ],
  [
    'Savour is een app en website om je recepten te organiseren. Al je recepturen uit Word, PDF en handgeschreven kladjes komen in één receptenboek, voor jou en je hele brigade.',
    'Savour is an app and website to organise your recipes. All your recipes from Word, PDF and handwritten notes come together in one recipe book, for you and your whole brigade.',
    'Savour ist eine App und Website, um deine Rezepte zu organisieren. Alle deine Rezepturen aus Word, PDF und handschriftlichen Notizen landen in einem Rezeptbuch, für dich und deine ganze Brigade.',
    'Savour es una app y web para organizar tus recetas. Todas tus recetas de Word, PDF y notas escritas a mano en un solo recetario, para ti y toda tu brigada.'
  ],
  [
    '1.400 recepten uit Word geïmporteerd in 2 minuten. Getest in onze eigen keuken.',
    '1,400 recipes imported from Word in 2 minutes. Tested in our own kitchen.',
    '1.400 Rezepte in 2 Minuten aus Word importiert. Getestet in unserer eigenen Küche.',
    '1.400 recetas importadas de Word en 2 minutos. Probado en nuestra propia cocina.'
  ],
  ['Gratis beginnen', 'Start for free', 'Kostenlos starten', 'Empieza gratis'],
  [
    '21 echte recepten, geen account nodig',
    '21 real recipes, no account needed',
    '21 echte Rezepte, kein Konto nötig',
    '21 recetas reales, sin cuenta'
  ],
  [
    'Recepten digitaliseren zonder overtypen',
    'Digitise your recipes without retyping',
    'Rezepte digitalisieren ohne Abtippen',
    'Digitaliza tus recetas sin volver a escribirlas'
  ],
  [
    "We zijn zelf chefs. Onze recepten lagen jarenlang overal: in Word-bestanden van honderden pagina's, op papiertjes met koffievlekken aan de muur, op foto's in drie verschillende telefoons.",
    'We are chefs ourselves. For years our recipes were everywhere: in Word files hundreds of pages long, on coffee-stained notes on the wall, in photos on three different phones.',
    'Wir sind selbst Köche. Unsere Rezepte lagen jahrelang überall: in Word-Dateien mit Hunderten Seiten, auf Zetteln mit Kaffeeflecken an der Wand, auf Fotos in drei verschiedenen Handys.',
    'Somos chefs. Durante años nuestras recetas estaban por todas partes: en archivos de Word de cientos de páginas, en papeles con manchas de café en la pared, en fotos en tres móviles distintos.'
  ],
  [
    'Met Savour zet je dat in één keer om. Sleep je Word-bestand of PDF erin en Savour herkent zelf de titels, ingrediënten en bereiding. Een foto van een handgeschreven recept leest de AI voor je uit. Hoeveelheden worden nooit verzonnen: twijfelt Savour, dan zie je dat meteen en kijk je het zelf na.',
    'With Savour you convert it all in one go. Drop in your Word file or PDF and Savour recognises the titles, ingredients and method itself. A photo of a handwritten recipe is read for you by AI. Quantities are never made up: if Savour is unsure, you see it straight away and check it yourself.',
    'Mit Savour wandelst du das in einem Schritt um. Zieh deine Word-Datei oder PDF hinein und Savour erkennt Titel, Zutaten und Zubereitung selbst. Ein Foto eines handgeschriebenen Rezepts liest die KI für dich aus. Mengen werden nie erfunden: Ist Savour unsicher, siehst du das sofort und prüfst es selbst.',
    'Con Savour lo conviertes todo de una vez. Arrastra tu archivo de Word o PDF y Savour reconoce solo los títulos, ingredientes y elaboración. La IA lee por ti la foto de una receta escrita a mano. Nunca se inventan cantidades: si Savour duda, lo ves enseguida y lo revisas tú.'
  ],
  [
    'Recepten organiseren zoals jouw keuken werkt',
    'Organise recipes the way your kitchen works',
    'Rezepte so organisieren, wie deine Küche arbeitet',
    'Organiza las recetas como trabaja tu cocina'
  ],
  [
    'Sauzen, garnituren, patisserie, het lunchmenu: jij bepaalt de mappen en categorieën. Zoek op titel of op ingrediënt, of blader van A tot Z. Je beurre blanc vind je in drie seconden, ook midden in de service.',
    'Sauces, garnishes, pastry, the lunch menu: you decide the folders and categories. Search by title or ingredient, or browse from A to Z. You find your beurre blanc in three seconds, even in the middle of service.',
    'Saucen, Garnituren, Patisserie, das Mittagsmenü: Du bestimmst die Ordner und Kategorien. Suche nach Titel oder Zutat oder blättere von A bis Z. Deine Beurre blanc findest du in drei Sekunden, auch mitten im Service.',
    'Salsas, guarniciones, pastelería, el menú del mediodía: tú decides las carpetas y categorías. Busca por título o ingrediente, o recorre de la A a la Z. Encuentras tu beurre blanc en tres segundos, incluso en pleno servicio.'
  ],
  [
    'Recepturen delen met je keukenteam',
    'Share recipes with your kitchen team',
    'Rezepturen mit deinem Küchenteam teilen',
    'Comparte recetas con tu equipo de cocina'
  ],
  [
    'Maak een keukenteam en nodig je koks uit. Jij beheert, je sous-chef mag aanpassen en de rest kan meekijken. Iedereen werkt met dezelfde versie, en een nieuwe kok heeft op de eerste dag alle recepten op de telefoon.',
    'Create a kitchen team and invite your cooks. You manage it, your sous-chef can edit and the rest can view. Everyone works from the same version, and a new cook has every recipe on their phone on day one.',
    'Erstelle ein Küchenteam und lade deine Köche ein. Du verwaltest, dein Sous-Chef darf bearbeiten und der Rest kann mitlesen. Alle arbeiten mit derselben Version, und neue Köche haben am ersten Tag alle Rezepte auf dem Handy.',
    'Crea un equipo de cocina e invita a tus cocineros. Tú la gestionas, tu segundo de cocina puede editar y el resto puede ver. Todos trabajan con la misma versión, y un cocinero nuevo tiene todas las recetas en el móvil desde el primer día.'
  ],
  [
    'Opschalen en printen voor de service',
    'Scale and print for service',
    'Hochrechnen und drucken für den Service',
    'Escala e imprime para el servicio'
  ],
  [
    'Haal je 50 brownies uit één recept en heb je er 1.000 nodig? Savour rekent het om. Moeten alle ijsrecepten in de receptenklapper? Print de hele map in één keer, in plaats van 50 bestanden één voor één.',
    'One recipe makes 50 brownies and you need 1,000? Savour does the maths. All the ice cream recipes need to go in the binder? Print the whole folder at once, instead of 50 files one by one.',
    'Ein Rezept ergibt 50 Brownies und du brauchst 1.000? Savour rechnet es um. Alle Eisrezepte sollen in den Ordner? Drucke den ganzen Ordner auf einmal, statt 50 Dateien einzeln.',
    '¿Una receta da 50 brownies y necesitas 1.000? Savour hace la cuenta. ¿Todas las recetas de helado van a la carpeta? Imprime la carpeta entera de una vez, en lugar de 50 archivos uno a uno.'
  ],
  [
    'Op computer, tablet en telefoon',
    'On computer, tablet and phone',
    'Auf Computer, Tablet und Handy',
    'En ordenador, tableta y móvil'
  ],
  [
    'Op kantoor importeer en orden je op de computer. In de keuken gebruik je je telefoon of tablet, met grote letters in de kookmodus. Er hoeft niets geïnstalleerd te worden.',
    'In the office you import and organise on the computer. In the kitchen you use your phone or tablet, with large text in cook mode. Nothing to install.',
    'Im Büro importierst und ordnest du am Computer. In der Küche nutzt du Handy oder Tablet, mit großer Schrift im Kochmodus. Es muss nichts installiert werden.',
    'En la oficina importas y ordenas en el ordenador. En la cocina usas el móvil o la tableta, con letra grande en el modo cocina. No hay que instalar nada.'
  ],
  ['Voor wie?', 'Who is it for?', 'Für wen?', '¿Para quién?'],
  [
    'Chef-koks en sous-chefs, patissiers, cateraars, horecaondernemers met meerdere zaken en koksopleidingen. Iedereen die recepturen moet bewaren, delen en terugvinden.',
    'Head chefs and sous-chefs, pastry chefs, caterers, restaurant owners with several locations and culinary schools. Anyone who needs to keep, share and find recipes.',
    'Küchenchefs und Sous-Chefs, Patissiers, Caterer, Gastronomen mit mehreren Betrieben und Kochschulen. Alle, die Rezepturen aufbewahren, teilen und wiederfinden müssen.',
    'Jefes de cocina y segundos, pasteleros, empresas de catering, hosteleros con varios locales y escuelas de cocina. Cualquiera que necesite guardar, compartir y encontrar recetas.'
  ],
  ['Vragen over Savour', 'Questions about Savour', 'Fragen zu Savour', 'Preguntas sobre Savour'],
  [
    'Welke app gebruik ik om recepten te organiseren voor mijn restaurant?',
    'Which app do I use to organise recipes for my restaurant?',
    'Welche App nutze ich, um Rezepte für mein Restaurant zu organisieren?',
    '¿Qué app uso para organizar las recetas de mi restaurante?'
  ],
  [
    'Savour is gemaakt voor professionele keukens: je importeert je bestaande recepten, ordent ze in mappen en deelt ze met je team. Je begint gratis.',
    'Savour is made for professional kitchens: you import your existing recipes, organise them in folders and share them with your team. You start for free.',
    'Savour ist für Profiküchen gemacht: Du importierst deine bestehenden Rezepte, ordnest sie in Ordnern und teilst sie mit deinem Team. Du startest kostenlos.',
    'Savour está hecho para cocinas profesionales: importas tus recetas, las ordenas en carpetas y las compartes con tu equipo. Empiezas gratis.'
  ],
  [
    'Hoe digitaliseer ik handgeschreven recepten?',
    'How do I digitise handwritten recipes?',
    'Wie digitalisiere ich handgeschriebene Rezepte?',
    '¿Cómo digitalizo recetas escritas a mano?'
  ],
  [
    'Maak een foto van het recept en upload hem in Savour. De AI zet hem om in een net recept met ingrediënten en bereiding, dat je daarna controleert.',
    'Take a photo of the recipe and upload it to Savour. The AI turns it into a clean recipe with ingredients and method, which you then check.',
    'Mach ein Foto vom Rezept und lade es in Savour hoch. Die KI macht daraus ein sauberes Rezept mit Zutaten und Zubereitung, das du danach prüfst.',
    'Haz una foto de la receta y súbela a Savour. La IA la convierte en una receta limpia con ingredientes y elaboración, que luego revisas.'
  ],
  [
    'Kan ik recepten uit Word of PDF importeren?',
    'Can I import recipes from Word or PDF?',
    'Kann ich Rezepte aus Word oder PDF importieren?',
    '¿Puedo importar recetas de Word o PDF?'
  ],
  [
    'Ja. Ook een bestand met honderden recepten tegelijk; Savour splitst ze zelf op.',
    'Yes. Even a file with hundreds of recipes at once; Savour splits them up itself.',
    'Ja. Auch eine Datei mit Hunderten Rezepten auf einmal; Savour trennt sie selbst auf.',
    'Sí. Incluso un archivo con cientos de recetas a la vez; Savour las separa solo.'
  ],
  [
    'Hoe deel ik recepten met mijn keukenteam?',
    'How do I share recipes with my kitchen team?',
    'Wie teile ich Rezepte mit meinem Küchenteam?',
    '¿Cómo comparto recetas con mi equipo de cocina?'
  ],
  [
    "Met een keukenteam. Je nodigt collega's uit en geeft ze rechten om mee te kijken of mee te werken.",
    'With a kitchen team. You invite colleagues and give them rights to view or to edit.',
    'Mit einem Küchenteam. Du lädst Kollegen ein und gibst ihnen Rechte zum Ansehen oder Mitarbeiten.',
    'Con un equipo de cocina. Invitas a tus compañeros y les das permiso para ver o colaborar.'
  ],
  [
    'Is Savour ook voor thuiskoks?',
    'Is Savour for home cooks too?',
    'Ist Savour auch für Hobbyköche?',
    '¿Savour también es para cocineros caseros?'
  ],
  [
    'Het kan, maar Savour is gebouwd voor de professionele keuken: grote receptenboeken, teams en de service.',
    'It can be, but Savour is built for the professional kitchen: big recipe books, teams and service.',
    'Das geht, aber Savour ist für die Profiküche gebaut: große Rezeptbücher, Teams und den Service.',
    'Puede servir, pero Savour está hecho para la cocina profesional: grandes recetarios, equipos y el servicio.'
  ],
  ['Annuleren', 'Cancel', 'Abbrechen', 'Cancelar'],
  ['Opslaan', 'Save', 'Speichern', 'Guardar'],
  ['Opslaan…', 'Saving…', 'Speichern…', 'Guardando…'],
  ['Sluiten', 'Close', 'Schließen', 'Cerrar'],
  ['Doorgaan', 'Continue', 'Weiter', 'Continuar'],
  ['Verwijderen', 'Delete', 'Löschen', 'Eliminar'],
  ['Verlaten', 'Leave', 'Verlassen', 'Abandonar'],
  ['Toevoegen', 'Add', 'Hinzufügen', 'Añadir'],
  ['Wissen', 'Clear', 'Löschen', 'Borrar'],
  ['Terug', 'Back', 'Zurück', 'Volver'],
  ['← Terug', '← Back', '← Zurück', '← Volver'],
  ['Zoeken', 'Search', 'Suchen', 'Buscar'],
  ['Meer', 'More', 'Mehr', 'Más'],
  ['Minder', 'Less', 'Weniger', 'Menos'],
  ['Meer acties', 'More actions', 'Weitere Aktionen', 'Más acciones'],
  ['Bezig...', 'Working...', 'Bitte warten...', 'Procesando...'],
  ['Opnieuw proberen', 'Try again', 'Erneut versuchen', 'Reintentar'],
  ['Alle', 'All', 'Alle', 'Todas'],
  ['Alles', 'All', 'Alle', 'Todas'],
  ['Alles selecteren', 'Select all', 'Alle auswählen', 'Seleccionar todo'],
  ['Alles uitzetten', 'Deselect all', 'Alle abwählen', 'Desmarcar todo'],
  ['Selectie wissen', 'Clear selection', 'Auswahl aufheben', 'Borrar selección'],
  ['Selectie verwijderen', 'Delete selection', 'Auswahl löschen', 'Eliminar selección'],
  ['Naam', 'Name', 'Name', 'Nombre'],
  ['Naam wijzigen', 'Rename', 'Umbenennen', 'Cambiar nombre'],
  ['Titel', 'Title', 'Titel', 'Título'],
  ['Categorie', 'Category', 'Kategorie', 'Categoría'],
  ['Categorieën', 'Categories', 'Kategorien', 'Categorías'],
  ['Opbrengst', 'Yield', 'Ergibt', 'Rendimiento'],
  ['Ingrediënten', 'Ingredients', 'Zutaten', 'Ingredientes'],
  ['Bereiding', 'Method', 'Zubereitung', 'Preparación'],
  ['Recept', 'Recipe', 'Rezept', 'Receta'],
  ['Recepten', 'Recipes', 'Rezepte', 'Recetas'],
  ['Mappen', 'Folders', 'Ordner', 'Carpetas'],
  ['Home', 'Home', 'Start', 'Inicio'],
  ['Tools', 'Tools', 'Werkzeuge', 'Herramientas'],
  ['Instellingen', 'Settings', 'Einstellungen', 'Ajustes'],
  ['Favorieten', 'Favourites', 'Favoriten', 'Favoritos'],
  ['Favoriet', 'Favourite', 'Favorit', 'Favorito'],
  ['Delen', 'Share', 'Teilen', 'Compartir'],
  ['Printen', 'Print', 'Drucken', 'Imprimir'],
  ['Bewerken', 'Edit', 'Bearbeiten', 'Editar'],
  ['Kookmodus', 'Cooking mode', 'Kochmodus', 'Modo cocina'],
  ['Kookmodus sluiten', 'Exit cooking mode', 'Kochmodus beenden', 'Salir del modo cocina'],
  ['Origineel', 'Original', 'Original', 'Original'],
  ['Omrekenen', 'Convert', 'Umrechnen', 'Recalcular'],
  ['Basis', 'Base', 'Basis', 'Base'],
  ['Uitloggen', 'Log out', 'Abmelden', 'Cerrar sesión'],
  ['Menu', 'Menu', 'Menü', 'Menú'],
  ['Menu sluiten', 'Close menu', 'Menü schließen', 'Cerrar menú'],
  ['Keukenteams beheren', 'Manage kitchen teams', 'Küchenteams verwalten', 'Gestionar equipos de cocina'],
  [
    'In de community van Savour zien andere leden bij je berichten de naam uit je profiel, nooit je e-mailadres. De beheerder kan berichten verbergen of verwijderen die niet passen, zoals spam of reclame. Verwijder je je account, dan blijven je berichten staan als “Verwijderd account”, zonder je naam; wil je ze helemaal weg, verwijder ze dan eerst zelf of mail ons.',
    'In the Savour community, other members see the name from your profile next to your messages, never your email address. The administrator can hide or delete messages that do not belong there, such as spam or advertising. If you delete your account, your messages remain as “Deleted account”, without your name; if you want them gone completely, delete them yourself first or email us.',
    'In der Savour-Community sehen andere Mitglieder bei deinen Beiträgen den Namen aus deinem Profil, nie deine E-Mail-Adresse. Der Administrator kann unpassende Beiträge wie Spam oder Werbung ausblenden oder löschen. Löschst du dein Konto, bleiben deine Beiträge als „Gelöschtes Konto“ ohne deinen Namen stehen; möchtest du sie ganz entfernen, lösche sie vorher selbst oder schreib uns.',
    'En la comunidad de Savour, los demás miembros ven junto a tus mensajes el nombre de tu perfil, nunca tu correo electrónico. El administrador puede ocultar o eliminar mensajes que no encajen, como spam o publicidad. Si eliminas tu cuenta, tus mensajes se quedan como «Cuenta eliminada», sin tu nombre; si quieres que desaparezcan del todo, elimínalos tú antes o escríbenos.'
  ],
  ['Deze thread verwijderen?', 'Delete this thread?', 'Dieses Thema löschen?', '¿Eliminar este tema?'],
  [
    'Alle reacties erin worden ook verwijderd. Dit kan niet ongedaan worden gemaakt.',
    'All replies in it will be deleted too. This cannot be undone.',
    'Alle Antworten darin werden ebenfalls gelöscht. Das kann nicht rückgängig gemacht werden.',
    'También se eliminarán todas sus respuestas. No se puede deshacer.'
  ],
  ['Deze reactie verwijderen?', 'Delete this reply?', 'Diese Antwort löschen?', '¿Eliminar esta respuesta?'],
  [
    'Dit kan niet ongedaan worden gemaakt.',
    'This cannot be undone.',
    'Das kann nicht rückgängig gemacht werden.',
    'No se puede deshacer.'
  ],
  ['1 reactie', '1 reply', '1 Antwort', '1 respuesta'],
  ['door', 'by', 'von', 'por'],
  ['Community', 'Community', 'Community', 'Comunidad'],
  ['Team Savour', 'Team Savour', 'Team Savour', 'Equipo Savour'],
  [
    'De community wordt nog ingericht. Probeer het straks opnieuw.',
    'The community is still being set up. Please try again later.',
    'Die Community wird noch eingerichtet. Versuch es später noch einmal.',
    'La comunidad aún se está preparando. Inténtalo más tarde.'
  ],
  [
    'Er ging iets mis. Probeer het opnieuw.',
    'Something went wrong. Please try again.',
    'Etwas ist schiefgelaufen. Versuch es noch einmal.',
    'Algo salió mal. Inténtalo de nuevo.'
  ],
  [
    'In de demo kun je de community niet gebruiken. Maak een gratis account aan om mee te praten met andere koks.',
    'The community is not available in the demo. Create a free account to talk with other chefs.',
    'In der Demo ist die Community nicht verfügbar. Erstelle ein kostenloses Konto, um mit anderen Köchen zu sprechen.',
    'La comunidad no está disponible en la demo. Crea una cuenta gratuita para hablar con otros cocineros.'
  ],
  ['Laden…', 'Loading…', 'Wird geladen…', 'Cargando…'],
  [
    'Stel een vraag, deel een tip of vertel wat je mist in Savour. Andere koks en het team van Savour lezen mee.',
    'Ask a question, share a tip or tell us what you miss in Savour. Other chefs and the Savour team read along.',
    'Stell eine Frage, teile einen Tipp oder sag, was dir in Savour fehlt. Andere Köche und das Savour-Team lesen mit.',
    'Haz una pregunta, comparte un consejo o cuéntanos qué echas de menos en Savour. Otros cocineros y el equipo de Savour lo leen.'
  ],
  [
    'Andere leden zien je naam uit je profiel, nooit je e-mailadres. Houd het vriendelijk en zonder reclame; berichten die daar niet aan voldoen, kunnen worden verborgen.',
    'Other members see the name from your profile, never your email address. Keep it friendly and free of advertising; messages that are not may be hidden.',
    'Andere Mitglieder sehen den Namen aus deinem Profil, nie deine E-Mail-Adresse. Bleib freundlich und ohne Werbung; Beiträge, die das nicht sind, können ausgeblendet werden.',
    'Los demás miembros ven el nombre de tu perfil, nunca tu correo electrónico. Sé amable y sin publicidad; los mensajes que no lo sean pueden ocultarse.'
  ],
  ['Plaatsen', 'Post', 'Veröffentlichen', 'Publicar'],
  ['Nieuwe thread', 'New thread', 'Neues Thema', 'Nuevo tema'],
  ['reactie', 'reply', 'Antwort', 'respuesta'],
  ['reacties', 'replies', 'Antworten', 'respuestas'],
  ['Vast', 'Pinned', 'Angeheftet', 'Fijado'],
  ['Gesloten', 'Closed', 'Geschlossen', 'Cerrado'],
  ['Verborgen', 'Hidden', 'Ausgeblendet', 'Oculto'],
  [
    'Nog geen threads. Begin het eerste gesprek!',
    'No threads yet. Start the first conversation!',
    'Noch keine Themen. Starte das erste Gespräch!',
    'Todavía no hay temas. ¡Empieza la primera conversación!'
  ],
  [
    'Vul een titel en een bericht in.',
    'Enter a title and a message.',
    'Gib einen Titel und eine Nachricht ein.',
    'Escribe un título y un mensaje.'
  ],
  ['Alle threads', 'All threads', 'Alle Themen', 'Todos los temas'],
  [
    'Deze thread bestaat niet meer.',
    'This thread no longer exists.',
    'Dieses Thema gibt es nicht mehr.',
    'Este tema ya no existe.'
  ],
  ['Losmaken', 'Unpin', 'Lösen', 'Desfijar'],
  ['Vastzetten', 'Pin', 'Anheften', 'Fijar'],
  ['Heropenen', 'Reopen', 'Wieder öffnen', 'Reabrir'],
  ['bewerkt', 'edited', 'bearbeitet', 'editado'],
  ['Jouw reactie', 'Your reply', 'Deine Antwort', 'Tu respuesta'],
  ['Reageren', 'Reply', 'Antworten', 'Responder'],
  [
    'Deze thread is gesloten; reageren kan niet meer.',
    'This thread is closed; replies are no longer possible.',
    'Dieses Thema ist geschlossen; Antworten ist nicht mehr möglich.',
    'Este tema está cerrado; ya no se puede responder.'
  ],
  [
    'Log in om mee te doen in de community.',
    'Log in to join the community.',
    'Melde dich an, um in der Community mitzumachen.',
    'Inicia sesión para participar en la comunidad.'
  ],
  [
    'Je hebt het afgelopen uur al veel berichten geplaatst. Probeer het later nog eens.',
    'You have posted a lot of messages in the past hour. Please try again later.',
    'Du hast in der letzten Stunde schon viele Beiträge veröffentlicht. Versuch es später noch einmal.',
    'Has publicado muchos mensajes en la última hora. Inténtalo más tarde.'
  ],
  ['Categorieën verbergen', 'Hide categories', 'Kategorien ausblenden', 'Ocultar categorías'],
  ['Mappen verbergen', 'Hide folders', 'Ordner ausblenden', 'Ocultar carpetas'],
  ['Categorieën tonen', 'Show categories', 'Kategorien anzeigen', 'Mostrar categorías'],
  ['Mappen tonen', 'Show folders', 'Ordner anzeigen', 'Mostrar carpetas'],
  ['Savour Pro · proefweek', 'Savour Pro · trial week', 'Savour Pro · Testwoche', 'Savour Pro · semana de prueba'],
  ['Versturen', 'Send', 'Senden', 'Enviar'],
  [
    'Je sessie is verlopen. Log opnieuw in om verder te gaan.',
    'Your session has expired. Log in again to continue.',
    'Deine Sitzung ist abgelaufen. Melde dich erneut an, um weiterzumachen.',
    'Tu sesión ha caducado. Vuelve a iniciar sesión para continuar.'
  ],
  [
    'Veel AI-imports voor één bestand',
    'Many AI imports for one file',
    'Viele KI-Importe für eine Datei',
    'Muchas importaciones con IA para un archivo'
  ],
  // ---- Importeren zonder iets kwijt te raken (2026-11-11) ----
  [
    'Recepten wachten op opslaan',
    'Recipes waiting to be saved',
    'Rezepte warten aufs Speichern',
    'Recetas pendientes de guardar'
  ],
  [
    'recepten die de AI al voor je heeft gelezen, zijn nog niet opgeslagen',
    'recipes the AI already read for you have not been saved yet',
    'Rezepte, die die KI schon für dich gelesen hat, sind noch nicht gespeichert',
    'recetas que la IA ya leyó para ti aún no se han guardado'
  ],
  [
    'Ze tellen al als AI-import: je hoeft ze niet opnieuw te laten lezen.',
    'They already count as AI imports: you don’t need to have them read again.',
    'Sie zählen bereits als KI-Import: Du musst sie nicht erneut lesen lassen.',
    'Ya cuentan como importación con IA: no hace falta volver a leerlas.'
  ],
  ['Nu nakijken en opslaan', 'Review and save now', 'Jetzt prüfen und speichern', 'Revisar y guardar ahora'],
  [
    'Je krijgt ze de volgende keer weer te zien.',
    'You’ll see them again next time.',
    'Du siehst sie beim nächsten Mal wieder.',
    'Las verás de nuevo la próxima vez.'
  ],
  ['Niet bewaren', 'Don’t keep', 'Nicht behalten', 'No guardar'],
  [
    'Deze recepten worden niet opgeslagen.',
    'These recipes will not be saved.',
    'Diese Rezepte werden nicht gespeichert.',
    'Estas recetas no se guardarán.'
  ],
  ['Recepten niet bewaren?', 'Don’t keep these recipes?', 'Rezepte nicht behalten?', '¿No guardar las recetas?'],
  [
    'Je kunt ze daarna niet meer terugzetten.',
    'You won’t be able to restore them afterwards.',
    'Du kannst sie danach nicht mehr zurückholen.',
    'Después no podrás recuperarlas.'
  ],
  [
    'teruggezette recepten uit een eerdere import. Controleer ze en sla ze op.',
    'restored recipes from an earlier import. Check them and save them.',
    'wiederhergestellte Rezepte aus einem früheren Import. Prüfe und speichere sie.',
    'recetas recuperadas de una importación anterior. Revísalas y guárdalas.'
  ],
  ['Recepten worden geïmporteerd', 'Importing recipes', 'Rezepte werden importiert', 'Importando recetas'],
  [
    'Sluit Savour niet en ververs de pagina niet tot dit klaar is.',
    'Don’t close Savour or refresh the page until this is done.',
    'Schließe Savour nicht und lade die Seite nicht neu, bis dies fertig ist.',
    'No cierres Savour ni recargues la página hasta que termine.'
  ],
  ['Nog niet opgeslagen.', 'Not saved yet.', 'Noch nicht gespeichert.', 'Aún no guardado.'],
  [
    'Controleer de recepten en klik op "Alle recepten opslaan". Sluit je Savour eerder, dan bieden we ze de volgende keer opnieuw aan.',
    'Check the recipes and click "Save all recipes". If you close Savour before that, we’ll offer them again next time.',
    'Prüfe die Rezepte und klicke auf "Alle Rezepte speichern". Schließt du Savour vorher, bieten wir sie beim nächsten Mal erneut an.',
    'Revisa las recetas y haz clic en "Guardar todas las recetas". Si cierras Savour antes, te las ofreceremos de nuevo la próxima vez.'
  ],
  // ---- Recepten opschonen (2026-11-11) ----
  ['Nu', 'Now', 'Jetzt', 'Ahora'],
  ['Na opschonen', 'After tidying', 'Nach dem Aufräumen', 'Tras ordenar'],
  ['Je recepten opschonen?', 'Tidy up your recipes?', 'Rezepte aufräumen?', '¿Ordenar tus recetas?'],
  [
    'recepten kunnen netter: resten van het importeren (zoals "# Ingredients" of "(Source: …)"), alle ingrediënten op één regel, of de hoeveelheid achter het ingrediënt ("Boter 250 g"), waardoor omrekenen niet werkt. Savour kan dit voor je opschonen: kopjes en opmaak weg, de bron naar de beschrijving, elk ingrediënt op een eigen regel en de hoeveelheid vooraan ("250 g boter"). Geen hoeveelheid verandert, en je huidige versie wordt bewaard.',
    'recipes can be tidier: leftovers from importing (such as "# Ingredients" or "(Source: …)"), all ingredients on one line, or the quantity after the ingredient ("Butter 250 g"), which stops scaling from working. Savour can tidy this up for you: headings and formatting removed, the source moved to the description, each ingredient on its own line and the quantity first ("250 g butter"). No quantity changes, and your current version is kept.',
    'Rezepte können übersichtlicher werden: Reste vom Import (etwa "# Ingredients" oder "(Source: …)"), alle Zutaten in einer Zeile oder die Menge hinter der Zutat ("Butter 250 g"), wodurch das Umrechnen nicht funktioniert. Savour kann das für dich aufräumen: Überschriften und Formatierung weg, die Quelle in die Beschreibung, jede Zutat in eine eigene Zeile und die Menge nach vorne ("250 g Butter"). Keine Menge ändert sich, und deine jetzige Version wird gespeichert.',
    'recetas pueden quedar más ordenadas: restos de la importación (como "# Ingredients" o "(Source: …)"), todos los ingredientes en una sola línea, o la cantidad detrás del ingrediente ("Mantequilla 250 g"), con lo que no funciona el escalado. Savour puede ordenarlo por ti: sin encabezados ni formato, la fuente pasa a la descripción, cada ingrediente en su propia línea y la cantidad delante ("250 g mantequilla"). No cambia ninguna cantidad, y se guarda tu versión actual.'
  ],
  ['Ja, opschonen', 'Yes, tidy up', 'Ja, aufräumen', 'Sí, ordenar'],
  ['Nee, laten zoals het is', 'No, leave as is', 'Nein, so lassen', 'No, dejar como está'],
  [
    'Savour vraagt het niet opnieuw.',
    'Savour won’t ask again.',
    'Savour fragt nicht noch einmal.',
    'Savour no volverá a preguntar.'
  ],
  [
    'recepten worden opgeschoond…',
    'recipes are being tidied…',
    'Rezepte werden aufgeräumt…',
    'recetas se están ordenando…'
  ],
  ['recepten opgeschoond', 'recipes tidied', 'Rezepte aufgeräumt', 'recetas ordenadas'],
  ['niet gelukt', 'failed', 'fehlgeschlagen', 'fallidas'],
  // ---- Nieuwe versie van Savour (2026-11-11) ----
  [
    'Er is een nieuwe versie van Savour.',
    'A new version of Savour is available.',
    'Es gibt eine neue Version von Savour.',
    'Hay una nueva versión de Savour.'
  ],
  ['Nu vernieuwen', 'Refresh now', 'Jetzt aktualisieren', 'Actualizar ahora'],
  ['Nu vernieuwen?', 'Refresh now?', 'Jetzt aktualisieren?', '¿Actualizar ahora?'],
  [
    'Je hebt recepten in de controle die nog niet zijn opgeslagen. Savour biedt ze daarna opnieuw aan, maar wijzigingen die je zelf hebt gemaakt gaan verloren.',
    'You have recipes under review that haven’t been saved yet. Savour will offer them again afterwards, but changes you made yourself will be lost.',
    'Du hast Rezepte in der Prüfung, die noch nicht gespeichert sind. Savour bietet sie danach erneut an, aber deine eigenen Änderungen gehen verloren.',
    'Tienes recetas en revisión que aún no se han guardado. Savour te las volverá a ofrecer, pero se perderán los cambios que hayas hecho tú.'
  ],
  ['Toch vernieuwen', 'Refresh anyway', 'Trotzdem aktualisieren', 'Actualizar de todos modos'],
  [
    'Elk bestand dat je importeert, bewaren we ook 60 dagen als origineel in je eigen, afgeschermde map, zodat we een mislukte import kunnen terugzien en oplossen. Staat “Help de Savour-lezer verbeteren” aan, dan bewaren we bovendien per geïmporteerd recept de versie zoals de lezer of de AI het las en zoals je het opsloeg (bij een foto alleen de tekst). Zo zien we wat je daarna nog verbetert. Het Savour-team bekijkt dit dagelijks, ook met behulp van AI-hulpmiddelen, om imports te controleren en de lezer te verbeteren. Het wordt met niemand anders gedeeld en wij gebruiken het niet om AI te trainen. Zet je de instelling uit, dan kun je deze versies laten weghalen; verwijder je je account, dan gaan ze mee.',
    'We also keep every file you import as an original for 60 days in your own protected folder, so we can look back at a failed import and fix it. If “Help improve the Savour reader” is on, we also keep, for each imported recipe, the version as the reader or the AI read it and as you saved it (for a photo, only the text). This shows us what you correct afterwards. The Savour team reviews this daily, also with the help of AI tools, to check imports and improve the reader. It is not shared with anyone else and we do not use it to train AI. If you turn the setting off, you can have these versions removed; if you delete your account, they are deleted too.',
    'Jede Datei, die du importierst, bewahren wir außerdem 60 Tage lang als Original in deinem eigenen, geschützten Ordner auf, damit wir einen fehlgeschlagenen Import nachvollziehen und beheben können. Ist „Hilf, den Savour-Leser zu verbessern“ an, speichern wir zusätzlich für jedes importierte Rezept die Version, wie der Leser oder die KI es gelesen hat und wie du es gespeichert hast (bei einem Foto nur den Text). So sehen wir, was du danach noch verbesserst. Das Savour-Team prüft dies täglich, auch mithilfe von KI-Werkzeugen, um Importe zu kontrollieren und den Leser zu verbessern. Es wird mit niemandem sonst geteilt, und wir verwenden es nicht zum Trainieren von KI. Schaltest du die Einstellung aus, kannst du diese Versionen entfernen lassen; löschst du dein Konto, werden sie mitgelöscht.',
    'También guardamos cada archivo que importas como original durante 60 días en tu propia carpeta protegida, para poder revisar y solucionar una importación fallida. Si «Ayuda a mejorar el lector de Savour» está activado, guardamos además, por cada receta importada, la versión tal como la leyó el lector o la IA y tal como la guardaste (en una foto, solo el texto). Así vemos lo que corriges después. El equipo de Savour lo revisa a diario, también con ayuda de herramientas de IA, para comprobar las importaciones y mejorar el lector. No se comparte con nadie más y no lo usamos para entrenar IA. Si desactivas la opción, puedes pedir que se eliminen estas versiones; si eliminas tu cuenta, se eliminan también.'
  ],
  ['Alleen de Savour-lezer', 'Only the Savour reader', 'Nur der Savour-Leser', 'Solo el lector de Savour'],
  [
    'Gratis. Een gescande PDF kan alleen de AI lezen: die wordt overgeslagen.',
    'Free. Only the AI can read a scanned PDF, so it will be skipped.',
    'Kostenlos. Ein gescanntes PDF kann nur die KI lesen: es wird übersprungen.',
    'Gratis. Un PDF escaneado solo lo puede leer la IA, así que se omitirá.'
  ],
  [
    'Gratis. Wat de lezer niet zeker weet, krijgt een markering om te controleren.',
    'Free. Anything the reader is unsure about gets marked for you to check.',
    'Kostenlos. Was der Leser nicht sicher weiß, wird zum Prüfen markiert.',
    'Gratis. Lo que el lector no tenga claro se marca para que lo revises.'
  ],
  ['Met de AI lezen', 'Read with the AI', 'Mit der KI lesen', 'Leer con la IA'],
  [
    'Tot je AI-imports op zijn; daarna neemt de Savour-lezer het over.',
    'Until your AI imports run out; after that the Savour reader takes over.',
    'Bis deine KI-Importe aufgebraucht sind; danach übernimmt der Savour-Leser.',
    'Hasta que se acaben tus importaciones con IA; después sigue el lector de Savour.'
  ],
  [
    'Gescande PDF overgeslagen: die kan alleen de AI lezen.',
    'Scanned PDF skipped: only the AI can read it.',
    'Gescanntes PDF übersprungen: Nur die KI kann es lesen.',
    'PDF escaneado omitido: solo la IA puede leerlo.'
  ],
  [
    'Met een gratis account kun je in een keukenteam de recepten bekijken, printen en omrekenen; recepten toevoegen en bewerken kan met Savour Pro.',
    'With a free account you can view, print and scale the recipes in a kitchen team; adding and editing recipes is possible with Savour Pro.',
    'Mit einem kostenlosen Konto kannst du die Rezepte in einem Küchenteam ansehen, drucken und umrechnen; Rezepte hinzufügen und bearbeiten geht mit Savour Pro.',
    'Con una cuenta gratuita puedes ver, imprimir y escalar las recetas de un equipo de cocina; añadir y editar recetas es posible con Savour Pro.'
  ],
  [
    'Recepten toevoegen en bewerken in een keukenteam',
    'Adding and editing recipes in a kitchen team',
    'Rezepte in einem Küchenteam hinzufügen und bearbeiten',
    'Añadir y editar recetas en un equipo de cocina'
  ],
  [
    'Bekijken met een gratis account',
    'Viewing with a free account',
    'Ansehen mit einem kostenlosen Konto',
    'Ver con una cuenta gratuita'
  ],
  [
    'Je bent sous-chef of eigenaar in dit keukenteam. Recepten toevoegen, aanpassen en mappen beheren kan met Savour Pro, of met Savour Zakelijk van je keuken.',
    'You are a sous-chef or owner in this kitchen team. Adding and editing recipes and managing folders is possible with Savour Pro, or with Savour Business from your kitchen.',
    'Du bist Sous-Chef oder Eigentümer in diesem Küchenteam. Rezepte hinzufügen, bearbeiten und Ordner verwalten geht mit Savour Pro oder mit Savour Business deiner Küche.',
    'Eres sous-chef o propietario en este equipo de cocina. Añadir y editar recetas y gestionar carpetas es posible con Savour Pro o con Savour Empresa de tu cocina.'
  ],
  ['Mijn Savour', 'My Savour', 'Mein Savour', 'Mi Savour'],
  [
    'Je hele receptenboek, je favorieten en de categorieën.',
    'Your whole recipe book, your favourites and the categories.',
    'Dein ganzes Rezeptbuch, deine Favoriten und die Kategorien.',
    'Todo tu recetario, tus favoritas y las categorías.'
  ],
  [
    'Jouw mappen, in jouw volgorde.',
    'Your folders, in your order.',
    'Deine Ordner, in deiner Reihenfolge.',
    'Tus carpetas, en tu orden.'
  ],
  [
    'Eén receptenboek voor je hele brigade.',
    'One recipe book for your whole brigade.',
    'Ein Rezeptbuch für deine ganze Brigade.',
    'Un recetario para toda tu brigada.'
  ],
  [
    'Hulpmiddelen voor in de keuken.',
    'Tools for the kitchen.',
    'Hilfsmittel für die Küche.',
    'Herramientas para la cocina.'
  ],
  [
    'De 14 allergenen bij elk recept.',
    'The 14 allergens for every recipe.',
    'Die 14 Allergene bei jedem Rezept.',
    'Los 14 alérgenos en cada receta.'
  ],
  [
    'Je abonnement, collega’s en instellingen.',
    'Your subscription, colleagues and settings.',
    'Dein Abo, Kollegen und Einstellungen.',
    'Tu suscripción, compañeros y ajustes.'
  ],
  ['Inloggen', 'Log in', 'Anmelden', 'Iniciar sesión'],
  ['Mijn account', 'My account', 'Mein Konto', 'Mi cuenta'],
  ['Account', 'Account', 'Konto', 'Cuenta'],
  ['Profiel', 'Profile', 'Profil', 'Perfil'],
  ['Profielfoto', 'Profile photo', 'Profilfoto', 'Foto de perfil'],
  ['Functie', 'Position', 'Position', 'Puesto'],
  ['Wachtwoord', 'Password', 'Passwort', 'Contraseña'],
  ['Nieuw wachtwoord', 'New password', 'Neues Passwort', 'Nueva contraseña'],
  ['Voornaam', 'First name', 'Vorname', 'Nombre'],
  ['Achternaam', 'Last name', 'Nachname', 'Apellidos'],
  ['Onderwerp', 'Subject', 'Betreff', 'Asunto'],
  ['Pagina', 'Page', 'Seite', 'Página'],
  ['Screenshot', 'Screenshot', 'Screenshot', 'Captura de pantalla'],
  ['Weergave', 'Appearance', 'Darstellung', 'Apariencia'],
  ['Donker', 'Dark', 'Dunkel', 'Oscuro'],
  ['Licht', 'Light', 'Hell', 'Claro'],
  ['Demo', 'Demo', 'Demo', 'Demo'],
  ['Demo account', 'Demo account', 'Demokonto', 'Cuenta demo'],
  [
    'Demo account · niets wordt opgeslagen',
    'Demo account · nothing is saved',
    'Demokonto · nichts wird gespeichert',
    'Cuenta demo · no se guarda nada'
  ],
  [
    'Demo geladen · 21 echte recepten',
    'Demo loaded · 21 real recipes',
    'Demo geladen · 21 echte Rezepte',
    'Demo cargada · 21 recetas reales'
  ],
  ['Demo-recept verwijderd', 'Demo recipe deleted', 'Demorezept gelöscht', 'Receta demo eliminada'],
  ['Jij', 'You', 'Du', 'Tú'],
  ['Teamlid', 'Team member', 'Teammitglied', 'Miembro del equipo'],
  ['Dit teamlid', 'This team member', 'Dieses Teammitglied', 'Este miembro'],
  ['Eigenaar', 'Owner', 'Eigentümer', 'Propietario'],
  ['Editor', 'Editor', 'Bearbeiter', 'Editor'],
  ['Viewer', 'Viewer', 'Betrachter', 'Lector'],
  ['Rechten', 'Permissions', 'Rechte', 'Permisos'],
  ['Gedeeld', 'Shared', 'Geteilt', 'Compartido'],
  ['Gedeeld via', 'Shared via', 'Geteilt über', 'Compartido vía'],
  ['Onbenoemd recept', 'Untitled recipe', 'Unbenanntes Rezept', 'Receta sin título'],
  ['Zonder titel', 'Untitled', 'Ohne Titel', 'Sin título'],
  ['Geïmporteerd recept', 'Imported recipe', 'Importiertes Rezept', 'Receta importada'],
  ['Eigen recepten', 'My recipes', 'Eigene Rezepte', 'Mis recetas'],
  ['Eigen categorie', 'Own category', 'Eigene Kategorie', 'Categoría propia'],
  ['onbekende fout', 'unknown error', 'unbekannter Fehler', 'error desconocido'],

  ['Overig', 'Other', 'Sonstiges', 'Otros'],
  ['E-mailadres', 'Email address', 'E-Mail-Adresse', 'Correo electrónico'],
  ['naam@voorbeeld.nl', 'name@example.com', 'name@beispiel.de', 'nombre@ejemplo.es'],
  ['chef@keuken.nl', 'chef@kitchen.com', 'koch@kueche.de', 'chef@cocina.es'],
  ['Afbeelding wijzigen', 'Change image', 'Bild ändern', 'Cambiar imagen'],
  ['Recept verwijderen', 'Delete recipe', 'Rezept löschen', 'Eliminar receta'],
  ['Recepten beheren', 'Manage recipes', 'Rezepte verwalten', 'Gestionar recetas'],
  ['Batch opslaan', 'Save batch', 'Stapel speichern', 'Guardar lote'],
  ['Voor professionals', 'For professionals', 'Für Profis', 'Para profesionales'],
  ['Welkom terug.', 'Welcome back.', 'Willkommen zurück.', 'Bienvenido de nuevo.'],
  ['Alles over Savour.', 'All about Savour.', 'Alles über Savour.', 'Todo sobre Savour.'],
  [
    'Vul je e-mailadres en wachtwoord in.',
    'Enter your email address and password.',
    'Gib deine E-Mail-Adresse und dein Passwort ein.',
    'Introduce tu correo y contraseña.'
  ],
  [
    'Inloggen mislukt. Controleer je gegevens.',
    'Login failed. Check your details.',
    'Anmeldung fehlgeschlagen. Prüfe deine Angaben.',
    'Error al iniciar sesión. Revisa tus datos.'
  ],
  [
    'Wachtwoord herstellen is mislukt.',
    'Password reset failed.',
    'Zurücksetzen des Passworts fehlgeschlagen.',
    'No se pudo restablecer la contraseña.'
  ],
  [
    'Je bent uitgenodigd voor het keukenteam',
    'You have been invited to the kitchen team',
    'Du wurdest eingeladen in das Küchenteam',
    'Te han invitado al equipo de cocina'
  ],
  ['bij Savour', 'on Savour', 'bei Savour', 'en Savour'],
  ['in Savour', 'in Savour', 'in Savour', 'en Savour'],
  ['in Savour.', 'in Savour.', 'in Savour.', 'en Savour.'],
  ['in Savour:', 'in Savour:', 'in Savour:', 'en Savour:'],
  ['persoonlijke recepten', 'personal recipes', 'persönliche Rezepte', 'recetas personales'],
  ['persoonlijke mappen', 'personal folders', 'persönliche Ordner', 'carpetas personales'],
  ['keukenteams', 'kitchen teams', 'Küchenteams', 'equipos de cocina'],
  ['· alfabetisch', '· alphabetical', '· alphabetisch', '· alfabético'],
  ['Gedeeld door', 'Shared by', 'Geteilt von', 'Compartido por'],
  [
    'Geen verschillende versies meer. Geen zoeken naar het laatste recept.',
    'No more different versions. No more hunting for the latest recipe.',
    'Keine verschiedenen Versionen mehr. Kein Suchen nach dem neuesten Rezept.',
    'Se acabaron las versiones distintas. Se acabó buscar la última receta.'
  ],
  [
    'Eén plek voor de recepten die ertoe doen.',
    'One place for the recipes that matter.',
    'Ein Ort für die Rezepte, auf die es ankommt.',
    'Un lugar para las recetas que importan.'
  ],
  [
    'Een relevante horecapartner, precies naast je workflow.',
    'A relevant hospitality partner, right next to your workflow.',
    'Ein passender Gastro-Partner, direkt neben deinem Arbeitsablauf.',
    'Un socio de hostelería relevante, justo al lado de tu trabajo.'
  ],
  [
    'Bijvoorbeeld een leverancier van ingrediënten, apparatuur of keukenservices.',
    'For example a supplier of ingredients, equipment or kitchen services.',
    'Zum Beispiel ein Lieferant von Zutaten, Geräten oder Küchenservices.',
    'Por ejemplo, un proveedor de ingredientes, equipamiento o servicios de cocina.'
  ],
  [
    'Kies hoe je een recept wilt toevoegen. Importeren blijft werken zoals je gewend bent; zelf invoeren opent de recepteditor in hetzelfde venster.',
    'Choose how you want to add a recipe. Importing works as usual; entering manually opens the recipe editor in the same window.',
    'Wähle, wie du ein Rezept hinzufügen möchtest. Der Import funktioniert wie gewohnt; die manuelle Eingabe öffnet den Rezepteditor im selben Fenster.',
    'Elige cómo quieres añadir una receta. La importación funciona como siempre; introducirla manualmente abre el editor en la misma ventana.'
  ],
  [
    'Na het importeren blijft het recept eerst controleerbaar en bewerkbaar. Bij een bron met meerdere recepten opent Savour automatisch een batchcontrole.',
    'After importing, the recipe stays open for review and editing first. If a source contains multiple recipes, Savour automatically opens a batch review.',
    'Nach dem Import bleibt das Rezept zunächst prüf- und bearbeitbar. Enthält eine Quelle mehrere Rezepte, öffnet Savour automatisch eine Stapelprüfung.',
    'Tras importar, la receta queda abierta para revisarla y editarla. Si una fuente contiene varias recetas, Savour abre automáticamente una revisión por lotes.'
  ],

  // ---- Navigatie en zijbalk ----
  ['Alle recepten', 'All recipes', 'Alle Rezepte', 'Todas las recetas'],
  ['Recept toevoegen', 'Add recipe', 'Rezept hinzufügen', 'Añadir receta'],
  ['Recepten mappen', 'Recipe folders', 'Rezeptordner', 'Carpetas de recetas'],
  ['Receptenmappen', 'Recipe folders', 'Rezeptordner', 'Carpetas de recetas'],
  ['Keukenteams', 'Kitchen teams', 'Küchenteams', 'Equipos de cocina'],
  ['Recepten map toevoegen', 'Add recipe folder', 'Rezeptordner hinzufügen', 'Añadir carpeta de recetas'],
  ['Keukenteam toevoegen', 'Add kitchen team', 'Küchenteam hinzufügen', 'Añadir equipo de cocina'],
  [
    'Geen recepten mappen gekozen',
    'No recipe folders selected',
    'Keine Rezeptordner ausgewählt',
    'No hay carpetas seleccionadas'
  ],
  [
    'De basis van een goed recept begint bij een heldere bron en een goede organisatie.',
    'A good recipe starts with a clear source and good organisation.',
    'Ein gutes Rezept beginnt mit einer klaren Quelle und guter Organisation.',
    'Una buena receta empieza con una fuente clara y una buena organización.'
  ],
  [
    'Savour · professioneel werken met recepten',
    'Savour · working professionally with recipes',
    'Savour · professionell mit Rezepten arbeiten',
    'Savour · trabajar con recetas de forma profesional'
  ],
  [
    'Zoek recepten, ingrediënten, componenten, technieken...',
    'Search recipes, ingredients, components, techniques...',
    'Rezepte, Zutaten, Komponenten, Techniken suchen...',
    'Buscar recetas, ingredientes, componentes, técnicas...'
  ],
  [
    'Zoek in al je recepten...',
    'Search all your recipes...',
    'In allen Rezepten suchen...',
    'Buscar en todas tus recetas...'
  ],
  ['Zoek recepten...', 'Search recipes...', 'Rezepte suchen...', 'Buscar recetas...'],
  ['Mobiele navigatie', 'Mobile navigation', 'Mobile Navigation', 'Navegación móvil'],
  ['SAVOUR — Alle recepten', 'SAVOUR — All recipes', 'SAVOUR — Alle Rezepte', 'SAVOUR — Todas las recetas'],
  ['Snel naar', 'Go to', 'Schnell zu', 'Ir a'],
  ['Ga naar', 'Go to', 'Gehe zu', 'Ir a'],

  // ---- Startscherm ----
  ['Van inspiratie naar', 'From inspiration to', 'Von der Inspiration zur', 'De la inspiración a la'],
  ['perfectie.', 'perfection.', 'Perfektion.', 'perfección.'],
  [
    'Beheer je recepten, organiseer je mappen en werk samen via keukenteams. Alles voor een efficiënte en inspirerende keuken.',
    'Manage your recipes, organise your folders and collaborate through kitchen teams. Everything for an efficient and inspiring kitchen.',
    'Verwalte deine Rezepte, organisiere deine Ordner und arbeite über Küchenteams zusammen. Alles für eine effiziente und inspirierende Küche.',
    'Gestiona tus recetas, organiza tus carpetas y colabora mediante equipos de cocina. Todo para una cocina eficiente e inspiradora.'
  ],
  ['＋ Nieuw recept', '＋ New recipe', '＋ Neues Rezept', '＋ Nueva receta'],
  ['⇧ Importeren', '⇧ Import', '⇧ Importieren', '⇧ Importar'],
  ['Bekijk je recepten →', 'View your recipes →', 'Deine Rezepte ansehen →', 'Ver tus recetas →'],
  ['Recepten in je bibliotheek', 'Recipes in your library', 'Rezepte in deiner Bibliothek', 'Recetas en tu biblioteca'],
  ['Receptenbibliotheek', 'Recipe library', 'Rezeptbibliothek', 'Biblioteca de recetas'],
  ['Bekijk alle →', 'View all →', 'Alle ansehen →', 'Ver todas →'],
  ['Mijn favorieten', 'My favourites', 'Meine Favoriten', 'Mis favoritos'],
  ['Mijn mappen', 'My folders', 'Meine Ordner', 'Mis carpetas'],
  ['Beheer mappen →', 'Manage folders →', 'Ordner verwalten →', 'Gestionar carpetas →'],
  ['Nog geen favorieten.', 'No favourites yet.', 'Noch keine Favoriten.', 'Aún no hay favoritos.'],
  ['Nog geen mappen.', 'No folders yet.', 'Noch keine Ordner.', 'Aún no hay carpetas.'],
  ['Nog geen keukenteams.', 'No kitchen teams yet.', 'Noch keine Küchenteams.', 'Aún no hay equipos de cocina.'],
  [
    'Bekijk en beheer je recepten',
    'View and manage your recipes',
    'Rezepte ansehen und verwalten',
    'Ver y gestionar tus recetas'
  ],
  [
    'Organiseer je eigen recepten',
    'Organise your own recipes',
    'Eigene Rezepte organisieren',
    'Organiza tus propias recetas'
  ],
  [
    'Samenwerken met je keukenteam',
    'Work together with your kitchen team',
    'Mit deinem Küchenteam zusammenarbeiten',
    'Colabora con tu equipo de cocina'
  ],
  [
    'Je bent ingelogd, maar je recepten konden niet worden geladen.',
    'You are logged in, but your recipes could not be loaded.',
    'Du bist angemeldet, aber deine Rezepte konnten nicht geladen werden.',
    'Has iniciado sesión, pero no se pudieron cargar tus recetas.'
  ],
  [
    'Controleer de verbinding met je receptenbibliotheek en probeer het opnieuw.',
    'Check the connection to your recipe library and try again.',
    'Prüfe die Verbindung zu deiner Rezeptbibliothek und versuche es erneut.',
    'Comprueba la conexión con tu biblioteca de recetas e inténtalo de nuevo.'
  ],
  ['Bibliotheek geladen', 'Library loaded', 'Bibliothek geladen', 'Biblioteca cargada'],

  // ---- Receptenlijst en favorieten ----
  ['Categorieën bijwerken', 'Update categories', 'Kategorien bearbeiten', 'Editar categorías'],
  ['Verwijder recepten', 'Delete recipes', 'Rezepte löschen', 'Eliminar recetas'],
  ['Geen recepten gevonden.', 'No recipes found.', 'Keine Rezepte gefunden.', 'No se encontraron recetas.'],
  [
    'Je hebt nog geen favorieten. Klik op ☆ bij een recept om het toe te voegen.',
    'You have no favourites yet. Click ☆ on a recipe to add it.',
    'Du hast noch keine Favoriten. Klicke bei einem Rezept auf ☆, um es hinzuzufügen.',
    'Aún no tienes favoritos. Haz clic en ☆ en una receta para añadirla.'
  ],
  ['Toevoegen aan favorieten', 'Add to favourites', 'Zu Favoriten hinzufügen', 'Añadir a favoritos'],
  ['Voeg toe aan favorieten', 'Add to favourites', 'Zu Favoriten hinzufügen', 'Añadir a favoritos'],
  ['Verwijder uit favorieten', 'Remove from favourites', 'Aus Favoriten entfernen', 'Quitar de favoritos'],
  ['Verwijderen uit favorieten', 'Remove from favourites', 'Aus Favoriten entfernen', 'Quitar de favoritos'],
  ['Toegevoegd aan favorieten', 'Added to favourites', 'Zu Favoriten hinzugefügt', 'Añadido a favoritos'],
  ['Verwijderd uit favorieten', 'Removed from favourites', 'Aus Favoriten entfernt', 'Quitado de favoritos'],
  [
    'Favoriet kon niet worden opgeslagen:',
    'Favourite could not be saved:',
    'Favorit konnte nicht gespeichert werden:',
    'No se pudo guardar el favorito:'
  ],
  [
    'Selecteer recepten die je definitief uit je persoonlijke bibliotheek wilt verwijderen.',
    'Select the recipes you want to permanently delete from your personal library.',
    'Wähle die Rezepte aus, die du endgültig aus deiner Bibliothek löschen möchtest.',
    'Selecciona las recetas que quieres eliminar definitivamente de tu biblioteca personal.'
  ],
  [
    'Deze recepten worden definitief uit je persoonlijke bibliotheek verwijderd.',
    'These recipes will be permanently deleted from your personal library.',
    'Diese Rezepte werden endgültig aus deiner Bibliothek gelöscht.',
    'Estas recetas se eliminarán definitivamente de tu biblioteca personal.'
  ],
  [
    'Recepten konden niet worden verwijderd:',
    'Recipes could not be deleted:',
    'Rezepte konnten nicht gelöscht werden:',
    'No se pudieron eliminar las recetas:'
  ],

  // ---- Receptpagina ----
  ['Toevoegen aan map', 'Add to folder', 'Zu Ordner hinzufügen', 'Añadir a carpeta'],
  ['Openbare link delen', 'Share public link', 'Öffentlichen Link teilen', 'Compartir enlace público'],
  ['Verwijderen uit bibliotheek', 'Delete from library', 'Aus Bibliothek löschen', 'Eliminar de la biblioteca'],
  ['Uit map halen', 'Remove from folder', 'Aus Ordner entfernen', 'Quitar de la carpeta'],
  ['Uit keukenteam halen', 'Remove from kitchen team', 'Aus geteiltem Ordner entfernen', 'Quitar del equipo de cocina'],
  ['Uit map verwijderen', 'Remove from folder', 'Aus Ordner entfernen', 'Quitar de la carpeta'],
  [
    'Uit keukenteam verwijderen',
    'Remove from kitchen team',
    'Aus geteiltem Ordner entfernen',
    'Quitar del equipo de cocina'
  ],
  ['Opbrengst omrekenen', 'Scale yield', 'Menge umrechnen', 'Recalcular rendimiento'],
  ['Nieuwe opbrengst', 'New yield', 'Neue Menge', 'Nuevo rendimiento'],
  [
    'Gedeeld recept van een teamlid. Alleen de maker kan het bewerken.',
    'Recipe shared by a team member. Only its creator can edit it.',
    'Von einem Teammitglied geteiltes Rezept. Nur der Ersteller kann es bearbeiten.',
    'Receta compartida por un miembro del equipo. Solo su autor puede editarla.'
  ],
  [
    'Geen ingrediënten vastgelegd.',
    'No ingredients recorded.',
    'Keine Zutaten erfasst.',
    'No hay ingredientes registrados.'
  ],
  [
    'Geen bereiding in de bron.',
    'No method in the source.',
    'Keine Zubereitung in der Quelle.',
    'No hay preparación en la fuente.'
  ],
  ['(niet omgerekend)', '(not converted)', '(nicht umgerechnet)', '(no recalculado)'],
  [
    '(niet automatisch omgerekend)',
    '(not converted automatically)',
    '(nicht automatisch umgerechnet)',
    '(no recalculado automáticamente)'
  ],
  ['Minder', 'Less', 'Weniger', 'Menos'],
  ['Recept omrekenen', 'Scale recipe', 'Rezept umrechnen', 'Recalcular receta'],
  [
    'Recept omrekenen is beschikbaar zodra een opbrengst is ingevuld.',
    'Scaling is available once a yield has been entered.',
    'Umrechnen ist möglich, sobald eine Menge eingetragen ist.',
    'El recálculo está disponible cuando se indica un rendimiento.'
  ],
  [
    'Vul een nieuwe opbrengst in en klik op Omrekenen.',
    'Enter a new yield and click Convert.',
    'Gib eine neue Menge ein und klicke auf Umrechnen.',
    'Indica un nuevo rendimiento y haz clic en Recalcular.'
  ],
  [
    'De oorspronkelijke receptuur blijft ongewijzigd. De hoeveelheden hieronder zijn alleen voor deze berekening.',
    'The original recipe stays unchanged. The quantities below are for this calculation only.',
    'Das Originalrezept bleibt unverändert. Die Mengen unten gelten nur für diese Berechnung.',
    'La receta original no cambia. Las cantidades de abajo son solo para este cálculo.'
  ],
  [
    'Vul een geldige nieuwe opbrengst in, bijvoorbeeld 15 platen of 30 liter.',
    'Enter a valid new yield, for example 15 trays or 30 litres.',
    'Gib eine gültige neue Menge ein, zum Beispiel 15 Bleche oder 30 Liter.',
    'Indica un rendimiento válido, por ejemplo 15 bandejas o 30 litros.'
  ],
  [
    'Geen ingrediënten beschikbaar.',
    'No ingredients available.',
    'Keine Zutaten verfügbar.',
    'No hay ingredientes disponibles.'
  ],
  ['Print omgerekend recept', 'Print scaled recipe', 'Umgerechnetes Rezept drucken', 'Imprimir receta recalculada'],
  [
    'Reken eerst het recept om.',
    'Scale the recipe first.',
    'Rechne das Rezept zuerst um.',
    'Primero recalcula la receta.'
  ],
  [
    'Pop-up blokkering voorkomt printen.',
    'A pop-up blocker is preventing printing.',
    'Ein Pop-up-Blocker verhindert das Drucken.',
    'Un bloqueador de ventanas emergentes impide imprimir.'
  ],
  ['Geen recepten om te printen', 'No recipes to print', 'Keine Rezepte zum Drucken', 'No hay recetas para imprimir'],
  ['Recept delen', 'Share recipe', 'Rezept teilen', 'Compartir receta'],
  [
    'Deel dit recept rechtstreeks via WhatsApp, Telegram of e-mail.',
    'Share this recipe directly via WhatsApp, Telegram or email.',
    'Teile dieses Rezept direkt per WhatsApp, Telegram oder E-Mail.',
    'Comparte esta receta directamente por WhatsApp, Telegram o correo.'
  ],
  ['Link kopiëren', 'Copy link', 'Link kopieren', 'Copiar enlace'],
  ['Deellink gekopieerd', 'Share link copied', 'Link kopiert', 'Enlace copiado'],
  [
    'Openbare link kon niet worden aangemaakt',
    'Public link could not be created',
    'Öffentlicher Link konnte nicht erstellt werden',
    'No se pudo crear el enlace público'
  ],
  [
    'Bekijk dit recept in Savour:',
    'View this recipe in Savour:',
    'Sieh dir dieses Rezept in Savour an:',
    'Mira esta receta en Savour:'
  ],
  [
    'Recept uit bibliotheek verwijderd',
    'Recipe deleted from library',
    'Rezept aus Bibliothek gelöscht',
    'Receta eliminada de la biblioteca'
  ],
  [
    'Recept kon niet worden verwijderd:',
    'Recipe could not be deleted:',
    'Rezept konnte nicht gelöscht werden:',
    'No se pudo eliminar la receta:'
  ],

  // ---- Editor ----
  ['Nieuw recept', 'New recipe', 'Neues Rezept', 'Nueva receta'],
  ['Recept bewerken', 'Edit recipe', 'Rezept bearbeiten', 'Editar receta'],
  ['Import controleren', 'Review import', 'Import prüfen', 'Revisar importación'],
  ['Foto van recept — optioneel', 'Recipe photo — optional', 'Rezeptfoto — optional', 'Foto de la receta — opcional'],
  ['＋ Ingrediënt toevoegen', '＋ Add ingredient', '＋ Zutat hinzufügen', '＋ Añadir ingrediente'],
  ['＋ Bereidingsstap toevoegen', '＋ Add step', '＋ Schritt hinzufügen', '＋ Añadir paso'],
  ['Ingrediënt verwijderen', 'Remove ingredient', 'Zutat entfernen', 'Quitar ingrediente'],
  ['Bereidingsstap verwijderen', 'Remove step', 'Schritt entfernen', 'Quitar paso'],
  [
    'Alleen invullen als bron dit ondersteunt',
    'Only fill in if the source supports it',
    'Nur ausfüllen, wenn die Quelle es hergibt',
    'Rellenar solo si la fuente lo indica'
  ],
  ['Bijv. 5 liter', 'E.g. 5 litres', 'Z. B. 5 Liter', 'P. ej. 5 litros'],
  ['Recept opgeslagen', 'Recipe saved', 'Rezept gespeichert', 'Receta guardada'],
  [
    'Recept kon niet worden opgeslagen:',
    'Recipe could not be saved:',
    'Rezept konnte nicht gespeichert werden:',
    'No se pudo guardar la receta:'
  ],
  [
    'Vul eerst een receptnaam in',
    'Enter a recipe name first',
    'Gib zuerst einen Rezeptnamen ein',
    'Indica primero el nombre de la receta'
  ],
  [
    'Log eerst in om een recept op te slaan',
    'Log in first to save a recipe',
    'Melde dich zuerst an, um ein Rezept zu speichern',
    'Inicia sesión para guardar una receta'
  ],
  [
    'Log eerst in om recepten op te slaan',
    'Log in first to save recipes',
    'Melde dich zuerst an, um Rezepte zu speichern',
    'Inicia sesión para guardar recetas'
  ],
  ['Opslaan mislukt', 'Saving failed', 'Speichern fehlgeschlagen', 'Error al guardar'],

  // ---- Importeren ----
  [
    'Importeer of voer zelf een recept in.',
    'Import or enter a recipe yourself.',
    'Importiere ein Rezept oder gib es selbst ein.',
    'Importa o introduce una receta tú mismo.'
  ],
  [
    'Kies hieronder de bron die je wilt gebruiken.',
    'Choose the source you want to use below.',
    'Wähle unten die Quelle, die du verwenden möchtest.',
    'Elige abajo la fuente que quieres usar.'
  ],
  ['Recept importeren', 'Import recipe', 'Rezept importieren', 'Importar receta'],
  [
    'Importeer een recept vanuit Word, PDF, foto, tekst of een ander bestand.',
    'Import a recipe from Word, PDF, a photo, text or another file.',
    'Importiere ein Rezept aus Word, PDF, Foto, Text oder einer anderen Datei.',
    'Importa una receta desde Word, PDF, una foto, texto u otro archivo.'
  ],
  ['Zelf invoeren', 'Enter manually', 'Selbst eingeben', 'Introducir manualmente'],
  [
    'Begin met een leeg recept en vul titel, ingrediënten, bereiding en opbrengst in.',
    'Start with a blank recipe and fill in the title, ingredients, method and yield.',
    'Beginne mit einem leeren Rezept und trage Titel, Zutaten, Zubereitung und Menge ein.',
    'Empieza con una receta vacía y rellena título, ingredientes, preparación y rendimiento.'
  ],
  [
    'Maak een nieuw recept of component.',
    'Create a new recipe or component.',
    'Erstelle ein neues Rezept oder eine Komponente.',
    'Crea una nueva receta o componente.'
  ],
  ['Word-bestand (.doc, .docx)', 'Word file (.doc, .docx)', 'Word-Datei (.doc, .docx)', 'Archivo Word (.doc, .docx)'],
  [
    'Upload een Word-document met één of meerdere recepten.',
    'Upload a Word document with one or more recipes.',
    'Lade ein Word-Dokument mit einem oder mehreren Rezepten hoch.',
    'Sube un documento Word con una o varias recetas.'
  ],
  ['PDF-bestand (.pdf)', 'PDF file (.pdf)', 'PDF-Datei (.pdf)', 'Archivo PDF (.pdf)'],
  [
    'Upload een digitaal PDF-bestand of een gescande receptpagina.',
    'Upload a digital PDF or a scanned recipe page.',
    'Lade eine digitale PDF oder eine gescannte Rezeptseite hoch.',
    'Sube un PDF digital o una página de receta escaneada.'
  ],
  ['Foto uit je fotoalbum', 'Photo from your library', 'Foto aus deiner Galerie', 'Foto de tu galería'],
  [
    'AI-import: foto’s van handgeschreven recepten worden automatisch uitgelezen en daarna controleerbaar geopend.',
    'AI import: photos of handwritten recipes are read automatically and then opened for review.',
    'KI-Import: Fotos handgeschriebener Rezepte werden automatisch ausgelesen und dann zur Prüfung geöffnet.',
    'Importación con IA: las fotos de recetas manuscritas se leen automáticamente y se abren para revisarlas.'
  ],
  ['Tekst invoeren', 'Enter text', 'Text eingeben', 'Introducir texto'],
  [
    'Typ of plak een lap tekst rechtstreeks in het importveld.',
    'Type or paste text directly into the import field.',
    'Tippe oder füge Text direkt in das Importfeld ein.',
    'Escribe o pega texto directamente en el campo de importación.'
  ],
  ['Andere bestanden', 'Other files', 'Andere Dateien', 'Otros archivos'],
  [
    'Ondersteunt onder andere .txt, .rtf, .odt, .pages en .csv.',
    'Supports .txt, .rtf, .odt, .pages and .csv, among others.',
    'Unterstützt u. a. .txt, .rtf, .odt, .pages und .csv.',
    'Admite, entre otros, .txt, .rtf, .odt, .pages y .csv.'
  ],
  ['Andere bron kiezen', 'Choose another source', 'Andere Quelle wählen', 'Elegir otra fuente'],
  ['Bron: Word-bestand', 'Source: Word file', 'Quelle: Word-Datei', 'Fuente: archivo Word'],
  ['Bron: PDF-bestand', 'Source: PDF file', 'Quelle: PDF-Datei', 'Fuente: archivo PDF'],
  [
    'Bron: foto uit je fotoalbum',
    'Source: photo from your library',
    'Quelle: Foto aus deiner Galerie',
    'Fuente: foto de tu galería'
  ],
  ['Bron: tekst invoeren', 'Source: enter text', 'Quelle: Text eingeben', 'Fuente: introducir texto'],
  ['Bron: ander bestand', 'Source: other file', 'Quelle: andere Datei', 'Fuente: otro archivo'],
  ['＋ Bestanden kiezen', '＋ Choose files', '＋ Dateien wählen', '＋ Elegir archivos'],
  ['Bestanden selecteren', 'Select files', 'Dateien auswählen', 'Seleccionar archivos'],
  [
    'Selecteer één of meerdere losse bestanden',
    'Select one or more files',
    'Wähle eine oder mehrere Dateien aus',
    'Selecciona uno o varios archivos'
  ],
  ['▱ Hele map kiezen', '▱ Choose a whole folder', '▱ Ganzen Ordner wählen', '▱ Elegir una carpeta entera'],
  [
    'Word, PDF, JPG/PNG en ondersteunde tekstbestanden.',
    'Word, PDF, JPG/PNG and supported text files.',
    'Word, PDF, JPG/PNG und unterstützte Textdateien.',
    'Word, PDF, JPG/PNG y archivos de texto compatibles.'
  ],
  ['Recepttekst', 'Recipe text', 'Rezepttext', 'Texto de la receta'],
  [
    'Plak hier je recept, bijvoorbeeld ingrediënten en bereidingswijze...',
    'Paste your recipe here, for example ingredients and method...',
    'Füge hier dein Rezept ein, zum Beispiel Zutaten und Zubereitung...',
    'Pega aquí tu receta, por ejemplo ingredientes y preparación...'
  ],
  ['Verwerken', 'Process', 'Verarbeiten', 'Procesar'],
  ['Meerdere recepten importeren', 'Import multiple recipes', 'Mehrere Rezepte importieren', 'Importar varias recetas'],
  [
    'Savour herkent in één bron meerdere losse recepten, maakt per recept een controleerbaar concept en laat je ze daarna in één keer opslaan.',
    'Savour recognises multiple recipes in one source, creates a draft for each one to review, and lets you save them all at once.',
    'Savour erkennt mehrere Rezepte in einer Quelle, erstellt für jedes einen Entwurf zur Prüfung und speichert sie anschließend auf einmal.',
    'Savour reconoce varias recetas en una fuente, crea un borrador revisable de cada una y te permite guardarlas todas a la vez.'
  ],
  ['Alle recepten opslaan', 'Save all recipes', 'Alle Rezepte speichern', 'Guardar todas las recetas'],
  ['← Terug naar importeren', '← Back to import', '← Zurück zum Import', '← Volver a importar'],
  [
    'Geen afzonderlijke recepten herkend.',
    'No separate recipes recognised.',
    'Keine einzelnen Rezepte erkannt.',
    'No se reconocieron recetas separadas.'
  ],
  [
    'Geen recepten meer in deze batch.',
    'No recipes left in this batch.',
    'Keine Rezepte mehr in diesem Stapel.',
    'No quedan recetas en este lote.'
  ],
  ['Geen recepten om op te slaan', 'No recipes to save', 'Keine Rezepte zum Speichern', 'No hay recetas para guardar'],
  [
    'De batch kon niet worden afgerond',
    'The batch could not be completed',
    'Der Stapel konnte nicht abgeschlossen werden',
    'No se pudo completar el lote'
  ],
  [
    'Kies eerst één of meerdere bestanden.',
    'Choose one or more files first.',
    'Wähle zuerst eine oder mehrere Dateien.',
    'Elige primero uno o varios archivos.'
  ],
  [
    'Kies eerst één of meerdere bronbestanden.',
    'Choose one or more source files first.',
    'Wähle zuerst eine oder mehrere Quelldateien.',
    'Elige primero uno o varios archivos de origen.'
  ],
  [
    'Geen ondersteunde bestanden gevonden.',
    'No supported files found.',
    'Keine unterstützten Dateien gefunden.',
    'No se encontraron archivos compatibles.'
  ],
  ['Voer eerst tekst in.', 'Enter some text first.', 'Gib zuerst Text ein.', 'Introduce primero un texto.'],
  [
    'Controleer de foutmeldingen.',
    'Check the error messages.',
    'Prüfe die Fehlermeldungen.',
    'Revisa los mensajes de error.'
  ],
  [
    'Controleer de bron handmatig.',
    'Check the source manually.',
    'Prüfe die Quelle manuell.',
    'Revisa la fuente manualmente.'
  ],
  [
    'Bron bevat geen uitleesbare tekst.',
    'The source contains no readable text.',
    'Die Quelle enthält keinen lesbaren Text.',
    'La fuente no contiene texto legible.'
  ],
  [
    'Oud .doc-formaat wordt nog niet rechtstreeks uitgelezen. Sla het document op als .docx en probeer opnieuw.',
    'The old .doc format cannot be read directly yet. Save the document as .docx and try again.',
    'Das alte .doc-Format kann noch nicht direkt gelesen werden. Speichere das Dokument als .docx und versuche es erneut.',
    'El formato .doc antiguo aún no se puede leer directamente. Guarda el documento como .docx e inténtalo de nuevo.'
  ],
  [
    'PDF kon niet als tekst worden uitgelezen.',
    'The PDF could not be read as text.',
    'Die PDF konnte nicht als Text gelesen werden.',
    'No se pudo leer el PDF como texto.'
  ],
  [
    'Word-importmodule kon niet worden geladen.',
    'The Word import module could not be loaded.',
    'Das Word-Importmodul konnte nicht geladen werden.',
    'No se pudo cargar el módulo de importación de Word.'
  ],
  [
    'Geen recept uit de foto herkend.',
    'No recipe recognised in the photo.',
    'Kein Rezept im Foto erkannt.',
    'No se reconoció ninguna receta en la foto.'
  ],
  [
    'Deze foto kan niet worden gelezen. Gebruik JPG, PNG of WEBP.',
    'This photo cannot be read. Use JPG, PNG or WEBP.',
    'Dieses Foto kann nicht gelesen werden. Verwende JPG, PNG oder WEBP.',
    'No se puede leer esta foto. Usa JPG, PNG o WEBP.'
  ],
  ['Het bestand is te groot.', 'The file is too large.', 'Die Datei ist zu groß.', 'El archivo es demasiado grande.'],
  ['AI-import mislukt.', 'AI import failed.', 'KI-Import fehlgeschlagen.', 'Error en la importación con IA.'],
  ['Import mislukt.', 'Import failed.', 'Import fehlgeschlagen.', 'Error en la importación.'],
  ['Importeren is mislukt.', 'Importing failed.', 'Importieren fehlgeschlagen.', 'No se pudo importar.'],
  [
    'Log in om recepten met AI te importeren.',
    'Log in to import recipes with AI.',
    'Melde dich an, um Rezepte mit KI zu importieren.',
    'Inicia sesión para importar recetas con IA.'
  ],

  // ---- Mappen ----
  ['Receptenmap', 'Recipe folder', 'Rezeptordner', 'Carpeta de recetas'],
  ['Nieuwe receptenmap', 'New recipe folder', 'Neuer Rezeptordner', 'Nueva carpeta de recetas'],
  ['＋ Nieuwe receptenmap', '＋ New recipe folder', '＋ Neuer Rezeptordner', '＋ Nueva carpeta de recetas'],
  ['Nieuwe map', 'New folder', 'Neuer Ordner', 'Nueva carpeta'],
  ['＋ Nieuwe map', '＋ New folder', '＋ Neuer Ordner', '＋ Nueva carpeta'],
  ['Map maken', 'Create folder', 'Ordner erstellen', 'Crear carpeta'],
  ['Naam van de map', 'Folder name', 'Name des Ordners', 'Nombre de la carpeta'],
  [
    'Bijv. Sauzen, Garde of A t/m Z',
    'E.g. Sauces, Garde manger or A–Z',
    'Z. B. Saucen, Garde-Manger oder A–Z',
    'P. ej. Salsas, Garde manger o A–Z'
  ],
  ['Receptenmap openen', 'Open recipe folder', 'Rezeptordner öffnen', 'Abrir carpeta de recetas'],
  [
    'Kies de receptenmap die je wilt openen.',
    'Choose the recipe folder you want to open.',
    'Wähle den Rezeptordner, den du öffnen möchtest.',
    'Elige la carpeta de recetas que quieres abrir.'
  ],
  ['Recept aan map toevoegen', 'Add recipe to folder', 'Rezept zu Ordner hinzufügen', 'Añadir receta a la carpeta'],
  ['Print map', 'Print folder', 'Ordner drucken', 'Imprimir carpeta'],
  ['Map verwijderen', 'Delete folder', 'Ordner löschen', 'Eliminar carpeta'],
  [
    'Deze map bevat geen recepten voor deze selectie.',
    'This folder contains no recipes for this selection.',
    'Dieser Ordner enthält keine Rezepte für diese Auswahl.',
    'Esta carpeta no contiene recetas para esta selección.'
  ],
  [
    'Deze map bevat nog geen recepten',
    'This folder does not contain any recipes yet',
    'Dieser Ordner enthält noch keine Rezepte',
    'Esta carpeta aún no contiene recetas'
  ],
  [
    'Maak eerst een eigen map aan.',
    'Create a folder of your own first.',
    'Erstelle zuerst einen eigenen Ordner.',
    'Crea primero una carpeta propia.'
  ],
  [
    'Organiseer je eigen recepten in mappen zoals jij werkt. De alfabetische A–Z-weergave vind je rechtstreeks in Alle recepten.',
    'Organise your own recipes in folders the way you work. The alphabetical A–Z view is in All recipes.',
    'Organisiere deine Rezepte in Ordnern, so wie du arbeitest. Die alphabetische A–Z-Ansicht findest du unter Alle Rezepte.',
    'Organiza tus recetas en carpetas a tu manera. La vista alfabética A–Z está en Todas las recetas.'
  ],
  [
    'Beheer hier je persoonlijke recepten mappen. Kies welke mappen in het menu verschijnen en sleep ze naar de volgorde die voor jou logisch is.',
    'Manage your personal recipe folders here. Choose which folders appear in the menu and drag them into the order that suits you.',
    'Verwalte hier deine Rezeptordner. Wähle, welche Ordner im Menü erscheinen, und ziehe sie in die für dich passende Reihenfolge.',
    'Gestiona aquí tus carpetas de recetas. Elige qué carpetas aparecen en el menú y arrástralas al orden que te convenga.'
  ],
  [
    'Sleep ⋮⋮ om de volgorde te wijzigen.',
    'Drag ⋮⋮ to change the order.',
    'Ziehe ⋮⋮, um die Reihenfolge zu ändern.',
    'Arrastra ⋮⋮ para cambiar el orden.'
  ],
  ['Sleep om te verplaatsen', 'Drag to move', 'Zum Verschieben ziehen', 'Arrastra para mover'],
  ['Wijzigingen opslaan', 'Save changes', 'Änderungen speichern', 'Guardar cambios'],
  ['Recepten mappen bijwerken', 'Update recipe folders', 'Rezeptordner bearbeiten', 'Actualizar carpetas de recetas'],
  [
    'Recepten mappen bijgewerkt',
    'Recipe folders updated',
    'Rezeptordner aktualisiert',
    'Carpetas de recetas actualizadas'
  ],
  [
    'Nog geen recepten mappen. Maak je eerste map aan.',
    'No recipe folders yet. Create your first folder.',
    'Noch keine Rezeptordner. Erstelle deinen ersten Ordner.',
    'Aún no hay carpetas. Crea tu primera carpeta.'
  ],
  [
    '← Terug naar recepten mappen',
    '← Back to recipe folders',
    '← Zurück zu den Rezeptordnern',
    '← Volver a las carpetas de recetas'
  ],
  ['Receptenmap aangemaakt', 'Recipe folder created', 'Rezeptordner erstellt', 'Carpeta creada'],
  ['Receptenmap hernoemd', 'Recipe folder renamed', 'Rezeptordner umbenannt', 'Carpeta renombrada'],
  ['Receptenmap verwijderd', 'Recipe folder deleted', 'Rezeptordner gelöscht', 'Carpeta eliminada'],
  [
    'Receptenmap kon niet worden hernoemd:',
    'Recipe folder could not be renamed:',
    'Rezeptordner konnte nicht umbenannt werden:',
    'No se pudo renombrar la carpeta:'
  ],
  [
    'Receptenmap kon niet worden verwijderd:',
    'Recipe folder could not be deleted:',
    'Rezeptordner konnte nicht gelöscht werden:',
    'No se pudo eliminar la carpeta:'
  ],
  [
    'Deze receptenmap bestaat al',
    'This recipe folder already exists',
    'Dieser Rezeptordner existiert bereits',
    'Esta carpeta ya existe'
  ],
  [
    'Deze receptenmap bestaat niet meer',
    'This recipe folder no longer exists',
    'Dieser Rezeptordner existiert nicht mehr',
    'Esta carpeta ya no existe'
  ],
  ['Deze map bestaat al', 'This folder already exists', 'Dieser Ordner existiert bereits', 'Esta carpeta ya existe'],
  ['Map aangemaakt', 'Folder created', 'Ordner erstellt', 'Carpeta creada'],
  [
    'Map kon niet worden aangemaakt',
    'Folder could not be created',
    'Ordner konnte nicht erstellt werden',
    'No se pudo crear la carpeta'
  ],
  [
    'Map kon niet worden aangemaakt:',
    'Folder could not be created:',
    'Ordner konnte nicht erstellt werden:',
    'No se pudo crear la carpeta:'
  ],
  ['Mapindeling opgeslagen', 'Folder layout saved', 'Ordnerzuordnung gespeichert', 'Organización guardada'],
  [
    'Mapindeling kon niet worden opgeslagen',
    'Folder layout could not be saved',
    'Ordnerzuordnung konnte nicht gespeichert werden',
    'No se pudo guardar la organización'
  ],
  [
    'Mapkoppelingen konden niet worden verwijderd:',
    'Folder links could not be removed:',
    'Ordnerverknüpfungen konnten nicht entfernt werden:',
    'No se pudieron quitar los vínculos de la carpeta:'
  ],
  [
    'Recepten toegevoegd aan map',
    'Recipes added to folder',
    'Rezepte zum Ordner hinzugefügt',
    'Recetas añadidas a la carpeta'
  ],
  [
    'Recept uit map verwijderd',
    'Recipe removed from folder',
    'Rezept aus Ordner entfernt',
    'Receta quitada de la carpeta'
  ],
  [
    'Recept kon niet aan de map worden toegevoegd',
    'Recipe could not be added to the folder',
    'Rezept konnte nicht zum Ordner hinzugefügt werden',
    'No se pudo añadir la receta a la carpeta'
  ],
  [
    'Recept kon niet uit de map worden verwijderd',
    'Recipe could not be removed from the folder',
    'Rezept konnte nicht aus dem Ordner entfernt werden',
    'No se pudo quitar la receta de la carpeta'
  ],
  [
    'Selecteer minimaal één recept',
    'Select at least one recipe',
    'Wähle mindestens ein Rezept aus',
    'Selecciona al menos una receta'
  ],
  [
    'Tip: houd Shift ingedrukt om meerdere recepten in één keer te selecteren.',
    'Tip: hold Shift to select several recipes at once.',
    'Tipp: Halte die Umschalttaste gedrückt, um mehrere Rezepte auf einmal auszuwählen.',
    'Consejo: mantén pulsada Mayús para seleccionar varias recetas a la vez.'
  ],
  [
    'Recept uit deze map halen?',
    'Remove recipe from this folder?',
    'Rezept aus diesem Ordner entfernen?',
    '¿Quitar la receta de esta carpeta?'
  ],
  [
    'Recept uit dit keukenteam halen?',
    'Remove this recipe from the kitchen team?',
    'Rezept aus diesem Küchenteam entfernen?',
    '¿Quitar esta receta del equipo de cocina?'
  ],
  [
    'Het blijft beschikbaar in Alle recepten.',
    'It remains available in All recipes.',
    'Es bleibt unter Alle Rezepte verfügbar.',
    'Seguirá disponible en Todas las recetas.'
  ],
  [
    'Het blijft in het keukenteam en in Alle recepten.',
    'It remains in the kitchen team and in All recipes.',
    'Es bleibt im Küchenteam und unter Alle Rezepte.',
    'Seguirá en el equipo de cocina y en Todas las recetas.'
  ],
  [
    'De recepten blijven in Alle recepten staan.',
    'The recipes remain in All recipes.',
    'Die Rezepte bleiben unter Alle Rezepte.',
    'Las recetas siguen en Todas las recetas.'
  ],
  [
    'Nieuwe naam voor deze receptenmap',
    'New name for this recipe folder',
    'Neuer Name für diesen Rezeptordner',
    'Nuevo nombre para esta carpeta'
  ],

  // ---- Categorieën ----
  [
    'Beheer hier de categorieën die je voor je recepten gebruikt. Deze lijst is persoonlijk en wordt ook gebruikt bij het handmatig invoeren en AI-importeren van recepten.',
    'Manage the categories you use for your recipes here. This list is personal and is also used when entering recipes manually or importing them with AI.',
    'Verwalte hier die Kategorien für deine Rezepte. Diese Liste ist persönlich und wird auch bei der manuellen Eingabe und beim KI-Import verwendet.',
    'Gestiona aquí las categorías de tus recetas. Esta lista es personal y también se usa al introducir recetas manualmente o importarlas con IA.'
  ],
  [
    'Beheer hier je eigen categorieën. Ze verschijnen bovenaan bij Alle recepten.',
    'Manage your own categories here. They appear at the top of All recipes.',
    'Verwalte hier deine Kategorien. Sie erscheinen oben unter Alle Rezepte.',
    'Gestiona aquí tus categorías. Aparecen arriba en Todas las recetas.'
  ],
  ['＋ Categorie toevoegen', '＋ Add category', '＋ Kategorie hinzufügen', '＋ Añadir categoría'],
  [
    'Nog geen categorieën. Voeg je eerste categorie toe.',
    'No categories yet. Add your first category.',
    'Noch keine Kategorien. Füge deine erste Kategorie hinzu.',
    'Aún no hay categorías. Añade la primera.'
  ],
  [
    'Naam van de nieuwe categorie',
    'Name of the new category',
    'Name der neuen Kategorie',
    'Nombre de la nueva categoría'
  ],
  [
    'Nieuwe naam voor deze categorie',
    'New name for this category',
    'Neuer Name für diese Kategorie',
    'Nuevo nombre para esta categoría'
  ],
  [
    'Deze categorie bestaat al',
    'This category already exists',
    'Diese Kategorie existiert bereits',
    'Esta categoría ya existe'
  ],
  ['Categorie toegevoegd', 'Category added', 'Kategorie hinzugefügt', 'Categoría añadida'],
  ['Categorie hernoemd', 'Category renamed', 'Kategorie umbenannt', 'Categoría renombrada'],
  ['Categorie verwijderd', 'Category deleted', 'Kategorie gelöscht', 'Categoría eliminada'],
  ['Categorie niet gevonden', 'Category not found', 'Kategorie nicht gefunden', 'Categoría no encontrada'],
  [
    'Categorie kon niet worden toegevoegd',
    'Category could not be added',
    'Kategorie konnte nicht hinzugefügt werden',
    'No se pudo añadir la categoría'
  ],
  [
    'Categorie kon niet worden hernoemd',
    'Category could not be renamed',
    'Kategorie konnte nicht umbenannt werden',
    'No se pudo renombrar la categoría'
  ],
  [
    'Categorie kon niet worden verwijderd',
    'Category could not be deleted',
    'Kategorie konnte nicht gelöscht werden',
    'No se pudo eliminar la categoría'
  ],

  // ---- Trefwoorden en categorievoorstellen ----
  ['Categorieën voorstellen', 'Suggest categories', 'Kategorien vorschlagen', 'Sugerir categorías'],
  ['Trefwoorden', 'Keywords', 'Stichwörter', 'Palabras clave'],
  ['Geen trefwoorden', 'No keywords', 'Keine Stichwörter', 'Sin palabras clave'],
  [
    'Met trefwoorden stelt Savour zelf een categorie voor op basis van de receptnaam, bijvoorbeeld',
    'With keywords, Savour suggests a category based on the recipe name, for example',
    'Mit Stichwörtern schlägt Savour anhand des Rezeptnamens eine Kategorie vor, zum Beispiel',
    'Con palabras clave, Savour sugiere una categoría según el nombre de la receta, por ejemplo'
  ],
  [
    '→ IJs. Je bevestigt altijd zelf.',
    '→ Ice cream. You always confirm it yourself.',
    '→ Eis. Du bestätigst immer selbst.',
    '→ Helado. Siempre lo confirmas tú.'
  ],
  [
    "Gescheiden door komma's, bijvoorbeeld: ijs, sorbet, parfait. Savour zoekt ze in de receptnaam.",
    'Separated by commas, for example: ice cream, sorbet, parfait. Savour looks for them in the recipe name.',
    'Durch Kommas getrennt, zum Beispiel: Eis, Sorbet, Parfait. Savour sucht sie im Rezeptnamen.',
    'Separadas por comas, por ejemplo: helado, sorbete, parfait. Savour las busca en el nombre de la receta.'
  ],
  ['Trefwoorden opgeslagen', 'Keywords saved', 'Stichwörter gespeichert', 'Palabras clave guardadas'],
  [
    'Trefwoorden konden niet worden opgeslagen',
    'Keywords could not be saved',
    'Stichwörter konnten nicht gespeichert werden',
    'No se pudieron guardar las palabras clave'
  ],
  [
    'Trefwoorden zijn nog niet beschikbaar: voer eerst de Supabase-update uit',
    'Keywords are not available yet: run the Supabase update first',
    'Stichwörter sind noch nicht verfügbar: führe zuerst das Supabase-Update aus',
    'Las palabras clave aún no están disponibles: ejecuta primero la actualización de Supabase'
  ],
  [
    'Op basis van je trefwoorden. Vink aan wat je wilt aanpassen; de rest blijft zoals het is.',
    'Based on your keywords. Tick what you want to change; everything else stays as it is.',
    'Auf Basis deiner Stichwörter. Hake an, was du ändern möchtest; der Rest bleibt, wie er ist.',
    'Según tus palabras clave. Marca lo que quieras cambiar; lo demás se queda como está.'
  ],
  ['Aanpassen', 'Apply', 'Übernehmen', 'Aplicar'],
  ['Standaardlijst', 'Default list', 'Standardliste', 'Lista estándar'],

  // ---- Savour Pro ----
  [
    'Recepten van foto, kladje en scan: gelezen met AI.',
    'Recipes from photos, notes and scans: read by AI.',
    'Rezepte von Foto, Notizzettel und Scan: von KI gelesen.',
    'Recetas de fotos, notas y escaneos: leídas con IA.'
  ],
  ['Voordeligst', 'Best value', 'Am günstigsten', 'Más económico'],
  ['Maandelijks', 'Monthly', 'Monatlich', 'Mensual'],
  ['Jaarlijks', 'Yearly', 'Jährlich', 'Anual'],
  ['per maand', 'per month', 'pro Monat', 'al mes'],
  ['per jaar', 'per year', 'pro Jahr', 'al año'],
  ['Maandelijks opzegbaar.', 'Cancel any month.', 'Monatlich kündbar.', 'Cancela cuando quieras.'],
  [
    'Twee maanden gratis ten opzichte van maandelijks.',
    'Two months free compared to monthly.',
    'Zwei Monate gratis im Vergleich zu monatlich.',
    'Dos meses gratis frente al pago mensual.'
  ],
  ['Kies maandelijks', 'Choose monthly', 'Monatlich wählen', 'Elegir mensual'],
  ['Kies jaarlijks', 'Choose yearly', 'Jährlich wählen', 'Elegir anual'],
  ['Abonnement beheren', 'Manage subscription', 'Abo verwalten', 'Gestionar suscripción'],
  ['Abonnement', 'Subscription', 'Abo', 'Suscripción'],
  ['Je hebt Savour Pro.', 'You have Savour Pro.', 'Du hast Savour Pro.', 'Tienes Savour Pro.'],
  [
    'Betalen met iDEAL, creditcard, Apple Pay, Google Pay of PayPal. Er wordt geen btw gerekend (kleineondernemersregeling). Opzeggen kan altijd; je houdt Pro tot het einde van de betaalde periode.',
    'Pay with iDEAL, credit card, Apple Pay, Google Pay or PayPal. No VAT is charged (Dutch small business scheme). Cancel any time; you keep Pro until the end of the paid period.',
    'Bezahlen mit iDEAL, Kreditkarte, Apple Pay, Google Pay oder PayPal. Es wird keine MwSt. berechnet (niederländische Kleinunternehmerregelung). Jederzeit kündbar; Pro bleibt bis zum Ende des bezahlten Zeitraums aktiv.',
    'Paga con iDEAL, tarjeta, Apple Pay, Google Pay o PayPal. No se cobra IVA (régimen neerlandés de pequeñas empresas). Cancela cuando quieras; mantienes Pro hasta el final del periodo pagado.'
  ],
  ['Wat zit erin?', "What's included?", 'Was ist enthalten?', '¿Qué incluye?'],
  ['Gratis', 'Free', 'Kostenlos', 'Gratis'],
  [
    'Recepten, mappen, categorieën en zoeken',
    'Recipes, folders, categories and search',
    'Rezepte, Ordner, Kategorien und Suche',
    'Recetas, carpetas, categorías y búsqueda'
  ],
  [
    'Keukenteams en samenwerken met je team',
    'Kitchen teams and working with your team',
    'Küchenteams und Zusammenarbeit im Team',
    'Equipos de cocina y trabajo en equipo'
  ],
  [
    'Omrekenen, printen, kookmodus en delen',
    'Scaling, printing, cooking mode and sharing',
    'Umrechnen, Drucken, Kochmodus und Teilen',
    'Recalcular, imprimir, modo cocina y compartir'
  ],
  [
    'Importeren van Word, PDF en tekst met de Savour-lezer',
    'Importing Word, PDF and text with the Savour reader',
    'Import von Word, PDF und Text mit dem Savour-Leser',
    'Importar Word, PDF y texto con el lector de Savour'
  ],
  [
    "AI leest foto's en handgeschreven recepten",
    'AI reads photos and handwritten recipes',
    'KI liest Fotos und handschriftliche Rezepte',
    'La IA lee fotos y recetas manuscritas'
  ],
  [
    "AI leest gescande PDF's en rommelige documenten",
    'AI reads scanned PDFs and messy documents',
    'KI liest gescannte PDFs und unordentliche Dokumente',
    'La IA lee PDF escaneados y documentos desordenados'
  ],
  ['AI-imports per maand', 'AI imports per month', 'KI-Importe pro Monat', 'Importaciones con IA al mes'],
  [
    'Hoe werkt importeren?',
    'How does importing work?',
    'Wie funktioniert der Import?',
    '¿Cómo funciona la importación?'
  ],
  ['Iedereen gebruikt de', 'Everyone uses the', 'Alle nutzen den', 'Todos usan el'],
  ['Savour-lezer', 'Savour reader', 'Savour-Leser', 'lector de Savour'],
  [
    ': die leest Word, PDF en tekst met duidelijke kopjes (zoals “Ingrediënten” en “Bereiding”) direct en gratis in. Met',
    ': it reads Word, PDF and text with clear headings (such as “Ingredients” and “Method”) instantly and for free. With',
    ': er liest Word, PDF und Text mit klaren Überschriften (wie „Zutaten“ und „Zubereitung“) sofort und kostenlos ein. Mit',
    ': lee al instante y gratis Word, PDF y texto con encabezados claros (como «Ingredientes» y «Preparación»). Con'
  ],
  [
    "leest daarnaast de AI wat de lezer niet kan: foto's, handgeschreven kladjes, gescande pagina's en documenten zonder duidelijke indeling. De AI verzint nooit hoeveelheden of stappen; je controleert elk recept voordat het wordt opgeslagen.",
    'the AI also reads what the reader cannot: photos, handwritten notes, scanned pages and documents without a clear layout. The AI never invents quantities or steps; you check every recipe before it is saved.',
    'liest die KI zusätzlich, was der Leser nicht kann: Fotos, handschriftliche Notizen, gescannte Seiten und Dokumente ohne klare Gliederung. Die KI erfindet nie Mengen oder Schritte; du prüfst jedes Rezept vor dem Speichern.',
    'la IA lee además lo que el lector no puede: fotos, notas manuscritas, páginas escaneadas y documentos sin una estructura clara. La IA nunca inventa cantidades ni pasos; revisas cada receta antes de guardarla.'
  ],
  ['Vragen', 'Questions', 'Fragen', 'Preguntas'],
  [
    'Wat telt als een AI-import?',
    'What counts as an AI import?',
    'Was zählt als KI-Import?',
    '¿Qué cuenta como importación con IA?'
  ],
  [
    'Elke foto, gescande pagina of elk bestand dat de AI leest. Een lang document telt per deel van ongeveer 8 recepten. Bestanden die de Savour-lezer zelf goed leest, tellen niet mee.',
    'Every photo, scanned page or file the AI reads. A long document counts per part of about 8 recipes. Files the Savour reader reads well on its own do not count.',
    'Jedes Foto, jede gescannte Seite oder Datei, die die KI liest. Ein langes Dokument zählt pro Teil von etwa 8 Rezepten. Dateien, die der Savour-Leser selbst gut liest, zählen nicht.',
    'Cada foto, página escaneada o archivo que lee la IA. Un documento largo cuenta por partes de unas 8 recetas. Los archivos que el lector de Savour lee bien por sí solo no cuentan.'
  ],
  ['Wat als ik over de 150 heen ga?', 'What if I go over 150?', 'Was, wenn ich über 150 komme?', '¿Y si paso de 150?'],
  [
    'Dan leest de Savour-lezer verder en kun je de rest volgende maand met AI doen. Er komen nooit extra kosten bij.',
    'Then the Savour reader carries on and you can do the rest with AI next month. There are never extra costs.',
    'Dann liest der Savour-Leser weiter und du kannst den Rest nächsten Monat mit KI machen. Es kommen nie zusätzliche Kosten hinzu.',
    'Entonces el lector de Savour sigue y puedes hacer el resto con IA el mes siguiente. Nunca hay costes adicionales.'
  ],
  ['Hoe zeg ik op?', 'How do I cancel?', 'Wie kündige ich?', '¿Cómo cancelo?'],
  [
    'In Mijn account → Abonnement → Abonnement beheren. Daar wijzig je ook je betaalmethode en download je facturen.',
    'In My account → Subscription → Manage subscription. There you can also change your payment method and download invoices.',
    'Unter Mein Konto → Abo → Abo verwalten. Dort änderst du auch die Zahlungsmethode und lädst Rechnungen herunter.',
    'En Mi cuenta → Suscripción → Gestionar suscripción. Allí también cambias el método de pago y descargas facturas.'
  ],
  [
    "Ook je foto's en kladjes, gelezen met AI.",
    'Your photos and notes too, read by AI.',
    'Auch deine Fotos und Notizzettel, von KI gelesen.',
    'También tus fotos y notas, leídas con IA.'
  ],
  [
    "Word, PDF en tekst importeer je gratis met de Savour-lezer. Met Savour Pro leest de AI daarnaast foto's van handgeschreven recepten, gescande pagina's en rommelige documenten. Je controleert alles voordat het wordt opgeslagen.",
    'You import Word, PDF and text for free with the Savour reader. With Savour Pro, the AI also reads photos of handwritten recipes, scanned pages and messy documents. You check everything before it is saved.',
    'Word, PDF und Text importierst du kostenlos mit dem Savour-Leser. Mit Savour Pro liest die KI zusätzlich Fotos handschriftlicher Rezepte, gescannte Seiten und unordentliche Dokumente. Du prüfst alles vor dem Speichern.',
    'Importas Word, PDF y texto gratis con el lector de Savour. Con Savour Pro, la IA lee además fotos de recetas manuscritas, páginas escaneadas y documentos desordenados. Revisas todo antes de guardarlo.'
  ],
  ['of €29,99 per jaar', 'or €29.99 per year', 'oder 29,99 € pro Jahr', 'o 29,99 € al año'],
  // ---- Gratis, Pro en teams (2026-10-22) ----
  ['Organisatie', 'Organisation', 'Organisation', 'Organización'],
  [
    'Bijv. restaurant, hotel of cateraar',
    'E.g. restaurant, hotel or caterer',
    'Z. B. Restaurant, Hotel oder Caterer',
    'P. ej. restaurante, hotel o catering'
  ],
  [
    'Vul in bij welke organisatie je werkt',
    'Enter the organisation you work for',
    'Gib an, bei welcher Organisation du arbeitest',
    'Indica en qué organización trabajas'
  ],
  [
    'Bij welke organisatie werk je?',
    'Which organisation do you work for?',
    'Bei welcher Organisation arbeitest du?',
    '¿En qué organización trabajas?'
  ],
  [
    'Bijvoorbeeld je restaurant, hotel of cateraar.',
    'For example your restaurant, hotel or caterer.',
    'Zum Beispiel dein Restaurant, Hotel oder Caterer.',
    'Por ejemplo tu restaurante, hotel o catering.'
  ],
  ['Naam van je team', 'Name of your team', 'Name deinem Team', 'Nombre de tu equipo'],
  [
    'Deze naam zien je team.',
    'Your members will see this name.',
    'Diesen Namen sehen deine Mitglieder.',
    'Tus compañeros verán este nombre.'
  ],
  ['Verder naar betalen', 'Continue to payment', 'Weiter zur Zahlung', 'Continuar al pago'],
  [
    'Onbeperkt recepten, je eigen team en AI die je kladjes leest.',
    'Unlimited recipes, your own team and AI that reads your notes.',
    'Unbegrenzt Rezepte, dein eigenes Team und KI, die deine Notizen liest.',
    'Recetas ilimitadas, tu propio equipo e IA que lee tus notas.'
  ],
  [
    'Je probeert Savour Pro gratis.',
    'You are trying Savour Pro for free.',
    'Du testest Savour Pro kostenlos.',
    'Estás probando Savour Pro gratis.'
  ],
  ['Nieuw bij Savour?', 'New to Savour?', 'Neu bei Savour?', '¿Nuevo en Savour?'],
  [
    'Je probeert Savour Pro 7 dagen gratis, zonder betaalgegevens: AI-import en keukenteams, tot 100 recepten.',
    'Try Savour Pro free for 7 days, no payment details needed: AI import and kitchen teams, up to 100 recipes.',
    'Teste Savour Pro 7 Tage kostenlos, ohne Zahlungsdaten: KI-Import und Küchenteams, bis zu 100 Rezepte.',
    'Prueba Savour Pro 7 días gratis, sin datos de pago: importación con IA y equipos de cocina, hasta 100 recetas.'
  ],
  [
    'Savour voor je hele team',
    'Savour for your whole team',
    'Savour für dein ganzes Team',
    'Savour para todo tu equipo'
  ],
  [
    "Met Savour Zakelijk krijgt iedereen in je keuken Savour Pro. Hoe groter je team, hoe lager de prijs per persoon. Je nodigt je collega's uit op hun e-mailadres en kunt plekken altijd aan iemand anders geven.",
    'With an team subscription everyone in your kitchen gets Savour Pro. The bigger your team, the lower the price per person. You invite colleagues by email and can always give a seat to someone else.',
    'Mit Savour Business bekommt jeder in deiner Küche Savour Pro. Je größer dein Team, desto niedriger der Preis pro Person. Du lädst Kollegen per E-Mail ein und kannst Plätze jederzeit neu vergeben.',
    'Con una suscripción de organización, todos en tu cocina tienen Savour Pro. Cuanto más grande el equipo, menor el precio por persona. Invitas a tus compañeros por correo y puedes reasignar plazas cuando quieras.'
  ],
  ['Meest gekozen', 'Most popular', 'Am beliebtesten', 'El más elegido'],
  [
    'Groter dan 25 personen of meerdere vestigingen? Neem contact op voor een prijs op maat.',
    'More than 25 people or several locations? Get in touch for a custom price.',
    'Mehr als 25 Personen oder mehrere Standorte? Kontaktiere uns für einen individuellen Preis.',
    '¿Más de 25 personas o varios locales? Contáctanos para un precio a medida.'
  ],
  ['Recepten bewaren', 'Storing recipes', 'Rezepte speichern', 'Guardar recetas'],
  ['onbeperkt', 'unlimited', 'unbegrenzt', 'ilimitadas'],
  [
    'Mappen, categorieën, zoeken en favorieten',
    'Folders, categories, search and favourites',
    'Ordner, Kategorien, Suche und Favoriten',
    'Carpetas, categorías, búsqueda y favoritos'
  ],
  [
    'Lid zijn van een keukenteam van een ander',
    "Being a member of someone else's kitchen team",
    'Mitglied im Küchenteam von jemand anderem sein',
    'Ser miembro del equipo de cocina de otra persona'
  ],
  [
    'Zelf een keukenteam maken en je team uitnodigen',
    'Creating your own kitchen teams and inviting your team',
    'Eigene Küchenteams erstellen und dein Team einladen',
    'Crear tus propias equipos de cocina e invitar a tu equipo'
  ],
  [
    "AI leest foto's, handgeschreven en gescande recepten",
    'AI reads photos, handwritten and scanned recipes',
    'KI liest Fotos, handschriftliche und gescannte Rezepte',
    'La IA lee fotos, recetas manuscritas y escaneadas'
  ],
  [
    ': die leest Word, PDF en tekst direct en gratis in. Met',
    ': it reads Word, PDF and text instantly and for free. With',
    ': er liest Word, PDF und Text sofort und kostenlos ein. Mit',
    ': lee Word, PDF y texto al instante y gratis. Con'
  ],
  [
    "leest daarnaast de AI wat de lezer niet zeker weet: foto's, handgeschreven kladjes, gescande pagina's en documenten zonder duidelijke indeling. De AI verzint nooit hoeveelheden of stappen; je controleert elk recept voordat het wordt opgeslagen.",
    'the AI also reads what the reader is unsure about: photos, handwritten notes, scanned pages and documents without a clear layout. The AI never invents quantities or steps; you check every recipe before it is saved.',
    'liest die KI zusätzlich, worüber der Leser unsicher ist: Fotos, handschriftliche Notizen, gescannte Seiten und Dokumente ohne klare Gliederung. Die KI erfindet nie Mengen oder Schritte; du prüfst jedes Rezept vor dem Speichern.',
    'la IA lee además lo que el lector no tiene claro: fotos, notas manuscritas, páginas escaneadas y documentos sin una estructura clara. La IA nunca inventa cantidades ni pasos; revisas cada receta antes de guardarla.'
  ],
  [
    'Wat gebeurt er als ik stop met Pro?',
    'What happens if I stop Pro?',
    'Was passiert, wenn ich Pro beende?',
    '¿Qué pasa si dejo Pro?'
  ],
  [
    'Al je recepten en keukenteams blijven bewaard. Je eerste 100 recepten blijven open; de rest staat op slot tot je weer Savour Pro hebt. Nieuwe recepten toevoegen boven de 100 en nieuwe keukenteams maken kan dan niet.',
    'All your recipes and kitchen teams are kept. Your first 100 recipes stay open; the rest is locked until you have Savour Pro again. Adding new recipes beyond 100 and creating new kitchen teams is not possible then.',
    'Alle Rezepte und Küchenteams bleiben gespeichert. Deine ersten 100 Rezepte bleiben offen; der Rest ist gesperrt, bis du wieder Savour Pro hast. Neue Rezepte über 100 hinzufügen und neue Küchenteams erstellen geht dann nicht.',
    'Todas tus recetas y equipos de cocina se conservan. Tus primeras 100 recetas siguen abiertas; el resto queda bloqueado hasta que vuelvas a tener Savour Pro. Entonces no puedes añadir recetas por encima de 100 ni crear equipos de cocina nuevos.'
  ],
  [
    'Moeten mijn teamleden ook betalen?',
    'Do my members have to pay too?',
    'Müssen meine Mitglieder auch zahlen?',
    '¿Mis compañeros también tienen que pagar?'
  ],
  [
    'Nee. Lid zijn van een keukenteam is gratis. Wil je dat iedereen in je keuken Pro heeft, kies dan Savour Zakelijk.',
    'No. Being a member of a kitchen team is free. If you want everyone in your kitchen to have Pro, choose an team subscription.',
    'Nein. Mitglied in einem Küchenteam zu sein ist kostenlos. Soll jeder in deiner Küche Pro haben, wähle Savour Business.',
    'No. Ser miembro de un equipo de cocina es gratis. Si quieres que todos en tu cocina tengan Pro, elige una suscripción de organización.'
  ],
  [
    'Elke foto, gescande pagina of elk deel van een bestand dat de AI leest (ongeveer 8 recepten per deel). Wat de Savour-lezer zelf zeker leest, telt niet mee.',
    'Every photo, scanned page or part of a file the AI reads (about 8 recipes per part). What the Savour reader reads with certainty does not count.',
    'Jedes Foto, jede gescannte Seite oder jeder Dateiteil, den die KI liest (etwa 8 Rezepte pro Teil). Was der Savour-Leser sicher liest, zählt nicht.',
    'Cada foto, página escaneada o parte de un archivo que lee la IA (unas 8 recetas por parte). Lo que el lector de Savour lee con seguridad no cuenta.'
  ],
  [
    'Gratis beginnen. Pro voor je hele keuken.',
    'Start for free. Pro for your whole kitchen.',
    'Kostenlos starten. Pro für deine ganze Küche.',
    'Empieza gratis. Pro para toda tu cocina.'
  ],
  [
    "Gratis bewaar je tot 100 recepten en importeer je Word, PDF en tekst met de Savour-lezer. Met Savour Pro bewaar je onbeperkt, maak je keukenteams voor je team en leest de AI foto's van handgeschreven recepten en gescande pagina's. Nieuw bij Savour? Je probeert Pro 7 dagen gratis.",
    'For free you store up to 100 recipes and import Word, PDF and text with the Savour reader. With Savour Pro you store unlimited recipes, create kitchen teams for your team and the AI reads photos of handwritten recipes and scanned pages. New to Savour? Try Pro free for 7 days.',
    'Kostenlos speicherst du bis zu 100 Rezepte und importierst Word, PDF und Text mit dem Savour-Leser. Mit Savour Pro speicherst du unbegrenzt, erstellst Küchenteams für dein Team und die KI liest Fotos handschriftlicher Rezepte und gescannte Seiten. Neu bei Savour? Teste Pro 7 Tage kostenlos.',
    'Gratis guardas hasta 100 recetas e importas Word, PDF y texto con el lector de Savour. Con Savour Pro guardas sin límite, creas equipos de cocina para tu equipo y la IA lee fotos de recetas manuscritas y páginas escaneadas. ¿Nuevo en Savour? Prueba Pro 7 días gratis.'
  ],
  [
    'of €29,99 per jaar · teams vanaf €1,20 per persoon',
    'or €29.99 per year · teams from €1.20 per person',
    'oder 29,99 € pro Jahr · Teams ab 1,20 € pro Person',
    'o 29,99 € al año · equipos desde 1,20 € por persona'
  ],
  [
    'Savour Pro · gratis proefperiode',
    'Savour Pro · free trial',
    'Savour Pro · kostenlose Testphase',
    'Savour Pro · prueba gratuita'
  ],
  ['Savour Pro · proefperiode', 'Savour Pro · trial', 'Savour Pro · Testphase', 'Savour Pro · prueba'],
  ['Je team', 'Your team', 'Dein Team', 'Tu equipo'],
  ['Mijn abonnement', 'My subscription', 'Mein Abo', 'Mi suscripción'],
  ['Stuur ons een bericht', 'Send us a message', 'Schreib uns eine Nachricht', 'Envíanos un mensaje'],
  // ---- Publieke pagina's: Over Savour, Gids, voorwaarden en privacy (AdSense-klaar, 2026-10-21) ----
  [
    'Laatst bijgewerkt: 10 november 2026.',
    'Last updated: 10 November 2026.',
    'Zuletzt aktualisiert: 10. November 2026.',
    'Última actualización: 10 de noviembre de 2026.'
  ],
  [
    'Heb je een account, dan houdt Savour bij op welke dagen je de app gebruikt en of dat op een telefoon, tablet of computer is. Zo zien we hoe Savour in de keuken wordt gebruikt en kunnen we misbruik opmerken. We bewaren daarbij alleen het soort apparaat en de tijd, geen browsergegevens of IP-adres. Verwijder je je account, dan verdwijnen deze gegevens mee. Ook bewaren we bij je account hoe je Savour vond, bijvoorbeeld via Google of een gedeelde link. Dat leiden we af uit de bezoekcode van je browser. Log je in, dan onthouden we bij welk account die code hoort. Zo zien we in ons beheer welke pagina’s je bezocht en waar je vandaan kwam, en kunnen we nieuwe bezoekers apart tellen. Dat gebruiken we alleen om Savour te verbeteren; verwijder je je account, dan zijn deze bezoeken niet meer aan jou te koppelen. Nieuwe accounts vragen we één keer, zonder verplichting, hoe ze Savour vonden; dat antwoord bewaren we ook bij je account.',
    'If you have an account, Savour keeps track of the days you use the app and whether that is on a phone, tablet or computer. This shows us how Savour is used in the kitchen and helps us spot misuse. We only store the type of device and the time, no browser details or IP address. If you delete your account, this data is deleted with it. We also store with your account how you found Savour, for example via Google or a shared link. We derive this from your browser’s visit code. When you log in, we note which account that code belongs to. This lets us see in our admin which pages you visited and where you came from, and count new visitors separately. We only use this to improve Savour; if you delete your account, these visits can no longer be linked to you. New accounts are asked once, optionally, how they found Savour; we store that answer with your account too.',
    'Wenn du ein Konto hast, speichert Savour, an welchen Tagen du die App nutzt und ob auf einem Smartphone, Tablet oder Computer. So sehen wir, wie Savour in der Küche genutzt wird, und können Missbrauch erkennen. Wir speichern dabei nur die Geräteart und die Uhrzeit, keine Browserdaten und keine IP-Adresse. Löschst du dein Konto, werden diese Daten mitgelöscht. Außerdem speichern wir bei deinem Konto, wie du Savour gefunden hast, zum Beispiel über Google oder einen geteilten Link. Das leiten wir aus dem Besuchscode deines Browsers ab. Wenn du dich anmeldest, merken wir uns, zu welchem Konto dieser Code gehört. So sehen wir in unserer Verwaltung, welche Seiten du besucht hast und woher du kamst, und können neue Besucher getrennt zählen. Wir nutzen das nur, um Savour zu verbessern; löschst du dein Konto, lassen sich diese Besuche nicht mehr dir zuordnen. Neue Konten fragen wir einmal und freiwillig, wie sie Savour gefunden haben; auch diese Antwort speichern wir bei deinem Konto.',
    'Si tienes una cuenta, Savour registra los días que usas la app y si es en un teléfono, una tableta o un ordenador. Así vemos cómo se usa Savour en la cocina y podemos detectar abusos. Solo guardamos el tipo de dispositivo y la hora, sin datos del navegador ni dirección IP. Si eliminas tu cuenta, estos datos se eliminan con ella. También guardamos en tu cuenta cómo encontraste Savour, por ejemplo a través de Google o de un enlace compartido. Lo deducimos del código de visita de tu navegador. Cuando inicias sesión, anotamos a qué cuenta pertenece ese código. Así vemos en nuestra administración qué páginas visitaste y de dónde viniste, y podemos contar aparte a los visitantes nuevos. Solo lo usamos para mejorar Savour; si eliminas tu cuenta, esas visitas ya no se pueden vincular a ti. A las cuentas nuevas les preguntamos una vez, de forma opcional, cómo encontraron Savour; esa respuesta también la guardamos en tu cuenta.'
  ],
  [
    'Om ingrediënten beter te herkennen, kijkt Savour welke ingrediëntnamen in recepten voorkomen die het nog niet kent. Daarvoor gebruiken we alleen de naam, los van het recept, de hoeveelheid en je account. Een beheerder beoordeelt deze namen; wat wordt goedgekeurd, wordt onderdeel van de ingrediëntenlijst van Savour en is niet naar jou of je recept te herleiden.',
    'To recognise ingredients better, Savour looks at which ingredient names appear in recipes that it does not know yet. For this we only use the name, separate from the recipe, the quantity and your account. An administrator reviews these names; anything approved becomes part of Savour’s ingredient list and cannot be traced back to you or your recipe.',
    'Um Zutaten besser zu erkennen, schaut Savour, welche Zutatennamen in Rezepten vorkommen, die es noch nicht kennt. Dafür nutzen wir nur den Namen, getrennt vom Rezept, von der Menge und von deinem Konto. Ein Administrator prüft diese Namen; was freigegeben wird, wird Teil der Zutatenliste von Savour und lässt sich nicht auf dich oder dein Rezept zurückführen.',
    'Para reconocer mejor los ingredientes, Savour mira qué nombres de ingredientes aparecen en recetas que aún no conoce. Para ello solo usamos el nombre, separado de la receta, la cantidad y tu cuenta. Un administrador revisa estos nombres; lo que se aprueba pasa a formar parte de la lista de ingredientes de Savour y no puede relacionarse contigo ni con tu receta.'
  ],
  [
    'Laatst bijgewerkt: 1 november 2026.',
    'Last updated: 1 November 2026.',
    'Zuletzt aktualisiert: 1. November 2026.',
    'Última actualización: 1 de noviembre de 2026.'
  ],
  ['Waarom Savour bestaat', 'Why Savour exists', 'Warum es Savour gibt', 'Por qué existe Savour'],
  [
    'In bijna elke keuken liggen recepten verspreid: in een map op kantoor, op losse kladjes bij de pass, in Word-bestanden van een vorige chef en in berichten op telefoons. Wie een recept zoekt, vindt vaak drie versies met andere hoeveelheden. Savour is gemaakt door chefs die daar zelf dagelijks tegenaan lopen, met één doel: één plek waar elk recept staat zoals het bedoeld is.',
    'In almost every kitchen, recipes are scattered: in a binder in the office, on loose notes at the pass, in Word files from a previous chef and in messages on phones. Anyone looking for a recipe often finds three versions with different quantities. Savour is made by chefs who run into this every day, with one goal: one place where every recipe is exactly as intended.',
    'In fast jeder Küche sind Rezepte verstreut: in einem Ordner im Büro, auf losen Zetteln am Pass, in Word-Dateien eines früheren Küchenchefs und in Nachrichten auf Handys. Wer ein Rezept sucht, findet oft drei Versionen mit unterschiedlichen Mengen. Savour wird von Köchen gemacht, die genau das täglich erleben, mit einem Ziel: ein Ort, an dem jedes Rezept so steht, wie es gemeint ist.',
    'En casi todas las cocinas las recetas están dispersas: en una carpeta en la oficina, en notas sueltas en el pase, en archivos de Word de un chef anterior y en mensajes en el móvil. Quien busca una receta a menudo encuentra tres versiones con cantidades distintas. Savour lo hacen chefs que lo viven cada día, con un objetivo: un solo lugar donde cada receta esté tal como se pensó.'
  ],
  ['Van kladje naar recept', 'From scribble to recipe', 'Vom Notizzettel zum Rezept', 'De la nota a la receta'],
  [
    "Bestaande recepten hoef je niet over te typen. De Savour-lezer haalt recepten uit Word-, PDF- en tekstbestanden, ook als er honderden in één document staan. Met Savour Pro leest de AI daarnaast foto's van handgeschreven kladjes en gescande pagina's. Savour verzint nooit hoeveelheden of stappen: wat onzeker is, wordt gemarkeerd zodat je het controleert voordat het wordt opgeslagen.",
    'You do not have to retype existing recipes. The Savour reader extracts recipes from Word, PDF and text files, even when there are hundreds in one document. With Savour Pro, the AI also reads photos of handwritten notes and scanned pages. Savour never invents quantities or steps: anything uncertain is highlighted so you can check it before it is saved.',
    'Bestehende Rezepte musst du nicht abtippen. Der Savour-Leser holt Rezepte aus Word-, PDF- und Textdateien, auch wenn Hunderte in einem Dokument stehen. Mit Savour Pro liest die KI außerdem Fotos handschriftlicher Notizen und gescannte Seiten. Savour erfindet nie Mengen oder Schritte: Unsicheres wird markiert, damit du es vor dem Speichern prüfst.',
    'No tienes que volver a escribir tus recetas. El lector de Savour extrae recetas de archivos Word, PDF y de texto, aunque haya cientos en un mismo documento. Con Savour Pro, la IA lee además fotos de notas manuscritas y páginas escaneadas. Savour nunca inventa cantidades ni pasos: lo dudoso se marca para que lo revises antes de guardarlo.'
  ],
  ['Op elk apparaat', 'On every device', 'Auf jedem Gerät', 'En cualquier dispositivo'],
  [
    'Op kantoor organiseer je je recepten op de computer, in de keuken gebruik je dezelfde bibliotheek op je telefoon of tablet. Recepten omrekenen naar een andere opbrengst, een kookweergave met grote letters en printen voor de receptkaart zitten er standaard in.',
    'In the office you organise your recipes on the computer; in the kitchen you use the same library on your phone or tablet. Scaling recipes to a different yield, a cooking view with large text and printing recipe cards are all included.',
    'Im Büro organisierst du deine Rezepte am Computer, in der Küche nutzt du dieselbe Bibliothek auf Handy oder Tablet. Rezepte auf eine andere Menge umrechnen, eine Kochansicht mit großer Schrift und das Drucken von Rezeptkarten sind inklusive.',
    'En la oficina organizas tus recetas en el ordenador; en la cocina usas la misma biblioteca en el móvil o la tableta. Recalcular recetas a otro rendimiento, una vista de cocina con letra grande e imprimir fichas de receta vienen incluidos.'
  ],
  ['Door chefs, voor chefs', 'By chefs, for chefs', 'Von Köchen, für Köche', 'De chefs, para chefs'],
  [
    'Savour · KvK 89674871 · Nederland · contact@savour.page',
    'Savour · Dutch Chamber of Commerce (KvK) 89674871 · Netherlands · contact@savour.page',
    'Savour · Handelsregister (KvK) 89674871 · Niederlande · contact@savour.page',
    'Savour · Cámara de Comercio (KvK) 89674871 · Países Bajos · contact@savour.page'
  ],
  [
    'Savour wordt gemaakt door chefs, voor chefs. We weten uit eigen ervaring waar het in de keuken misgaat: zoekgeraakte recepten, verschillende versies en uren overtypen. Savour is gebouwd omdat we zelf een plek wilden die dat oplost, en die we zelf elke dag gebruiken. Vragen, ideeën of feedback zijn altijd welkom via de contactpagina.',
    'Savour is made by chefs, for chefs. We know from experience where things go wrong in the kitchen: lost recipes, different versions and hours of retyping. Savour was built because we wanted a place that solves this ourselves, and one we use every day. Questions, ideas and feedback are always welcome via the contact page.',
    'Savour wird von Köchen für Köche gemacht. Wir wissen aus eigener Erfahrung, wo es in der Küche hakt: verlorene Rezepte, unterschiedliche Versionen und stundenlanges Abtippen. Savour entstand, weil wir selbst einen Ort wollten, der das löst, und den wir jeden Tag nutzen. Fragen, Ideen und Feedback sind über die Kontaktseite jederzeit willkommen.',
    'Savour lo hacen chefs, para chefs. Sabemos por experiencia dónde falla la cocina: recetas perdidas, versiones distintas y horas pasando recetas a limpio. Creamos Savour porque queríamos un lugar que lo resolviera, y que usamos a diario. Preguntas, ideas y comentarios siempre son bienvenidos en la página de contacto.'
  ],
  ['Gids', 'Guide', 'Leitfaden', 'Guía'],
  [
    'Gids: werken met recepten',
    'Guide: working with recipes',
    'Leitfaden: Arbeiten mit Rezepten',
    'Guía: trabajar con recetas'
  ],
  [
    'Praktische tips voor recepten die in elke dienst hetzelfde uitpakken.',
    'Practical tips for recipes that turn out the same on every shift.',
    'Praktische Tipps für Rezepte, die in jeder Schicht gleich gelingen.',
    'Consejos prácticos para recetas que salen igual en cada servicio.'
  ],
  [
    'Een recept dat iedereen hetzelfde maakt',
    'A recipe everyone makes the same way',
    'Ein Rezept, das jeder gleich zubereitet',
    'Una receta que todos preparan igual'
  ],
  [
    'Een goed keukenrecept laat geen ruimte voor interpretatie. Begin met een duidelijke naam en de opbrengst: hoeveel liter, hoeveel stuks of voor hoeveel couverts. Zet daaronder alle ingrediënten in de volgorde waarin je ze gebruikt, met de hoeveelheid in gram of milliliter in plaats van in lepels of kopjes. Schrijf de bereiding in korte stappen, één handeling per stap.',
    'A good kitchen recipe leaves no room for interpretation. Start with a clear name and the yield: how many litres, how many pieces or how many covers. Below that, list all ingredients in the order you use them, with quantities in grams or millilitres rather than spoons or cups. Write the method in short steps, one action per step.',
    'Ein gutes Küchenrezept lässt keinen Spielraum für Interpretation. Beginne mit einem klaren Namen und der Ausbeute: wie viele Liter, wie viele Stück oder für wie viele Gedecke. Darunter alle Zutaten in der Reihenfolge der Verwendung, mit Mengen in Gramm oder Milliliter statt Löffeln oder Tassen. Schreibe die Zubereitung in kurzen Schritten, ein Arbeitsgang pro Schritt.',
    'Una buena receta de cocina no deja lugar a interpretaciones. Empieza con un nombre claro y el rendimiento: cuántos litros, cuántas piezas o para cuántos cubiertos. Debajo, todos los ingredientes en el orden en que los usas, con cantidades en gramos o mililitros en lugar de cucharas o tazas. Escribe la preparación en pasos cortos, una acción por paso.'
  ],
  [
    'Noteer altijd de kritische punten: temperaturen, tijden, de gewenste dikte of kleur en waar je op moet letten. "Inkoken tot een derde" of "kerntemperatuur 58 °C" voorkomt meer fouten dan een mooie beschrijving.',
    'Always note the critical points: temperatures, times, the desired thickness or colour and what to watch out for. "Reduce to a third" or "core temperature 58 °C" prevents more mistakes than a beautiful description.',
    'Notiere immer die kritischen Punkte: Temperaturen, Zeiten, die gewünschte Dicke oder Farbe und worauf zu achten ist. „Auf ein Drittel reduzieren“ oder „Kerntemperatur 58 °C“ verhindert mehr Fehler als eine schöne Beschreibung.',
    'Anota siempre los puntos críticos: temperaturas, tiempos, el espesor o color deseado y a qué prestar atención. «Reducir a un tercio» o «temperatura interna 58 °C» evita más errores que una descripción bonita.'
  ],
  ['Opschalen zonder fouten', 'Scaling up without mistakes', 'Fehlerfrei hochrechnen', 'Escalar sin errores'],
  [
    'Opschalen doe je met een rekenfactor: de gewenste opbrengst gedeeld door de opbrengst van het basisrecept. Heb je een beurre blanc voor 1 liter en heb je 3,5 liter nodig, dan is de factor 3,5 en vermenigvuldig je elk ingrediënt met 3,5. Reken altijd in gewicht; dan is de uitkomst exact.',
    'You scale with a factor: the desired yield divided by the yield of the base recipe. If your beurre blanc makes 1 litre and you need 3.5 litres, the factor is 3.5 and you multiply every ingredient by 3.5. Always calculate by weight; then the result is exact.',
    'Hochrechnen funktioniert mit einem Faktor: die gewünschte Menge geteilt durch die Menge des Grundrezepts. Ergibt deine Beurre blanc 1 Liter und du brauchst 3,5 Liter, ist der Faktor 3,5 und du multiplizierst jede Zutat mit 3,5. Rechne immer in Gewicht; dann ist das Ergebnis exakt.',
    'Para escalar usas un factor: el rendimiento deseado dividido por el de la receta base. Si tu beurre blanc rinde 1 litro y necesitas 3,5 litros, el factor es 3,5 y multiplicas cada ingrediente por 3,5. Calcula siempre por peso; así el resultado es exacto.'
  ],
  [
    'Niet alles schaalt een-op-een mee. Inkooktijden worden langer, omdat een grotere pan relatief minder verdampt. Zout, zuur en specerijen proef je bij grote hoeveelheden opnieuw af. Bij gebak verandert de baktijd als je een andere vorm of een volle oven gebruikt. Geleermiddelen zoals gelatine en agar reken je wel exact mee met de hoeveelheid vocht.',
    'Not everything scales one-to-one. Reduction times get longer, because a larger pan evaporates relatively less. Taste salt, acidity and spices again in large batches. For baking, the baking time changes when you use a different tin or a full oven. Setting agents such as gelatine and agar do scale exactly with the amount of liquid.',
    'Nicht alles skaliert eins zu eins. Reduktionszeiten werden länger, weil ein größerer Topf verhältnismäßig weniger verdampft. Salz, Säure und Gewürze schmeckst du bei großen Mengen neu ab. Beim Backen ändert sich die Backzeit, wenn du eine andere Form oder einen vollen Ofen nutzt. Geliermittel wie Gelatine und Agar rechnest du dagegen exakt mit der Flüssigkeitsmenge mit.',
    'No todo escala de forma lineal. Los tiempos de reducción se alargan, porque una olla más grande evapora proporcionalmente menos. La sal, el ácido y las especias se vuelven a probar en grandes cantidades. En repostería, el tiempo de horneado cambia si usas otro molde o el horno lleno. Los gelificantes como la gelatina y el agar sí se calculan exactamente según el líquido.'
  ],
  [
    'Van kladje naar receptkaart',
    'From scribble to recipe card',
    'Vom Notizzettel zur Rezeptkarte',
    'De la nota a la ficha de receta'
  ],
  [
    'Veel recepten beginnen als kladje bij de pass. Maak er zo snel mogelijk een vast recept van, zolang je nog weet wat je bedoelde. Fotografeer een handgeschreven recept bij goed licht, recht van boven en met de hele pagina in beeld. Controleer daarna vooral de getallen: een 3 en een 8 of een 1 en een 7 zijn op een vlekkerig kladje snel verwisseld.',
    'Many recipes start as a scribble at the pass. Turn them into a fixed recipe as soon as possible, while you still remember what you meant. Photograph a handwritten recipe in good light, straight from above and with the whole page in view. Then check the numbers in particular: a 3 and an 8 or a 1 and a 7 are easily mixed up on a stained note.',
    'Viele Rezepte beginnen als Notiz am Pass. Mach daraus so schnell wie möglich ein festes Rezept, solange du noch weißt, was gemeint war. Fotografiere ein handschriftliches Rezept bei gutem Licht, gerade von oben und mit der ganzen Seite im Bild. Prüfe danach vor allem die Zahlen: eine 3 und eine 8 oder eine 1 und eine 7 sind auf einem fleckigen Zettel schnell verwechselt.',
    'Muchas recetas empiezan como una nota en el pase. Conviértelas cuanto antes en una receta fija, mientras aún recuerdas lo que querías decir. Fotografía una receta manuscrita con buena luz, desde arriba y con toda la página a la vista. Después revisa sobre todo los números: un 3 y un 8 o un 1 y un 7 se confunden fácilmente en una nota manchada.'
  ],
  [
    'Organiseren: categorieën en mappen',
    'Organising: categories and folders',
    'Organisieren: Kategorien und Ordner',
    'Organizar: categorías y carpetas'
  ],
  [
    'Gebruik categorieën voor wat een recept is, zoals sauzen, garnituren of patisserie, en mappen voor hoe je werkt, zoals de huidige kaart, een evenement of de koude keuken. Zo staat een recept in één categorie, maar kan het in meerdere mappen terugkomen. Houd namen kort en herkenbaar, zodat iedereen in het team het recept met één zoekwoord terugvindt.',
    'Use categories for what a recipe is, such as sauces, garnishes or pastry, and folders for how you work, such as the current menu, an event or the cold kitchen. That way a recipe sits in one category but can appear in several folders. Keep names short and recognisable so everyone on the team finds a recipe with a single search word.',
    'Nutze Kategorien dafür, was ein Rezept ist, etwa Saucen, Beilagen oder Patisserie, und Ordner dafür, wie du arbeitest, etwa die aktuelle Karte, ein Event oder die kalte Küche. So steht ein Rezept in einer Kategorie, kann aber in mehreren Ordnern auftauchen. Halte Namen kurz und erkennbar, damit jeder im Team ein Rezept mit einem Suchwort findet.',
    'Usa las categorías para lo que es una receta, como salsas, guarniciones o pastelería, y las carpetas para cómo trabajas, como la carta actual, un evento o la cocina fría. Así una receta está en una categoría, pero puede aparecer en varias carpetas. Mantén los nombres cortos y reconocibles para que todo el equipo encuentre una receta con una sola palabra.'
  ],
  [
    'Samenwerken met je brigade',
    'Working with your brigade',
    'Zusammenarbeit mit deiner Brigade',
    'Trabajar con tu brigada'
  ],
  [
    "Een keuken werkt het best met één bron voor elk recept. Deel recepten via een keukenteam in plaats van losse foto's of berichten. Geef de sous-chef rechten om recepten te bewerken en de rest van het team rechten om ze te bekijken. Pas je een recept aan, dan werkt iedereen meteen met de nieuwe versie, en raakt niemand een oude versie kwijt in een appgroep.",
    'A kitchen works best with one source for every recipe. Share recipes through a kitchen team instead of loose photos or messages. Give the sous-chef rights to edit recipes and the rest of the team rights to view them. When you change a recipe, everyone works with the new version straight away, and no old version gets lost in a group chat.',
    'Eine Küche funktioniert am besten mit einer Quelle für jedes Rezept. Teile Rezepte über ein Küchenteam statt über lose Fotos oder Nachrichten. Gib dem Sous-Chef das Recht, Rezepte zu bearbeiten, und dem restlichen Team das Recht, sie anzusehen. Änderst du ein Rezept, arbeitet jeder sofort mit der neuen Version, und keine alte Version geht in einem Gruppenchat verloren.',
    'Una cocina funciona mejor con una sola fuente para cada receta. Comparte recetas mediante un equipo de cocina en lugar de fotos o mensajes sueltos. Da al segundo de cocina permiso para editar recetas y al resto del equipo permiso para verlas. Cuando cambias una receta, todos trabajan al instante con la nueva versión y ninguna versión antigua se pierde en un chat de grupo.'
  ],
  [
    'Allergenen en vaste afspraken',
    'Allergens and fixed agreements',
    'Allergene und feste Absprachen',
    'Alérgenos y acuerdos fijos'
  ],
  [
    'Zet bij elk recept onderdelen met allergenen duidelijk in de ingrediëntenlijst, ook als ze uit een ander basisrecept komen. Vermeld bij een samengesteld gerecht welke basisrecepten erin zitten, zodat je bij een vraag van een gast snel kunt nagaan wat er precies in zit.',
    'For every recipe, list components containing allergens clearly in the ingredient list, even when they come from another base recipe. For a composed dish, note which base recipes it contains, so that when a guest asks you can quickly check exactly what is in it.',
    'Führe bei jedem Rezept Bestandteile mit Allergenen deutlich in der Zutatenliste auf, auch wenn sie aus einem anderen Grundrezept stammen. Vermerke bei einem zusammengesetzten Gericht, welche Grundrezepte enthalten sind, damit du bei einer Gästefrage schnell nachsehen kannst, was genau drin ist.',
    'En cada receta, indica claramente en la lista de ingredientes los componentes con alérgenos, aunque procedan de otra receta base. En un plato compuesto, anota qué recetas base contiene, para que ante la pregunta de un cliente puedas comprobar rápidamente qué lleva exactamente.'
  ],
  [
    '8. Gratis account en Savour Pro',
    '8. Free account and Savour Pro',
    '8. Kostenloses Konto und Savour Pro',
    '8. Cuenta gratuita y Savour Pro'
  ],
  [
    'Een gratis account bevat tot 100 recepten. Nieuwe accounts krijgen eenmalig 7 dagen Savour Pro zonder kosten, met ook dan maximaal 100 recepten en 15 AI-imports; daarna gaat het account vanzelf terug naar gratis, zonder dat er iets wordt afgeschreven. Savour Pro is een betaald abonnement per maand, per 3 maanden of per jaar, voor één persoon of als Savour Zakelijk met een vast aantal plekken, dat automatisch wordt verlengd tot je het opzegt. Opzeggen kan op elk moment via Mijn account; je houdt Savour Pro tot het einde van de betaalde periode. Na afloop blijven al je recepten en keukenteams bewaard. Savour Pro bevat maximaal 150 AI-imports per persoon per maand. Betalingen worden verwerkt door Stripe.',
    'A free account includes up to 100 recipes. New accounts get a one-time 7 days of Savour Pro free of charge, also limited to 100 recipes and 15 AI imports; after that the account automatically returns to free, without any charge. Savour Pro is a paid monthly, 3-monthly or yearly subscription, for one person or as an team subscription with a fixed number of seats, which renews automatically until you cancel. You can cancel at any time via My account; you keep Savour Pro until the end of the paid period. Afterwards all your recipes and kitchen teams are kept. Savour Pro includes up to 150 AI imports per person per month. Payments are processed by Stripe.',
    'Ein kostenloses Konto umfasst bis zu 100 Rezepte. Neue Konten erhalten einmalig 7 Tage Savour Pro kostenlos, auch dann mit höchstens 100 Rezepten und 15 KI-Importen; danach wechselt das Konto automatisch zurück zu kostenlos, ohne dass etwas abgebucht wird. Savour Pro ist ein kostenpflichtiges Abo pro Monat, pro 3 Monate oder pro Jahr, für eine Person oder als Savour Business mit einer festen Anzahl Plätze, das sich automatisch verlängert, bis du kündigst. Kündigen kannst du jederzeit über Mein Konto; Savour Pro bleibt bis zum Ende des bezahlten Zeitraums aktiv. Danach bleiben alle Rezepte und Küchenteam erhalten. Savour Pro umfasst bis zu 150 KI-Importe pro Person und Monat. Zahlungen werden von Stripe abgewickelt.',
    'Una cuenta gratuita incluye hasta 100 recetas. Las cuentas nuevas reciben una sola vez 7 días de Savour Pro sin coste, también con un máximo de 100 recetas y 15 importaciones con IA; después la cuenta vuelve automáticamente al plan gratuito, sin ningún cargo. Savour Pro es una suscripción de pago mensual, trimestral o anual, para una persona o como suscripción de organización con un número fijo de plazas, que se renueva automáticamente hasta que la canceles. Puedes cancelar en cualquier momento desde Mi cuenta; mantienes Savour Pro hasta el final del periodo pagado. Después se conservan todas tus recetas y equipos de cocina. Savour Pro incluye hasta 150 importaciones con IA por persona al mes. Los pagos los procesa Stripe.'
  ],
  ['9. Over de aanbieder', '9. About the provider', '9. Über den Anbieter', '9. Sobre el proveedor'],
  [
    'Savour is een Nederlandse onderneming. Je bereikt ons via contact@savour.page. Op deze voorwaarden is Nederlands recht van toepassing.',
    'Savour is a Dutch company. You can reach us at contact@savour.page. These terms are governed by Dutch law.',
    'Savour ist ein niederländisches Unternehmen. Du erreichst uns unter contact@savour.page. Für diese Bedingungen gilt niederländisches Recht.',
    'Savour es una empresa neerlandesa. Puedes contactarnos en contact@savour.page. Estas condiciones se rigen por la legislación neerlandesa.'
  ],
  [
    '10. Herroepingsrecht (bedenktijd)',
    '10. Right of withdrawal (cooling-off period)',
    '10. Widerrufsrecht',
    '10. Derecho de desistimiento'
  ],
  [
    'Sluit je als consument een abonnement op Savour Pro af, dan heb je 14 dagen bedenktijd. Binnen 14 dagen na je eerste betaling kun je zonder opgave van reden afzien van de aankoop. Stuur daarvoor een e-mail naar contact@savour.page met je naam en het e-mailadres van je account, of zeg op via Mijn account en meld erbij dat je gebruikmaakt van je herroepingsrecht.',
    'If you take out a Savour Pro subscription as a consumer, you have a 14-day cooling-off period. Within 14 days of your first payment you can withdraw from the purchase without giving a reason. To do so, send an email to contact@savour.page with your name and your account email address, or cancel via My account and mention that you are using your right of withdrawal.',
    'Schließt du als Verbraucher ein Savour-Pro-Abo ab, hast du ein 14-tägiges Widerrufsrecht. Innerhalb von 14 Tagen nach deiner ersten Zahlung kannst du den Kauf ohne Angabe von Gründen widerrufen. Sende dazu eine E-Mail an contact@savour.page mit deinem Namen und der E-Mail-Adresse deines Kontos, oder kündige über Mein Konto und gib an, dass du dein Widerrufsrecht nutzt.',
    'Si contratas una suscripción a Savour Pro como consumidor, tienes 14 días de desistimiento. En los 14 días siguientes a tu primer pago puedes desistir de la compra sin indicar motivo. Para ello, envía un correo a contact@savour.page con tu nombre y el correo de tu cuenta, o cancela en Mi cuenta indicando que ejerces tu derecho de desistimiento.'
  ],
  [
    'Je krijgt het betaalde bedrag dan binnen 14 dagen na je melding volledig terug, via dezelfde betaalmethode waarmee je hebt betaald. Je account en recepten blijven gewoon bestaan; je gaat terug naar een gratis account. Na de bedenktijd kun je je abonnement altijd opzeggen tegen het einde van de lopende periode.',
    'You will then receive a full refund within 14 days of your notice, using the same payment method you paid with. Your account and recipes remain; you return to a free account. After the cooling-off period you can always cancel your subscription at the end of the current period.',
    'Du erhältst den bezahlten Betrag dann innerhalb von 14 Tagen nach deiner Mitteilung vollständig zurück, über dieselbe Zahlungsmethode. Dein Konto und deine Rezepte bleiben bestehen; du wechselst zurück zu einem kostenlosen Konto. Nach Ablauf der Widerrufsfrist kannst du dein Abo jederzeit zum Ende der laufenden Periode kündigen.',
    'Recibirás el importe pagado íntegro en los 14 días siguientes a tu aviso, por el mismo método de pago. Tu cuenta y tus recetas se conservan; vuelves a una cuenta gratuita. Después del periodo de desistimiento siempre puedes cancelar tu suscripción al final del periodo en curso.'
  ],
  ['7. Wie is verantwoordelijk', '7. Who is responsible', '7. Wer ist verantwortlich', '7. Quién es el responsable'],
  [
    'Savour is een Nederlandse onderneming en verantwoordelijk voor de verwerking van je gegevens. Vragen over privacy of een verzoek om je gegevens in te zien, te wijzigen of te verwijderen stuur je naar',
    'Savour is a Dutch company and is responsible for processing your data. Send questions about privacy or requests to access, correct or delete your data to',
    'Savour ist ein niederländisches Unternehmen und für die Verarbeitung deiner Daten verantwortlich. Fragen zum Datenschutz oder Anfragen zu Auskunft, Berichtigung oder Löschung deiner Daten sendest du an',
    'Savour es una empresa neerlandesa y responsable del tratamiento de tus datos. Envía tus preguntas sobre privacidad o solicitudes para acceder, corregir o eliminar tus datos a'
  ],
  [
    '. Savour maakt gebruik van de volgende verwerkers: Supabase (database en inloggen), Vercel (hosting van de website), Stripe (betalingen), OpenAI (AI-import, alleen voor Savour Pro) en Resend (e-mail). Met deze partijen zijn afspraken gemaakt over de bescherming van je gegevens; sommige verwerken gegevens ook buiten de Europese Unie, op basis van de standaardcontractbepalingen van de Europese Commissie.',
    '. Savour uses the following processors: Supabase (database and login), Vercel (website hosting), Stripe (payments), OpenAI (AI import, Savour Pro only) and Resend (email). Agreements have been made with these parties to protect your data; some also process data outside the European Union, on the basis of the European Commission’s standard contractual clauses.',
    '. Savour nutzt folgende Auftragsverarbeiter: Supabase (Datenbank und Anmeldung), Vercel (Hosting der Website), Stripe (Zahlungen), OpenAI (KI-Import, nur Savour Pro) und Resend (E-Mail). Mit diesen Partnern bestehen Vereinbarungen zum Schutz deiner Daten; einige verarbeiten Daten auch außerhalb der Europäischen Union, auf Grundlage der Standardvertragsklauseln der Europäischen Kommission.',
    '. Savour utiliza los siguientes encargados del tratamiento: Supabase (base de datos e inicio de sesión), Vercel (alojamiento web), Stripe (pagos), OpenAI (importación con IA, solo Savour Pro) y Resend (correo). Con ellos existen acuerdos para proteger tus datos; algunos los tratan también fuera de la Unión Europea, conforme a las cláusulas contractuales tipo de la Comisión Europea.'
  ],
  [
    '9. Cookies en lokale opslag',
    '9. Cookies and local storage',
    '9. Cookies und lokaler Speicher',
    '9. Cookies y almacenamiento local'
  ],
  [
    'Savour gebruikt functionele opslag in je browser om de dienst te laten werken, bijvoorbeeld om je ingelogd te houden en je taal en weergave (licht of donker) te onthouden. Daarnaast tellen we bezoeken aan de website met een willekeurige code in je browser, zodat we zien hoe vaak Savour wordt gebruikt. Zonder account blijven die bezoeken anoniem. Daarvoor is geen toestemming nodig.',
    'Savour uses functional storage in your browser to make the service work, for example to keep you logged in and remember your language and display (light or dark). We also count visits to the website with a random code in your browser, so we can see how often Savour is used. Without an account, these visits stay anonymous. No consent is required for this.',
    'Savour nutzt funktionalen Speicher in deinem Browser, damit der Dienst funktioniert, etwa um dich angemeldet zu halten und Sprache und Darstellung (hell oder dunkel) zu merken. Außerdem zählen wir Besuche der Website mit einem zufälligen Code in deinem Browser, um zu sehen, wie oft Savour genutzt wird. Ohne Konto bleiben diese Besuche anonym. Dafür ist keine Einwilligung nötig.',
    'Savour utiliza almacenamiento funcional en tu navegador para que el servicio funcione, por ejemplo para mantener tu sesión y recordar tu idioma y tema (claro u oscuro). Además contamos las visitas al sitio con un código aleatorio en tu navegador, para saber con qué frecuencia se usa Savour. Sin cuenta, esas visitas siguen siendo anónimas. Para ello no se necesita consentimiento.'
  ],
  [
    "Op de openbare pagina's van Savour en, voor accounts zonder Savour Pro, in de app kunnen advertenties van Google AdSense worden getoond. Google en zijn partners gebruiken daarvoor cookies, onder meer om advertenties te tonen op basis van eerdere bezoeken aan deze en andere websites. Bezoekers uit de Europese Economische Ruimte, het Verenigd Koninkrijk en Zwitserland krijgen eerst een melding waarin ze toestemming kunnen geven of weigeren; zonder toestemming worden alleen niet-gepersonaliseerde advertenties getoond. Je kunt je keuze altijd wijzigen via de privacy-instellingen onderaan de pagina of gepersonaliseerde advertenties uitzetten via",
    'Ads from Google AdSense may be shown on Savour’s public pages and, for accounts without Savour Pro, in the app. Google and its partners use cookies for this, among other things to show ads based on previous visits to this and other websites. Visitors from the European Economic Area, the United Kingdom and Switzerland first see a message in which they can give or refuse consent; without consent, only non-personalised ads are shown. You can always change your choice via the privacy settings at the bottom of the page or turn off personalised ads via',
    'Auf den öffentlichen Seiten von Savour und, bei Konten ohne Savour Pro, in der App kann Werbung von Google AdSense angezeigt werden. Google und seine Partner verwenden dafür Cookies, unter anderem um Werbung auf Basis früherer Besuche dieser und anderer Websites anzuzeigen. Besucher aus dem Europäischen Wirtschaftsraum, dem Vereinigten Königreich und der Schweiz sehen zuerst eine Meldung, in der sie zustimmen oder ablehnen können; ohne Zustimmung wird nur nicht personalisierte Werbung gezeigt. Du kannst deine Wahl jederzeit über die Datenschutzeinstellungen unten auf der Seite ändern oder personalisierte Werbung abschalten über',
    'En las páginas públicas de Savour y, para las cuentas sin Savour Pro, en la app pueden mostrarse anuncios de Google AdSense. Google y sus socios usan cookies para ello, entre otras cosas para mostrar anuncios basados en visitas anteriores a este y otros sitios. Los visitantes del Espacio Económico Europeo, el Reino Unido y Suiza ven primero un aviso en el que pueden dar o rechazar su consentimiento; sin consentimiento solo se muestran anuncios no personalizados. Puedes cambiar tu elección en cualquier momento en la configuración de privacidad al pie de la página o desactivar los anuncios personalizados en'
  ],
  [
    'Google Advertentie-instellingen',
    'Google Ad Settings',
    'Google-Werbeeinstellungen',
    'Configuración de anuncios de Google'
  ],
  [
    '. Meer over hoe Google gegevens gebruikt lees je op',
    '. Read more about how Google uses data at',
    '. Mehr darüber, wie Google Daten nutzt, liest du unter',
    '. Más sobre cómo usa Google los datos en'
  ],
  ['10. Wijzigingen', '10. Changes', '10. Änderungen', '10. Cambios'],
  [
    'Als Savour verandert, passen we dit privacybeleid aan. De datum bovenaan laat zien wanneer het voor het laatst is bijgewerkt. Bij belangrijke wijzigingen laten we het je weten.',
    'When Savour changes, we update this privacy policy. The date at the top shows when it was last updated. We will let you know about important changes.',
    'Wenn sich Savour ändert, passen wir diese Datenschutzerklärung an. Das Datum oben zeigt, wann sie zuletzt aktualisiert wurde. Über wichtige Änderungen informieren wir dich.',
    'Cuando Savour cambie, actualizaremos esta política de privacidad. La fecha de arriba indica cuándo se actualizó por última vez. Te avisaremos de los cambios importantes.'
  ],
  ['Recepten opschonen', 'Tidy up recipes', 'Rezepte bereinigen', 'Limpiar recetas'],
  [
    'Dubbele recepten opschonen',
    'Remove duplicate recipes',
    'Doppelte Rezepte bereinigen',
    'Limpiar recetas duplicadas'
  ],
  [
    'Van elk recept blijft er één staan.',
    'One copy of each recipe is kept.',
    'Von jedem Rezept bleibt eins erhalten.',
    'Se conserva una copia de cada receta.'
  ],
  [
    'Van elk recept blijft er één staan. Alleen kopieën die precies hetzelfde zijn (naam, opbrengst, ingrediënten en bereiding) worden verwijderd. Mappen, favorieten en keukenteams gaan over naar het recept dat blijft.',
    'One copy of each recipe is kept. Only copies that are exactly the same (name, yield, ingredients and method) are removed. Folders, favourites and kitchen teams move to the recipe that stays.',
    'Von jedem Rezept bleibt eins erhalten. Nur exakt gleiche Kopien (Name, Menge, Zutaten und Zubereitung) werden gelöscht. Ordner, Favoriten und Küchenteams gehen auf das verbleibende Rezept über.',
    'Se conserva una copia de cada receta. Solo se eliminan las copias exactamente iguales (nombre, rendimiento, ingredientes y preparación). Carpetas, favoritos y equipos de cocina pasan a la receta que queda.'
  ],
  ['Bericht', 'Message', 'Nachricht', 'Mensaje'],
  ['Waar kunnen we je mee helpen?', 'How can we help you?', 'Wie können wir dir helfen?', '¿En qué podemos ayudarte?'],
  ['Bericht versturen', 'Send message', 'Nachricht senden', 'Enviar mensaje'],
  [
    'Het bericht kon niet worden verzonden.',
    'The message could not be sent.',
    'Die Nachricht konnte nicht gesendet werden.',
    'No se pudo enviar el mensaje.'
  ],
  [
    'Bedankt. Je bericht is verstuurd; we reageren zo snel mogelijk.',
    'Thank you. Your message has been sent; we will reply as soon as possible.',
    'Danke. Deine Nachricht wurde gesendet; wir antworten so schnell wie möglich.',
    'Gracias. Tu mensaje se ha enviado; responderemos lo antes posible.'
  ],
  ['Lid · Savour Pro', 'Member · Savour Pro', 'Mitglied · Savour Pro', 'Miembro de la organización · Savour Pro'],
  ['Plek vrijgeven', 'Free up seat', 'Platz freigeben', 'Liberar plaza'],
  [
    'Alle plekken zijn bezet. Een groter team kies je via Abonnement beheren.',
    'All seats are taken. Choose a bigger team via Manage subscription.',
    'Alle Plätze sind belegt. Eine größeres Team wählst du über Abo verwalten.',
    'Todas las plazas están ocupadas. Elige un equipo más grande en Gestionar suscripción.'
  ],
  [
    'Alle plekken in je team zijn bezet.',
    'All seats in your team are taken.',
    'Alle Plätze in deinem Team sind belegt.',
    'Todas las plazas de tu equipo están ocupadas.'
  ],
  [
    'Vul een geldig e-mailadres in.',
    'Enter a valid email address.',
    'Gib eine gültige E-Mail-Adresse ein.',
    'Introduce un correo válido.'
  ],
  [
    'Lid kon niet worden toegevoegd.',
    'Member could not be added.',
    'Mitglied konnte nicht hinzugefügt werden.',
    'No se pudo añadir al miembro.'
  ],
  [
    'Plek kon niet worden vrijgegeven.',
    'Seat could not be freed.',
    'Platz konnte nicht freigegeben werden.',
    'No se pudo liberar la plaza.'
  ],
  [
    'Een keukenteam maken is Savour Pro',
    'Creating a kitchen team is Savour Pro',
    'Küchenteams erstellen ist Savour Pro',
    'Crear un equipo de cocina es Savour Pro'
  ],
  ['Bekijk Savour Pro', 'View Savour Pro', 'Savour Pro ansehen', 'Ver Savour Pro'],
  [
    "Onbeperkt recepten, AI die je kladjes en foto's leest, en keukenteams voor je team.",
    'Unlimited recipes, AI that reads your notes and photos, and kitchen teams for your team.',
    'Unbegrenzt Rezepte, KI, die deine Notizen und Fotos liest, und Küchenteams für dein Team.',
    'Recetas ilimitadas, IA que lee tus notas y fotos, y equipos de cocina para tu equipo.'
  ],
  ['Verbergen', 'Hide', 'Ausblenden', 'Ocultar'],
  ['Proefperiode tot', 'Trial until', 'Testphase bis', 'Prueba hasta'],
  [
    'Daarna blijft alles bewaard, maar is dit keukenteam niet te gebruiken tot je Savour Pro neemt.',
    'After that everything is kept, but this kitchen team cannot be used until you get Savour Pro.',
    'Danach bleibt alles gespeichert, aber dieses Küchenteam ist erst wieder nutzbar, wenn du Savour Pro nimmst.',
    'Después todo se conserva, pero este equipo de cocina no se puede usar hasta que contrates Savour Pro.'
  ],
  [
    'Daarna blijft alles bewaard, maar is dit keukenteam niet te gebruiken tot de eigenaar Savour Pro neemt.',
    'After that everything is kept, but this kitchen team cannot be used until the owner gets Savour Pro.',
    'Danach bleibt alles gespeichert, aber dieses Küchenteam ist erst wieder nutzbar, wenn der Eigentümer Savour Pro nimmt.',
    'Después todo se conserva, pero este equipo de cocina no se puede usar hasta que el propietario contrate Savour Pro.'
  ],
  [
    'Dit keukenteam staat op slot',
    'This kitchen team is locked',
    'Dieses Küchenteam ist gesperrt',
    'Este equipo de cocina está bloqueado'
  ],
  [
    'Een keukenteam werkt alleen met Savour Pro. Er is niets weg: alle recepten, mappen en leden blijven bewaard. Neem je Savour Pro, dan gaat het meteen weer open.',
    'A kitchen team only works with Savour Pro. Nothing is gone: all recipes, folders and members are kept. Get Savour Pro and it opens again right away.',
    'Ein Küchenteam funktioniert nur mit Savour Pro. Nichts ist verloren: Alle Rezepte, Ordner und Mitglieder bleiben gespeichert. Mit Savour Pro ist es sofort wieder offen.',
    'Un equipo de cocina solo funciona con Savour Pro. No se pierde nada: todas las recetas, carpetas y miembros se conservan. Con Savour Pro se vuelve a abrir al momento.'
  ],
  [
    'De eigenaar heeft geen Savour Pro meer. Er is niets weg: zodra de eigenaar weer Pro heeft, gaat dit keukenteam meteen weer open.',
    'The owner no longer has Savour Pro. Nothing is gone: as soon as the owner has Pro again, this kitchen team opens right away.',
    'Der Eigentümer hat kein Savour Pro mehr. Nichts ist verloren: Sobald der Eigentümer wieder Pro hat, ist dieses Küchenteam sofort wieder offen.',
    'El propietario ya no tiene Savour Pro. No se pierde nada: en cuanto vuelva a tener Pro, este equipo de cocina se abrirá de nuevo.'
  ],
  [
    'Een keukenteam blijft bewaard, maar is pas weer te gebruiken als de eigenaar Savour Pro heeft.',
    'A kitchen team is kept, but can only be used again once the owner has Savour Pro.',
    'Ein Küchenteam bleibt gespeichert, ist aber erst wieder nutzbar, wenn der Eigentümer Savour Pro hat.',
    'Un equipo de cocina se conserva, pero solo se puede volver a usar cuando el propietario tenga Savour Pro.'
  ],
  [
    'Een keukenteam werkt zolang de eigenaar Savour Pro heeft.',
    'A kitchen team works as long as the owner has Savour Pro.',
    'Ein Küchenteam funktioniert, solange der Eigentümer Savour Pro hat.',
    'Un equipo de cocina funciona mientras el propietario tenga Savour Pro.'
  ],
  [
    'Een keukenteam uit je proefperiode blijft bewaard, maar werkt daarna pas weer met Savour Pro.',
    'A kitchen team from your trial is kept, but after that only works with Savour Pro.',
    'Ein Küchenteam aus deiner Testphase bleibt gespeichert, funktioniert danach aber erst wieder mit Savour Pro.',
    'Un equipo de cocina de tu prueba se conserva, pero después solo funciona con Savour Pro.'
  ],
  [
    'Af en toe sturen we je nieuws over Savour op het e-mailadres van je account. Afmelden kan met één klik onderaan elke mail.',
    'We occasionally send news about Savour to your account email address. You can unsubscribe with one click at the bottom of every email.',
    'Gelegentlich senden wir dir Neuigkeiten zu Savour an die E-Mail-Adresse deines Kontos. Abmelden kannst du dich mit einem Klick unten in jeder Mail.',
    'De vez en cuando enviamos noticias sobre Savour al correo de tu cuenta. Puedes darte de baja con un clic al final de cada correo.'
  ],
  ['Welkom bekijken', 'View welcome', 'Willkommen ansehen', 'Ver bienvenida'],
  ['Terug naar welkom', 'Back to welcome', 'Zurück zum Willkommen', 'Volver a la bienvenida'],
  ['Sauzen', 'Sauces', 'Saucen', 'Salsas'],
  ['Patisserie', 'Pastry', 'Patisserie', 'Pastelería'],
  ['Kaart', 'Menu', 'Karte', 'Carta'],
  ['Voorbeeld', 'Example', 'Beispiel', 'Ejemplo'],
  ['Dit is een voorbeeld', 'This is an example', 'Das ist ein Beispiel', 'Esto es un ejemplo'],
  [
    'Zo ziet een receptenmap eruit. Hij verdwijnt zodra je je eigen map maakt.',
    'This is what a recipe folder looks like. It disappears as soon as you create your own.',
    'So sieht ein Rezeptordner aus. Er verschwindet, sobald du deinen eigenen anlegst.',
    'Así es una carpeta de recetas. Desaparece en cuanto creas la tuya.'
  ],
  ['Maak je eigen map', 'Create your own folder', 'Eigenen Ordner anlegen', 'Crea tu propia carpeta'],
  [
    'Orden recepten zoals jouw keuken werkt: per partie, menu of seizoen.',
    'Organise recipes the way your kitchen works: by section, menu or season.',
    'Ordne Rezepte so, wie deine Küche arbeitet: nach Posten, Menü oder Saison.',
    'Ordena las recetas como trabaja tu cocina: por partida, menú o temporada.'
  ],
  [
    'Zo werkt een keukenteam. Het verdwijnt zodra je je eigen team maakt of ergens lid van wordt.',
    'This is how a kitchen team works. It disappears as soon as you create your own team or join one.',
    'So funktioniert ein Küchenteam. Es verschwindet, sobald du dein eigenes Team erstellst oder einem beitrittst.',
    'Así funciona un equipo de cocina. Desaparece en cuanto creas tu equipo o te unes a uno.'
  ],
  [
    'Maak je eigen keukenteam',
    'Create your own kitchen team',
    'Eigenes Küchenteam erstellen',
    'Crea tu propio equipo de cocina'
  ],
  [
    'Eén receptenboek voor de hele brigade. Iedereen ziet elke wijziging meteen.',
    'One recipe book for the whole brigade. Everyone sees every change straight away.',
    'Ein Rezeptbuch für die ganze Brigade. Alle sehen jede Änderung sofort.',
    'Un recetario para toda la brigada. Todos ven cada cambio al momento.'
  ],
  ['Stagiair', 'Intern', 'Praktikant', 'Becario'],
  ['Hoi', 'Hi', 'Hallo', 'Hola'],
  [
    'Word, PDF of een foto van een kladje. Ook honderden tegelijk.',
    'Word, PDF or a photo of a handwritten note. Even hundreds at once.',
    'Word, PDF oder ein Foto einer Notiz. Auch Hunderte auf einmal.',
    'Word, PDF o una foto de una nota. Incluso cientos a la vez.'
  ],
  ['Orden ze in mappen', 'Organise them in folders', 'In Ordner sortieren', 'Ordénalas en carpetas'],
  [
    'Per partie, menu of seizoen, zoals jouw keuken werkt.',
    'By section, menu or season, the way your kitchen works.',
    'Nach Posten, Menü oder Saison, so wie deine Küche arbeitet.',
    'Por partida, menú o temporada, como trabaja tu cocina.'
  ],
  ['Deel met je brigade', 'Share with your brigade', 'Mit deiner Brigade teilen', 'Comparte con tu brigada'],
  [
    'Iedereen kookt van dezelfde versie, op de eigen telefoon.',
    'Everyone cooks from the same version, on their own phone.',
    'Alle kochen nach derselben Version, auf dem eigenen Handy.',
    'Todos cocinan con la misma versión, en su propio móvil.'
  ],
  ['Een receptenmap maken', 'Create a recipe folder', 'Rezeptordner anlegen', 'Crear una carpeta de recetas'],
  ['Je team uitnodigen', 'Invite your team', 'Dein Team einladen', 'Invitar a tu equipo'],
  ['1 recept gevonden', '1 recipe found', '1 Rezept gefunden', '1 receta encontrada'],
  ['Alles duidelijk gelezen', 'Everything read clearly', 'Alles klar gelesen', 'Todo leído con claridad'],
  [
    'Voorbeeldrecept. Zo ziet een recept er in Savour uit.',
    'Example recipe. This is what a recipe looks like in Savour.',
    'Beispielrezept. So sieht ein Rezept in Savour aus.',
    'Receta de ejemplo. Así se ve una receta en Savour.'
  ],
  [
    'Dit bestand kon niet worden geopend. Staat het in OneDrive of een andere cloudmap? Zet het dan eerst op deze computer.',
    'This file could not be opened. Is it in OneDrive or another cloud folder? Put it on this computer first.',
    'Diese Datei konnte nicht geöffnet werden. Liegt sie in OneDrive oder einem anderen Cloud-Ordner? Speichere sie zuerst auf diesem Computer.',
    'No se ha podido abrir este archivo. ¿Está en OneDrive o en otra carpeta en la nube? Guárdalo primero en este ordenador.'
  ],
  ['Meer omrekenen', 'More scaling options', 'Mehr umrechnen', 'Más opciones de escala'],
  ['Samenwerken met je team', 'Working with your team', 'Zusammenarbeiten mit deinem Team', 'Trabajar con tu equipo'],
  ['Factor', 'Factor', 'Faktor', 'Factor'],
  [
    'Dit kon niet worden omgerekend. Controleer wat je hebt ingevuld.',
    'This could not be converted. Check what you entered.',
    'Das konnte nicht umgerechnet werden. Prüfe deine Eingabe.',
    'No se ha podido convertir. Revisa lo que has introducido.'
  ],
  [
    'Ingrediënt koppelen aan recept',
    'Link ingredient to recipe',
    'Zutat mit Rezept verknüpfen',
    'Vincular ingrediente a receta'
  ],
  [
    'Kies het ingrediënt waar een eigen recept bij hoort, bijvoorbeeld een basissaus.',
    'Choose the ingredient that has its own recipe, such as a base sauce.',
    'Wähle die Zutat, zu der ein eigenes Rezept gehört, zum Beispiel eine Grundsauce.',
    'Elige el ingrediente que tiene su propia receta, por ejemplo una salsa base.'
  ],
  ['Koppeling weghalen', 'Remove link', 'Verknüpfung entfernen', 'Quitar vínculo'],
  ['Notitie', 'Note', 'Notiz', 'Nota'],
  ['＋ Notitie', '＋ Note', '＋ Notiz', '＋ Nota'],
  ['Wijzigen', 'Change', 'Ändern', 'Cambiar'],
  [
    'Bijv. bij meer dan 5 kg langer laten rusten',
    'E.g. rest longer above 5 kg',
    'Z. B. ab 5 kg länger ruhen lassen',
    'P. ej., reposar más a partir de 5 kg'
  ],
  [
    'Dit kan zodra de database is bijgewerkt.',
    'This will work once the database has been updated.',
    'Das geht, sobald die Datenbank aktualisiert ist.',
    'Esto funcionará cuando se actualice la base de datos.'
  ],
  [
    'Opslaan lukte niet; probeer het opnieuw',
    'Saving failed; please try again',
    'Speichern fehlgeschlagen; versuche es noch einmal',
    'No se ha podido guardar; inténtalo de nuevo'
  ],
  ['Met notities', 'With notes', 'Mit Notizen', 'Con notas'],
  ['Map printen', 'Print folder', 'Ordner drucken', 'Imprimir carpeta'],
  ['Savour Pro voor iedereen', 'Savour Pro for everyone', 'Savour Pro für alle', 'Savour Pro para todos'],
  [
    "Met Savour Zakelijk krijgt iedereen in je keuken Savour Pro: onbeperkt recepten, AI voor handgeschreven kladjes, eigen keukenteams en je logo op prints. Jij regelt het abonnement; je collega's betalen niets en houden hun eigen account.",
    'With Savour Business, everyone in your kitchen gets Savour Pro: unlimited recipes, AI for handwritten notes, their own kitchen teams and your logo on prints. You manage the plan; your colleagues pay nothing and keep their own account.',
    'Mit Savour Business bekommt jeder in deiner Küche Savour Pro: unbegrenzt Rezepte, KI für handgeschriebene Notizen, eigene Küchenteams und dein Logo auf Ausdrucken. Du verwaltest das Abo; deine Kollegen zahlen nichts und behalten ihr eigenes Konto.',
    'Con Savour Empresa, todos en tu cocina tienen Savour Pro: recetas ilimitadas, IA para notas escritas a mano, equipos de cocina propios y tu logo en las impresiones. Tú gestionas el plan; tus compañeros no pagan nada y conservan su propia cuenta.'
  ],
  ['Plekken beheren', 'Manage seats', 'Plätze verwalten', 'Gestionar plazas'],
  ['＋ Deel toevoegen', '＋ Add part', '＋ Teil hinzufügen', '＋ Añadir parte'],
  ['Deel toevoegen', 'Add part', 'Teil hinzufügen', 'Añadir parte'],
  [
    'Bestaat je recept uit meerdere delen, zoals deeg, vulling en saus? Voeg er zoveel toe als je wilt.',
    'Does your recipe have several parts, like dough, filling and sauce? Add as many as you like.',
    'Besteht dein Rezept aus mehreren Teilen, etwa Teig, Füllung und Sauce? Füge so viele hinzu, wie du möchtest.',
    '¿Tu receta tiene varias partes, como masa, relleno y salsa? Añade tantas como quieras.'
  ],
  [
    'Naam, bijv. deeg of saus',
    'Name, e.g. dough or sauce',
    'Name, z. B. Teig oder Sauce',
    'Nombre, p. ej. masa o salsa'
  ],
  ['Naam van dit deel', 'Name of this part', 'Name dieses Teils', 'Nombre de esta parte'],
  ['Deel verwijderen', 'Remove part', 'Teil entfernen', 'Quitar parte'],
  ['Eén ingrediënt per regel', 'One ingredient per line', 'Eine Zutat pro Zeile', 'Un ingrediente por línea'],
  ['Eén stap per regel', 'One step per line', 'Ein Schritt pro Zeile', 'Un paso por línea'],
  ['Receptenmap toevoegen', 'Add recipe folder', 'Rezeptordner hinzufügen', 'Añadir carpeta de recetas'],
  ['Eigen factor', 'Custom factor', 'Eigener Faktor', 'Factor propio'],
  [
    'Met hoeveel wil je het recept vermenigvuldigen? Bijvoorbeeld 0,1 of 2,5.',
    'What should the recipe be multiplied by? For example 0.1 or 2.5.',
    'Womit möchtest du das Rezept multiplizieren? Zum Beispiel 0,1 oder 2,5.',
    '¿Por cuánto quieres multiplicar la receta? Por ejemplo, 0,1 o 2,5.'
  ],
  [
    'Vul een getal in tussen 0,01 en 1000.',
    'Enter a number between 0.01 and 1000.',
    'Gib eine Zahl zwischen 0,01 und 1000 ein.',
    'Introduce un número entre 0,01 y 1000.'
  ],
  ['Eigen factor ×', 'Custom factor ×', 'Eigener Faktor ×', 'Factor propio ×'],
  ['Ik heb', 'I have', 'Ich habe', 'Tengo'],
  ['Ingrediënt', 'Ingredient', 'Zutat', 'Ingrediente'],

  ['Kleiner', 'Smaller', 'Kleiner', 'Más pequeño'],
  ['Groter', 'Larger', 'Größer', 'Más grande'],
  ['Tekstgrootte', 'Text size', 'Textgröße', 'Tamaño del texto'],
  [
    'Eén receptenboek voor de hele brigade.',
    'One recipe book for the whole brigade.',
    'Ein Rezeptbuch für die ganze Brigade.',
    'Un recetario para toda la brigada.'
  ],
  [
    'Eén receptenboek voor je hele brigade',
    'One recipe book for your whole brigade',
    'Ein Rezeptbuch für deine ganze Brigade',
    'Un recetario para toda tu brigada'
  ],
  ['Koks uitnodigen', 'Invite cooks', 'Köche einladen', 'Invitar cocineros'],
  ['Brigade beheren ›', 'Manage brigade ›', 'Brigade verwalten ›', 'Gestionar brigada ›'],
  ['Brigade bekijken ›', 'View brigade ›', 'Brigade ansehen ›', 'Ver brigada ›'],
  ['Brigade', 'Brigade', 'Brigade', 'Brigada'],
  [
    'Iedereen ziet direct elke wijziging',
    'Everyone sees every change straight away',
    'Alle sehen jede Änderung sofort',
    'Todos ven cada cambio al instante'
  ],
  ['Bijv. per partie of menu', 'E.g. by section or menu', 'Z. B. nach Posten oder Menü', 'P. ej. por partida o menú'],
  ['Net bijgewerkt', 'Just updated', 'Gerade aktualisiert', 'Actualizado hace poco'],
  ['Nog niets bijgewerkt.', 'Nothing updated yet.', 'Noch nichts aktualisiert.', 'Aún no hay cambios.'],
  ['Nieuw keukenteam', 'New kitchen team', 'Neues Küchenteam', 'Nuevo equipo de cocina'],
  [
    'Geen losse prints of oude versies op de pass. Iedereen kookt van hetzelfde recept, op elk apparaat.',
    'No loose printouts or old versions on the pass. Everyone cooks from the same recipe, on every device.',
    'Keine losen Ausdrucke oder alten Versionen am Pass. Alle kochen nach demselben Rezept, auf jedem Gerät.',
    'Sin copias sueltas ni versiones antiguas en el pase. Todos cocinan con la misma receta, en cualquier dispositivo.'
  ],
  ['Geef je keuken een naam', 'Name your kitchen', 'Gib deiner Küche einen Namen', 'Ponle nombre a tu cocina'],
  ['Nodig je koks uit', 'Invite your cooks', 'Lade deine Köche ein', 'Invita a tus cocineros'],
  [
    'Met hun e-mailadres, direct hierna.',
    'With their email address, right after this.',
    'Mit ihrer E-Mail-Adresse, direkt danach.',
    'Con su correo electrónico, justo después.'
  ],
  ['Zet je recepten erin', 'Add your recipes', 'Füge deine Rezepte hinzu', 'Añade tus recetas'],
  [
    'Uit je eigen recepten of importeer een hele map.',
    'From your own recipes, or import a whole folder.',
    'Aus deinen eigenen Rezepten oder importiere einen ganzen Ordner.',
    'De tus propias recetas o importa una carpeta entera.'
  ],
  [
    'Bijv. de naam van je restaurant',
    'E.g. the name of your restaurant',
    'Z. B. der Name deines Restaurants',
    'P. ej. el nombre de tu restaurante'
  ],
  [
    'Recepten in het keukenteam blijven van de keuken, ook als een kok vertrekt.',
    'Recipes in the kitchen team stay with the kitchen, even when a cook leaves.',
    'Rezepte im Küchenteam bleiben bei der Küche, auch wenn ein Koch geht.',
    'Las recetas del equipo se quedan en la cocina, aunque un cocinero se vaya.'
  ],
  ['Wat mag diegene?', 'What can they do?', 'Was darf die Person?', '¿Qué puede hacer?'],
  [
    'Recepten bekijken, printen en omrekenen',
    'View, print and scale recipes',
    'Rezepte ansehen, drucken und umrechnen',
    'Ver, imprimir y escalar recetas'
  ],
  [
    'Recepten en mappen toevoegen en aanpassen',
    'Add and edit recipes and folders',
    'Rezepte und Ordner hinzufügen und bearbeiten',
    'Añadir y editar recetas y carpetas'
  ],
  ['Uitnodigen', 'Invite', 'Einladen', 'Invitar'],
  [
    'Heeft diegene al een Savour-account, dan zit hij of zij er direct in. Zo niet, dan stuur je een uitnodiging per e-mail.',
    'If they already have a Savour account, they are in straight away. If not, you send an invitation by email.',
    'Hat die Person schon ein Savour-Konto, ist sie sofort dabei. Wenn nicht, schickst du eine Einladung per E-Mail.',
    'Si ya tiene una cuenta de Savour, entra directamente. Si no, le envías una invitación por correo.'
  ],
  [
    'Of deel de uitnodigingslink',
    'Or share the invitation link',
    'Oder teile den Einladungslink',
    'O comparte el enlace de invitación'
  ],
  [
    'Bijvoorbeeld via WhatsApp naar een telefoonnummer. Na het aanmaken van een account kun je de rechten aanpassen.',
    'For example via WhatsApp to a phone number. Once they have an account you can change their rights.',
    'Zum Beispiel per WhatsApp an eine Telefonnummer. Sobald ein Konto besteht, kannst du die Rechte ändern.',
    'Por ejemplo por WhatsApp a un número de teléfono. Cuando tenga cuenta, puedes cambiar sus permisos.'
  ],
  ['zojuist', 'just now', 'gerade eben', 'ahora mismo'],
  ['gisteren', 'yesterday', 'gestern', 'ayer'],
  ['Keukenteam toevoegen', 'Add kitchen team', 'Küchenteam hinzufügen', 'Añadir equipo de cocina'],
  [
    'Je eigen mappen zie alleen jij. Wil je recepten delen met je keukenteam, gebruik dan een keukenteam.',
    'Only you see your own folders. To share recipes with your kitchen team, use a kitchen team.',
    'Deine eigenen Ordner siehst nur du. Willst du Rezepte mit deinem Küchenteam teilen, nutze ein Küchenteam.',
    'Tus propias carpetas solo las ves tú. Para compartir recetas con tu equipo, usa un equipo de cocina.'
  ],
  ['Keukenteam', 'Kitchen team', 'Küchenteam', 'Equipo de cocina'],
  ['＋ Teamlid uitnodigen', '＋ Invite team member', '＋ Teammitglied einladen', '＋ Invitar a un miembro'],
  [
    'Je team heeft geen Pro meer via dit abonnement. Je eigen recepten en dit keukenteam blijven gewoon staan.',
    'Your team no longer has Pro through this plan. Your own recipes and this kitchen team stay as they are.',
    'Dein Team hat über dieses Abo kein Pro mehr. Deine eigenen Rezepte und dieses Küchenteam bleiben bestehen.',
    'Tu equipo ya no tiene Pro con este plan. Tus recetas y este equipo de cocina se mantienen.'
  ],
  [
    'Savour Zakelijk opnieuw nemen',
    'Take Savour Business again',
    'Savour Business erneut abschließen',
    'Volver a contratar Savour Empresa'
  ],
  ['Savour Zakelijk kiezen', 'Choose Savour Business', 'Savour Business wählen', 'Elegir Savour Empresa'],
  [
    'Jij hebt Savour Pro. Met Savour Zakelijk 5, 10 of 25 krijgt iedereen in dit keukenteam Savour Pro: onbeperkt recepten en AI voor kladjes.',
    'You have Savour Pro. With Savour Business 5, 10 or 25 everyone in this kitchen team gets Savour Pro: unlimited recipes and AI for notes.',
    'Du hast Savour Pro. Mit Savour Business 5, 10 oder 25 bekommt jeder in diesem Küchenteam Savour Pro: unbegrenzt Rezepte und KI für Notizen.',
    'Tienes Savour Pro. Con Savour Empresa 5, 10 o 25 todos en este equipo de cocina tienen Savour Pro: recetas ilimitadas e IA para notas.'
  ],
  [
    'Met Savour Zakelijk 5, 10 of 25 krijgt iedereen in dit keukenteam Savour Pro: onbeperkt recepten en AI voor kladjes.',
    'With Savour Business 5, 10 or 25 everyone in this kitchen team gets Savour Pro: unlimited recipes and AI for notes.',
    'Mit Savour Business 5, 10 oder 25 bekommt jeder in diesem Küchenteam Savour Pro: unbegrenzt Rezepte und KI für Notizen.',
    'Con Savour Empresa 5, 10 o 25 todos en este equipo de cocina tienen Savour Pro: recetas ilimitadas e IA para notas.'
  ],
  [
    'Alle recepten en mappen van dit keukenteam worden voor iedereen verwijderd. Je persoonlijke recepten blijven behouden.',
    'All recipes and folders of this kitchen team are deleted for everyone. Your personal recipes are kept.',
    'Alle Rezepte und Ordner dieses Küchenteams werden für alle gelöscht. Deine persönlichen Rezepte bleiben erhalten.',
    'Todas las recetas y carpetas de este equipo de cocina se eliminan para todos. Tus recetas personales se conservan.'
  ],
  [
    'Je abonnement Savour Zakelijk wordt losgekoppeld en de Pro-plekken komen vrij. Je kunt het daarna aan een ander of nieuw keukenteam koppelen.',
    'Your Savour Business plan is unlinked and the Pro seats become free. You can then link it to another or a new kitchen team.',
    'Dein Abo Savour Business wird getrennt und die Pro-Plätze werden frei. Danach kannst du es mit einem anderen oder neuen Küchenteam verknüpfen.',
    'Tu plan Savour Empresa se desvincula y las plazas Pro quedan libres. Después puedes vincularlo a otro equipo de cocina o a uno nuevo.'
  ],
  [
    'Savour Zakelijk hoort bij één keukenteam. Wil je ook hier Pro voor iedereen, neem dan een tweede abonnement of verwijder eerst dat keukenteam.',
    'A Savour Business plan belongs to one kitchen team. Want Pro for everyone here too? Take a second plan, or delete that kitchen team first.',
    'Savour Business gehört zu einem Küchenteam. Möchtest du auch hier Pro für alle, nimm ein zweites Abo oder lösche zuerst das andere Küchenteam.',
    'Savour Empresa pertenece a un solo equipo de cocina. ¿Quieres Pro para todos aquí también? Contrata un segundo plan o elimina primero ese equipo.'
  ],
  [
    'Je abonnement Savour Zakelijk hoort al bij een ander keukenteam',
    'Your Savour Business plan already belongs to another kitchen team',
    'Dein Abo Savour Business gehört schon zu einem anderen Küchenteam',
    'Tu plan Savour Empresa ya pertenece a otro equipo de cocina'
  ],
  [
    'Nog geen keukenteam. Maak er een met “Keukenteam maken”, of word lid via een uitnodiging.',
    'No kitchen team yet. Create one with “Create kitchen team”, or join through an invitation.',
    'Noch kein Küchenteam. Erstelle eines mit „Küchenteam erstellen“ oder tritt über eine Einladung bei.',
    'Aún no hay equipo de cocina. Crea uno con «Crear equipo de cocina» o únete con una invitación.'
  ],
  [
    'Geen recepten voor deze selectie.',
    'No recipes for this selection.',
    'Keine Rezepte für diese Auswahl.',
    'No hay recetas para esta selección.'
  ],
  [
    'Nog geen recepten in dit keukenteam. Voeg ze toe met “Recept toevoegen”.',
    'No recipes in this kitchen team yet. Add them with “Add recipe”.',
    'Noch keine Rezepte in diesem Küchenteam. Füge sie mit „Rezept hinzufügen“ hinzu.',
    'Aún no hay recetas en este equipo de cocina. Añádelas con «Añadir receta».'
  ],
  [
    'Nog geen recepten in dit keukenteam.',
    'No recipes in this kitchen team yet.',
    'Noch keine Rezepte in diesem Küchenteam.',
    'Aún no hay recetas en este equipo de cocina.'
  ],
  ['Pro-plek vrijgeven', 'Release Pro seat', 'Pro-Platz freigeben', 'Liberar plaza Pro'],
  ['Pro geven', 'Give Pro', 'Pro geben', 'Dar Pro'],
  ['Pro voor je hele team', 'Pro for your whole team', 'Pro für dein ganzes Team', 'Pro para todo tu equipo'],
  [
    'Met Savour Zakelijk 5, 10 of 25 heeft iedereen in dit keukenteam Savour Pro: onbeperkt recepten en AI voor kladjes.',
    'With Savour Business 5, 10 or 25 everyone in this kitchen team has Savour Pro: unlimited recipes and AI for notes.',
    'Mit Savour Business 5, 10 oder 25 hat jeder in diesem Küchenteam Savour Pro: unbegrenzt Rezepte und KI für Notizen.',
    'Con Savour Empresa 5, 10 o 25 todos en este equipo de cocina tienen Savour Pro: recetas ilimitadas e IA para notas.'
  ],
  ['Bekijk Team', 'View Team', 'Team ansehen', 'Ver Equipo'],
  ['Keukenteam verlaten', 'Leave kitchen team', 'Küchenteam verlassen', 'Salir del equipo de cocina'],
  [
    'De eigenaar beheert het keukenteam en het team. Een sous-chef met Savour Pro voegt recepten en mappen toe en bewerkt ze. Een kok bekijkt, print en rekent om. Recepten in het keukenteam blijven van het keukenteam, ook als iemand vertrekt.',
    'The owner manages the kitchen team and the team. A sous-chef with Savour Pro adds and edits recipes and folders. A cook views, prints and scales. Recipes in the kitchen team stay with the kitchen team, even when someone leaves.',
    'Der Inhaber verwaltet das Küchenteam und das Team. Ein Sous-Chef mit Savour Pro fügt Rezepte und Ordner hinzu und bearbeitet sie. Ein Koch sieht an, druckt und rechnet um. Rezepte im Küchenteam bleiben beim Küchenteam, auch wenn jemand geht.',
    'El propietario gestiona el equipo de cocina y el equipo. Un segundo de cocina con Savour Pro añade y edita recetas y carpetas. Un cocinero consulta, imprime y escala. Las recetas del equipo de cocina se quedan en el equipo, aunque alguien se vaya.'
  ],
  ['Sous-chef', 'Sous-chef', 'Sous-Chef', 'Segundo de cocina'],
  ['Kok', 'Cook', 'Koch', 'Cocinero'],
  ['Foto', 'Photo', 'Foto', 'Foto'],
  [
    'Staat bovenaan het keukenteam.',
    'Shown at the top of the kitchen team.',
    'Steht oben im Küchenteam.',
    'Aparece arriba en el equipo de cocina.'
  ],
  ['Uitnodigingslink', 'Invitation link', 'Einladungslink', 'Enlace de invitación'],
  [
    'Het logo van je zaak bovenaan elke print, voor het hele team.',
    'Your restaurant’s logo at the top of every print, for the whole team.',
    'Das Logo deines Betriebs oben auf jedem Ausdruck, für die ganze Brigade.',
    'El logo de tu negocio arriba en cada impresión, para toda el equipo.'
  ],
  ['Logo instellen', 'Set logo', 'Logo festlegen', 'Configurar logo'],
  [
    'Alle recepten en mappen van dit keukenteam worden voor iedereen verwijderd.',
    'All recipes and folders of this kitchen team are deleted for everyone.',
    'Alle Rezepte und Ordner dieses Küchenteams werden für alle gelöscht.',
    'Todas las recetas y carpetas de este equipo de cocina se eliminan para todos.'
  ],
  ['Naar het team', 'Go to the team', 'Zum Team', 'Ir a el equipo'],
  [
    'Koppel je abonnement Savour Zakelijk aan een keukenteam. Dan beheer je daar je team en geef je Pro.',
    'Link your Savour Business plan to a kitchen team. Then you manage your team and give Pro there.',
    'Verknüpfe dein Abo Savour Business mit einem Küchenteam. Dort verwaltest du dann dein Team und vergibst Pro.',
    'Vincula tu plan Savour Empresa a un equipo de cocina. Allí gestionas tu equipo y das Pro.'
  ],
  [
    'Koppel het aan dit keukenteam, dan krijgt je team hier Pro.',
    'Link it to this kitchen team and your team gets Pro here.',
    'Verknüpfe es mit diesem Küchenteam, dann bekommt dein Team hier Pro.',
    'Vincúlalo a este equipo de cocina y tu equipo tendrá Pro aquí.'
  ],
  [
    'Recept verwijderd uit het keukenteam',
    'Recipe deleted from the kitchen team',
    'Rezept aus dem Küchenteam gelöscht',
    'Receta eliminada del equipo de cocina'
  ],
  ['Verwijderd uit het team', 'Removed from the team', 'Aus dem Team entfernt', 'Eliminado de el equipo'],
  [
    'Lid kon niet worden verwijderd',
    'Member could not be removed',
    'Mitglied konnte nicht entfernt werden',
    'No se pudo eliminar al miembro'
  ],
  [
    'Recept kon niet aan het keukenteam worden toegevoegd',
    'Recipe could not be added to the kitchen team',
    'Rezept konnte nicht zum Küchenteam hinzugefügt werden',
    'No se pudo añadir la receta al equipo de cocina'
  ],
  [
    'Je hebt geen rechten om dit recept te verwijderen',
    'You are not allowed to delete this recipe',
    'Du darfst dieses Rezept nicht löschen',
    'No tienes permiso para eliminar esta receta'
  ],
  [
    'Alle Pro-plekken zijn bezet',
    'All Pro seats are taken',
    'Alle Pro-Plätze sind belegt',
    'Todas las plazas Pro están ocupadas'
  ],
  ['Pro geven lukte niet', 'Could not give Pro', 'Pro konnte nicht vergeben werden', 'No se pudo dar Pro'],
  ['Vrijgeven lukte niet', 'Could not release', 'Freigeben fehlgeschlagen', 'No se pudo liberar'],
  ['Koppelen lukte niet', 'Could not link', 'Verknüpfen fehlgeschlagen', 'No se pudo vincular'],
  [
    'Je abonnement Savour Zakelijk hoort nu bij dit keukenteam',
    'Your Savour Business plan now belongs to this kitchen team',
    'Dein Abo Savour Business gehört jetzt zu diesem Küchenteam',
    'Tu plan Savour Empresa ahora pertenece a este equipo de cocina'
  ],
  [
    'Een keukenteam maken kan met Savour Pro',
    'Creating a kitchen team is part of Savour Pro',
    'Ein Küchenteam erstellen ist Teil von Savour Pro',
    'Crear un equipo de cocina es parte de Savour Pro'
  ],
  [
    'Keukenteam kon niet worden aangemaakt',
    'Kitchen team could not be created',
    'Küchenteam konnte nicht erstellt werden',
    'No se pudo crear el equipo de cocina'
  ],
  [
    'Bevestig eerst je e-mailadres',
    'Confirm your email address first',
    'Bestätige zuerst deine E-Mail-Adresse',
    'Confirma primero tu correo electrónico'
  ],
  [
    'We hebben je een e-mail gestuurd met een link om je account te bevestigen. Kijk ook in je spam. Geen mail gekregen? Dan sturen we een nieuwe.',
    "We sent you an email with a link to confirm your account. Check your spam folder too. No email? We'll send a new one.",
    'Wir haben dir eine E-Mail mit einem Link zur Bestätigung deines Kontos geschickt. Sieh auch im Spam nach. Keine E-Mail bekommen? Dann schicken wir eine neue.',
    'Te hemos enviado un correo con un enlace para confirmar tu cuenta. Revisa también el spam. ¿No te ha llegado? Te enviamos uno nuevo.'
  ],
  [
    'Nieuwe bevestigingsmail sturen',
    'Send a new confirmation email',
    'Neue Bestätigungs-E-Mail senden',
    'Enviar un nuevo correo de confirmación'
  ],
  [
    'Er zijn tijdelijk te veel e-mails aangevraagd. Probeer het later opnieuw.',
    'Too many emails have been requested for now. Please try again later.',
    'Es wurden vorübergehend zu viele E-Mails angefordert. Versuche es später erneut.',
    'Se han solicitado demasiados correos por ahora. Inténtalo más tarde.'
  ],
  [
    'De bevestigingsmail kon niet worden verstuurd. Probeer het later opnieuw.',
    'The confirmation email could not be sent. Please try again later.',
    'Die Bestätigungs-E-Mail konnte nicht gesendet werden. Versuche es später erneut.',
    'No se pudo enviar el correo de confirmación. Inténtalo más tarde.'
  ],
  [
    'Nieuwe bevestigingsmail verstuurd. Kijk ook in je spam.',
    'New confirmation email sent. Check your spam folder too.',
    'Neue Bestätigungs-E-Mail gesendet. Sieh auch im Spam nach.',
    'Nuevo correo de confirmación enviado. Revisa también el spam.'
  ],
  [
    'E-mailadres of wachtwoord klopt niet.',
    'Email address or password is incorrect.',
    'E-Mail-Adresse oder Passwort ist falsch.',
    'El correo o la contraseña no son correctos.'
  ],
  [
    'Dit e-mailadres heeft al een account. Log in of kies "Wachtwoord vergeten?".',
    'This email address already has an account. Log in or choose "Forgot password?".',
    'Diese E-Mail-Adresse hat bereits ein Konto. Melde dich an oder wähle „Passwort vergessen?“.',
    'Este correo ya tiene una cuenta. Inicia sesión o elige «¿Has olvidado tu contraseña?».'
  ],
  ['Probleem melden', 'Report a problem', 'Problem melden', 'Informar de un problema'],
  [
    'Webpagina of andere recepten-app',
    'Web page or another recipe app',
    'Webseite oder andere Rezept-App',
    'Página web u otra app de recetas'
  ],
  [
    'Plak de link van een recept op een website, of zet je recepten over uit een andere app: Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat en meer. Maak in die app een export en kies het bestand bij "Uit een andere recepten-app".',
    'Paste the link to a recipe on a website, or move your recipes over from another app: Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat and more. Make an export in that app and choose the file under "From another recipe app".',
    'Füge den Link zu einem Rezept auf einer Website ein oder übertrage deine Rezepte aus einer anderen App: Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat und mehr. Erstelle in dieser App einen Export und wähle die Datei unter „Aus einer anderen Rezept-App“.',
    'Pega el enlace de una receta en una web o pasa tus recetas desde otra app: Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat y más. Haz una exportación en esa app y elige el archivo en «Desde otra app de recetas».'
  ],
  ['niet omgerekend', 'not scaled', 'nicht umgerechnet', 'sin convertir'],
  ['porties', 'servings', 'Portionen', 'raciones'],
  ['Notities', 'Notes', 'Notizen', 'Notas'],
  ['Licht of donker', 'Light or dark', 'Hell oder dunkel', 'Claro u oscuro'],
  ['Bron: webpagina', 'Source: web page', 'Quelle: Webseite', 'Fuente: página web'],
  [
    'Plak eerst de link van een recept.',
    'Paste the link to a recipe first.',
    'Füge zuerst den Link zu einem Rezept ein.',
    'Pega primero el enlace de una receta.'
  ],
  [
    'In de demo kun je geen webpagina importeren. Maak een gratis account.',
    "You can't import a web page in the demo. Create a free account.",
    'In der Demo kannst du keine Webseite importieren. Erstelle ein kostenloses Konto.',
    'En la demo no puedes importar una página web. Crea una cuenta gratuita.'
  ],
  ['Webpagina wordt gelezen…', 'Reading the web page…', 'Webseite wird gelesen…', 'Leyendo la página web…'],
  ['recept(en) gevonden op', 'recipe(s) found on', 'Rezept(e) gefunden auf', 'receta(s) encontrada(s) en'],
  [
    'Deze pagina kon niet worden gelezen.',
    'This page could not be read.',
    'Diese Seite konnte nicht gelesen werden.',
    'No se pudo leer esta página.'
  ],
  [
    'Op deze pagina is geen recept gevonden.',
    'No recipe was found on this page.',
    'Auf dieser Seite wurde kein Rezept gefunden.',
    'No se encontró ninguna receta en esta página.'
  ],
  [
    'Log in om een recept van een website te importeren.',
    'Log in to import a recipe from a website.',
    'Melde dich an, um ein Rezept von einer Website zu importieren.',
    'Inicia sesión para importar una receta de una web.'
  ],
  [
    'In deze export zijn geen recepten gevonden.',
    'No recipes were found in this export.',
    'In diesem Export wurden keine Rezepte gefunden.',
    'No se encontraron recetas en esta exportación.'
  ],
  [
    'In dit bestand zijn geen recepten gevonden.',
    'No recipes were found in this file.',
    'In dieser Datei wurden keine Rezepte gefunden.',
    'No se encontraron recetas en este archivo.'
  ],
  ['Webpagina (link)', 'Web page (link)', 'Webseite (Link)', 'Página web (enlace)'],
  [
    'Plak de link van een recept op een website. Savour haalt het recept eruit.',
    'Paste the link to a recipe on a website. Savour pulls out the recipe.',
    'Füge den Link zu einem Rezept auf einer Website ein. Savour holt das Rezept heraus.',
    'Pega el enlace de una receta en una web. Savour extrae la receta.'
  ],
  [
    'Uit een andere recepten-app',
    'From another recipe app',
    'Aus einer anderen Rezept-App',
    'Desde otra app de recetas'
  ],
  [
    'Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat en meer.',
    'Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat and more.',
    'Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat und mehr.',
    'Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat y más.'
  ],
  [
    'Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat en andere exports.',
    'Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat and other exports.',
    'Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat und andere Exporte.',
    'Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat y otras exportaciones.'
  ],
  ['Link naar het recept', 'Link to the recipe', 'Link zum Rezept', 'Enlace a la receta'],
  [
    'Andere recepten-app kiezen',
    'Choose export from another app',
    'Export einer anderen App wählen',
    'Elegir exportación de otra app'
  ],
  [
    'Bron: Andere recepten-app',
    'Source: another recipe app',
    'Quelle: andere Rezept-App',
    'Fuente: otra app de recetas'
  ],
  [
    'Deze website laat Savour de pagina niet ophalen. Kopieer de tekst van het recept en kies "Tekst invoeren".',
    'This website doesn\'t let Savour fetch the page. Copy the recipe text and choose "Enter text".',
    'Diese Website lässt Savour die Seite nicht abrufen. Kopiere den Rezepttext und wähle „Text eingeben“.',
    'Esta web no permite que Savour cargue la página. Copia el texto de la receta y elige «Introducir texto».'
  ],
  [
    'De website reageerde niet op tijd.',
    'The website did not respond in time.',
    'Die Website hat nicht rechtzeitig geantwortet.',
    'La web no respondió a tiempo.'
  ],
  [
    'De website kon niet worden geopend.',
    'The website could not be opened.',
    'Die Website konnte nicht geöffnet werden.',
    'No se pudo abrir la web.'
  ],
  [
    'Deze website is niet gevonden.',
    'This website was not found.',
    'Diese Website wurde nicht gefunden.',
    'No se encontró esta web.'
  ],
  [
    'Dit is geen geldige link.',
    'This is not a valid link.',
    'Das ist kein gültiger Link.',
    'Este enlace no es válido.'
  ],
  [
    'Deze link kan niet worden geopend.',
    'This link cannot be opened.',
    'Dieser Link kann nicht geöffnet werden.',
    'Este enlace no se puede abrir.'
  ],
  ['Vul een link in.', 'Enter a link.', 'Gib einen Link ein.', 'Introduce un enlace.'],
  [
    'Dit e-mailadres heeft al een account',
    'This email address already has an account',
    'Diese E-Mail-Adresse hat bereits ein Konto',
    'Este correo ya tiene una cuenta'
  ],
  [
    'Er is geen nieuwe bevestigingsmail verstuurd. Log in met dit e-mailadres, of kies "Wachtwoord vergeten?" als je het wachtwoord niet meer weet.',
    'No new confirmation email was sent. Log in with this email address, or choose "Forgot password?" if you no longer know the password.',
    'Es wurde keine neue Bestätigungs-E-Mail gesendet. Melde dich mit dieser E-Mail-Adresse an oder wähle „Passwort vergessen?“, wenn du das Passwort nicht mehr weißt.',
    'No se ha enviado ningún correo de confirmación nuevo. Inicia sesión con este correo o elige «¿Has olvidado tu contraseña?» si ya no la recuerdas.'
  ],
  [
    'Deze link werkt niet meer',
    'This link no longer works',
    'Dieser Link funktioniert nicht mehr',
    'Este enlace ya no funciona'
  ],
  [
    'Een link uit een e-mail werkt één keer en maar een uur. Vroeg je meerdere keren een nieuwe aan, dan werkt alleen de nieuwste. Vraag hieronder een nieuwe link aan en gebruik de nieuwste mail.',
    'A link from an email works once and only for an hour. If you requested a new one several times, only the newest works. Request a new link below and use the newest email.',
    'Ein Link aus einer E-Mail funktioniert einmal und nur eine Stunde. Hast du mehrmals einen neuen angefordert, funktioniert nur der neueste. Fordere unten einen neuen Link an und nutze die neueste E-Mail.',
    'Un enlace de un correo funciona una vez y solo durante una hora. Si pediste uno nuevo varias veces, solo funciona el más reciente. Pide un enlace nuevo abajo y usa el correo más reciente.'
  ],
  ['Nieuwe link aanvragen', 'Request a new link', 'Neuen Link anfordern', 'Pedir un enlace nuevo'],
  ['Nieuw wachtwoord instellen', 'Set a new password', 'Neues Passwort festlegen', 'Establecer una contraseña nueva'],
  [
    'Klik op Doorgaan om een nieuw wachtwoord voor je Savour-account te kiezen.',
    'Click Continue to choose a new password for your Savour account.',
    'Klicke auf Weiter, um ein neues Passwort für dein Savour-Konto zu wählen.',
    'Haz clic en Continuar para elegir una contraseña nueva para tu cuenta de Savour.'
  ],
  [
    'Klik op Doorgaan om je account te bevestigen en in te loggen.',
    'Click Continue to confirm your account and log in.',
    'Klicke auf Weiter, um dein Konto zu bestätigen und dich anzumelden.',
    'Haz clic en Continuar para confirmar tu cuenta e iniciar sesión.'
  ],
  [
    'Je receptenboek is nog leeg',
    'Your recipe book is still empty',
    'Dein Rezeptbuch ist noch leer',
    'Tu recetario aún está vacío'
  ],
  ['Recepten importeren', 'Import recipes', 'Rezepte importieren', 'Importar recetas'],
  [
    'Deze link staat uit. Kies hoelang hij moet werken om hem weer aan te zetten.',
    'This link is off. Choose how long it should work to turn it back on.',
    'Dieser Link ist aus. Wähle, wie lange er funktionieren soll, um ihn wieder einzuschalten.',
    'Este enlace está desactivado. Elige cuánto tiempo debe funcionar para volver a activarlo.'
  ],
  [
    'De link werkt onbeperkt, tot je hem uitzet.',
    'The link works indefinitely, until you turn it off.',
    'Der Link funktioniert unbegrenzt, bis du ihn ausschaltest.',
    'El enlace funciona sin límite, hasta que lo desactives.'
  ],
  ['De link werkt tot', 'The link works until', 'Der Link funktioniert bis', 'El enlace funciona hasta'],
  ['Link werkt', 'Link works', 'Link funktioniert', 'El enlace funciona'],
  ['Link uitzetten', 'Turn link off', 'Link ausschalten', 'Desactivar enlace'],
  [
    'De link kon niet worden aangepast',
    'The link could not be changed',
    'Der Link konnte nicht geändert werden',
    'No se pudo cambiar el enlace'
  ],
  ['De link werkt weer', 'The link works again', 'Der Link funktioniert wieder', 'El enlace vuelve a funcionar'],
  [
    'De link staat uit: niemand kan het recept nog openen',
    'The link is off: nobody can open the recipe any more',
    'Der Link ist aus: niemand kann das Rezept mehr öffnen',
    'El enlace está desactivado: nadie puede abrir ya la receta'
  ],
  [
    'Deze link staat uit. Kies eerst hoelang hij moet werken.',
    'This link is off. First choose how long it should work.',
    'Dieser Link ist aus. Wähle zuerst, wie lange er funktionieren soll.',
    'Este enlace está desactivado. Elige primero cuánto tiempo debe funcionar.'
  ],
  ['1 dag', '1 day', '1 Tag', '1 día'],
  ['1 week', '1 week', '1 Woche', '1 semana'],
  [
    'Dit recept wordt niet meer gedeeld',
    'This recipe is no longer shared',
    'Dieses Rezept wird nicht mehr geteilt',
    'Esta receta ya no se comparte'
  ],
  [
    'De maker heeft de link uitgezet, of de tijd waarin de link werkte is voorbij. Vraag de maker om een nieuwe link.',
    'The maker turned the link off, or the time the link worked has passed. Ask the maker for a new link.',
    'Der Ersteller hat den Link ausgeschaltet, oder die Zeit, in der er funktionierte, ist vorbei. Bitte den Ersteller um einen neuen Link.',
    'El autor ha desactivado el enlace o ha pasado el tiempo en que funcionaba. Pide al autor un enlace nuevo.'
  ],
  [
    'Stuur je persoonlijke link naar een collega. Maakt die een account aan, bevestigt die het e-mailadres en logt die in, dan krijg jij 14 dagen Savour Pro cadeau.',
    'Send your personal link to a colleague. Once they create an account, confirm their email address and log in, you get 14 days of Savour Pro free.',
    'Schick deinen persönlichen Link an einen Kollegen. Sobald er ein Konto erstellt, seine E-Mail-Adresse bestätigt und sich anmeldet, bekommst du 14 Tage Savour Pro geschenkt.',
    'Envía tu enlace personal a un compañero. Cuando cree una cuenta, confirme su correo y inicie sesión, recibes 14 días de Savour Pro gratis.'
  ],
  [
    'Nodig een collega uit en krijg 14 dagen Savour Pro cadeau, of zet Savour als app op je beginscherm.',
    'Invite a colleague and get 14 days of Savour Pro free, or put Savour on your home screen as an app.',
    'Lade einen Kollegen ein und bekomme 14 Tage Savour Pro geschenkt, oder lege Savour als App auf deinen Startbildschirm.',
    'Invita a un compañero y recibe 14 días de Savour Pro gratis, o pon Savour como app en tu pantalla de inicio.'
  ],
  [
    '14 dagen Savour Pro cadeau',
    '14 days of Savour Pro free',
    '14 Tage Savour Pro geschenkt',
    '14 días de Savour Pro gratis'
  ],
  [
    'Een collega heeft via jouw link een account gemaakt. Bedankt! Je krijgt er 14 dagen Savour Pro bij.',
    'A colleague created an account with your link. Thank you! You get 14 extra days of Savour Pro.',
    'Ein Kollege hat über deinen Link ein Konto erstellt. Danke! Du bekommst 14 Tage Savour Pro dazu.',
    'Un compañero ha creado una cuenta con tu enlace. ¡Gracias! Recibes 14 días más de Savour Pro.'
  ],
  [
    'In de demo kun je geen recepten delen. Maak een gratis account om te delen.',
    "You can't share recipes in the demo. Create a free account to share.",
    'In der Demo kannst du keine Rezepte teilen. Erstelle ein kostenloses Konto, um zu teilen.',
    'En la demo no puedes compartir recetas. Crea una cuenta gratuita para compartir.'
  ],
  [
    'Foto maken met je camera',
    'Take a photo with your camera',
    'Foto mit der Kamera aufnehmen',
    'Hacer una foto con la cámara'
  ],
  [
    'Fotografeer een handgeschreven recept of kladje. De AI zet het om in een net recept.',
    'Photograph a handwritten recipe or note. The AI turns it into a clean recipe.',
    'Fotografiere ein handgeschriebenes Rezept oder eine Notiz. Die KI macht daraus ein sauberes Rezept.',
    'Fotografía una receta escrita a mano o una nota. La IA la convierte en una receta limpia.'
  ],
  [
    'Maak een foto met je camera of kies foto’s van handgeschreven recepten. De AI leest ze uit.',
    'Take a photo with your camera or choose photos of handwritten recipes. The AI reads them.',
    'Mach ein Foto mit deiner Kamera oder wähle Fotos von handgeschriebenen Rezepten. Die KI liest sie aus.',
    'Haz una foto con tu cámara o elige fotos de recetas escritas a mano. La IA las lee.'
  ],
  ['◉ Foto maken', '◉ Take photo', '◉ Foto aufnehmen', '◉ Hacer foto'],
  [
    'Uit Word, PDF, tekst, een foto of een ander bestand. Ook honderden recepten tegelijk.',
    'From Word, PDF, text, a photo or another file. Even hundreds of recipes at once.',
    'Aus Word, PDF, Text, einem Foto oder einer anderen Datei. Auch Hunderte Rezepte auf einmal.',
    'Desde Word, PDF, texto, una foto u otro archivo. Incluso cientos de recetas a la vez.'
  ],
  [
    'Typ of plak tekst met één of meer recepten.',
    'Type or paste text with one or more recipes.',
    'Tippe oder füge Text mit einem oder mehreren Rezepten ein.',
    'Escribe o pega texto con una o varias recetas.'
  ],
  ['Alle bestanden door elkaar', 'All files mixed', 'Alle Dateien gemischt', 'Todos los archivos mezclados'],
  [
    'Word, PDF, foto’s en andere bestanden in één keer, of een hele map.',
    'Word, PDF, photos and other files in one go, or a whole folder.',
    'Word, PDF, Fotos und andere Dateien auf einmal, oder ein ganzer Ordner.',
    'Word, PDF, fotos y otros archivos de una vez, o una carpeta entera.'
  ],
  [
    'Ook oude Word-bestanden en documenten met honderden recepten.',
    'Including old Word files and documents with hundreds of recipes.',
    'Auch alte Word-Dateien und Dokumente mit Hunderten Rezepten.',
    'También archivos antiguos de Word y documentos con cientos de recetas.'
  ],
  [
    'Een digitaal PDF-bestand of een gescande receptpagina.',
    'A digital PDF file or a scanned recipe page.',
    'Eine digitale PDF-Datei oder eine gescannte Rezeptseite.',
    'Un archivo PDF digital o una página de receta escaneada.'
  ],
  ['Foto’s', 'Photos', 'Fotos', 'Fotos'],
  [
    'Foto’s van handgeschreven recepten of kladjes (.jpg, .png, .webp). De AI leest ze uit.',
    'Photos of handwritten recipes or notes (.jpg, .png, .webp). The AI reads them.',
    'Fotos von handgeschriebenen Rezepten oder Notizen (.jpg, .png, .webp). Die KI liest sie aus.',
    'Fotos de recetas escritas a mano o notas (.jpg, .png, .webp). La IA las lee.'
  ],
  [
    'Tekst (.txt, .md), .rtf, OpenOffice (.odt), webpagina (.html), .csv en Savour-importbestanden (.json).',
    'Text (.txt, .md), .rtf, OpenOffice (.odt), web page (.html), .csv and Savour import files (.json).',
    'Text (.txt, .md), .rtf, OpenOffice (.odt), Webseite (.html), .csv und Savour-Importdateien (.json).',
    'Texto (.txt, .md), .rtf, OpenOffice (.odt), página web (.html), .csv y archivos de importación de Savour (.json).'
  ],
  [
    'Kies één of meer bestanden, of sleep ze hierheen',
    'Choose one or more files, or drag them here',
    'Wähle eine oder mehrere Dateien oder ziehe sie hierher',
    'Elige uno o varios archivos, o arrástralos aquí'
  ],
  [
    'Word, PDF, foto’s en andere tekstbestanden.',
    'Word, PDF, photos and other text files.',
    'Word, PDF, Fotos und andere Textdateien.',
    'Word, PDF, fotos y otros archivos de texto.'
  ],
  [
    'Word, PDF, foto’s en andere tekstbestanden, ook een hele map.',
    'Word, PDF, photos and other text files, also a whole folder.',
    'Word, PDF, Fotos und andere Textdateien, auch ein ganzer Ordner.',
    'Word, PDF, fotos y otros archivos de texto, también una carpeta entera.'
  ],
  ['Word (.doc, .docx)', 'Word (.doc, .docx)', 'Word (.doc, .docx)', 'Word (.doc, .docx)'],
  [
    "Foto's (.jpg, .png, .webp)",
    'Photos (.jpg, .png, .webp)',
    'Fotos (.jpg, .png, .webp)',
    'Fotos (.jpg, .png, .webp)'
  ],
  [
    '.txt, .md, .rtf, .odt, .html, .csv en Savour-importbestanden (.json)',
    '.txt, .md, .rtf, .odt, .html, .csv and Savour import files (.json)',
    '.txt, .md, .rtf, .odt, .html, .csv und Savour-Importdateien (.json)',
    '.txt, .md, .rtf, .odt, .html, .csv y archivos de importación de Savour (.json)'
  ],
  ['Word-bestand kiezen', 'Choose Word file', 'Word-Datei wählen', 'Elegir archivo de Word'],
  ['PDF-bestand kiezen', 'Choose PDF file', 'PDF-Datei wählen', 'Elegir archivo PDF'],
  ["Foto's kiezen", 'Choose photos', 'Fotos wählen', 'Elegir fotos'],
  ['Ander bestand kiezen', 'Choose other file', 'Andere Datei wählen', 'Elegir otro archivo'],
  ['Alle bestanden door elkaar kiezen', 'Choose all files', 'Alle Dateien wählen', 'Elegir todos los archivos'],
  ["Bron: Foto's", 'Source: photos', 'Quelle: Fotos', 'Fuente: fotos'],
  ['Bron: Ander bestand', 'Source: other file', 'Quelle: andere Datei', 'Fuente: otro archivo'],
  [
    'Bron: Alle bestanden door elkaar',
    'Source: all files mixed',
    'Quelle: alle Dateien gemischt',
    'Fuente: todos los archivos mezclados'
  ],
  [
    'Geen bestanden van dit soort gekozen.',
    'No files of this kind chosen.',
    'Keine Dateien dieser Art gewählt.',
    'No se eligieron archivos de este tipo.'
  ],
  [
    'Word, PDF, tekst of andere bestanden',
    'Word, PDF, text or other files',
    'Word, PDF, Text oder andere Dateien',
    'Word, PDF, texto u otros archivos'
  ],
  [
    'Importeer een heel bestand in één keer, ook met honderden recepten. De Savour-lezer splitst ze zelf op en herkent titel, opbrengst, ingrediënten en bereiding. Met "Bestanden kiezen" kies je alles tegelijk, met "Hele map kiezen" een map met alles erin.',
    'Import a whole file at once, even with hundreds of recipes. The Savour reader splits them itself and recognises title, yield, ingredients and method. With "Choose files" you pick everything at once, with "Choose a whole folder" a folder with everything in it.',
    'Importiere eine ganze Datei auf einmal, auch mit Hunderten Rezepten. Der Savour-Leser teilt sie selbst auf und erkennt Titel, Ausbeute, Zutaten und Zubereitung. Mit „Dateien wählen“ wählst du alles auf einmal, mit „Ganzen Ordner wählen“ einen Ordner mit allem darin.',
    'Importa un archivo entero de una vez, incluso con cientos de recetas. El lector de Savour las separa solo y reconoce título, rendimiento, ingredientes y preparación. Con «Elegir archivos» eliges todo a la vez, con «Elegir una carpeta entera» una carpeta con todo dentro.'
  ],
  [
    "Upload foto's van handgeschreven of gescande recepten. De AI leest ze voor je uit (Savour Pro, tot 150 per maand). Het originele kladje blijft bewaard bij het recept.",
    'Upload photos of handwritten or scanned recipes. The AI reads them for you (Savour Pro, up to 150 per month). The original note is kept with the recipe.',
    'Lade Fotos von handgeschriebenen oder gescannten Rezepten hoch. Die KI liest sie für dich aus (Savour Pro, bis zu 150 pro Monat). Der ursprüngliche Zettel bleibt beim Rezept gespeichert.',
    'Sube fotos de recetas escritas a mano o escaneadas. La IA las lee por ti (Savour Pro, hasta 150 al mes). La nota original se guarda con la receta.'
  ],
  [
    'Dit .json-bestand is geen Savour-importbestand.',
    'This .json file is not a Savour import file.',
    'Diese .json-Datei ist keine Savour-Importdatei.',
    'Este archivo .json no es un archivo de importación de Savour.'
  ],
  [
    'Dit .json-bestand bevat geen recepten voor Savour.',
    'This .json file contains no recipes for Savour.',
    'Diese .json-Datei enthält keine Rezepte für Savour.',
    'Este archivo .json no contiene recetas para Savour.'
  ],
  [
    'Dit .doc-bestand kon niet worden gelezen. Sla het in Word op als .docx en probeer opnieuw.',
    'This .doc file could not be read. Save it in Word as .docx and try again.',
    'Diese .doc-Datei konnte nicht gelesen werden. Speichere sie in Word als .docx und versuche es erneut.',
    'No se pudo leer este archivo .doc. Guárdalo en Word como .docx e inténtalo de nuevo.'
  ],
  [
    'Recept kon niet worden verwijderd; probeer het opnieuw',
    'Recipe could not be deleted; please try again',
    'Rezept konnte nicht gelöscht werden; bitte versuche es erneut',
    'No se pudo eliminar la receta; inténtalo de nuevo'
  ],
  [
    'Bij een recept van een collega in het keukenteam kies je ⋯ → “Kopie naar mijn recepten” (Savour Pro). Je krijgt een eigen kopie in je bibliotheek die je zelf kunt aanpassen; het origineel blijft van de maker.',
    'On a colleague’s recipe in the kitchen team, choose ⋯ → “Copy to my recipes” (Savour Pro). You get your own copy in your library that you can change; the original stays with its creator.',
    'Bei einem Rezept eines Kollegen im Küchenteam wählst du ⋯ → „In meine Rezepte kopieren“ (Savour Pro). Du bekommst eine eigene Kopie in deiner Bibliothek, die du anpassen kannst; das Original bleibt beim Ersteller.',
    'En una receta de un compañero del equipo de cocina, elige ⋯ → «Copiar a mis recetas» (Savour Pro). Obtienes tu propia copia en tu biblioteca que puedes modificar; el original sigue siendo de su autor.'
  ],
  [
    'Recept uit dit keukenteam halen?',
    'Remove this recipe from the kitchen team?',
    'Rezept aus diesem Küchenteam entfernen?',
    '¿Quitar esta receta del equipo de cocina?'
  ],
  [
    'Het blijft gewoon in de eigen recepten van de maker.',
    'It simply stays in the creator’s own recipes.',
    'Es bleibt einfach in den eigenen Rezepten des Erstellers.',
    'Sigue estando en las recetas propias de su autor.'
  ],
  [
    'Recept uit keukenteam gehaald; de maker houdt het in de eigen recepten',
    'Recipe removed from the kitchen team; the creator keeps it in their own recipes',
    'Rezept aus dem Küchenteam entfernt; der Ersteller behält es in seinen eigenen Rezepten',
    'Receta quitada del equipo de cocina; su autor la conserva en sus recetas'
  ],
  [
    'Recept uit deze map gehaald',
    'Recipe removed from this folder',
    'Rezept aus diesem Ordner entfernt',
    'Receta quitada de esta carpeta'
  ],
  ['Uit deze map halen', 'Remove from this folder', 'Aus diesem Ordner entfernen', 'Quitar de esta carpeta'],
  ['Uitleg', 'Explanation', 'Erklärung', 'Explicación'],
  [
    'Zo werkt je receptenbibliotheek',
    'How your recipe library works',
    'So funktioniert deine Rezeptbibliothek',
    'Así funciona tu biblioteca de recetas'
  ],
  ['Je hele receptenboek', 'Your whole recipe book', 'Dein ganzes Rezeptbuch', 'Todo tu recetario'],
  [
    'Al je eigen recepten op één plek, genummerd en op alfabet. Met de letters A–Z spring je naar een beginletter; met de categorieën bovenaan zie je alleen één soort recept.',
    'All your own recipes in one place, numbered and in alphabetical order. Use the letters A–Z to jump to a first letter; use the categories at the top to see one kind of recipe.',
    'Alle eigenen Rezepte an einem Ort, nummeriert und alphabetisch. Mit den Buchstaben A–Z springst du zu einem Anfangsbuchstaben; mit den Kategorien oben siehst du nur eine Art von Rezept.',
    'Todas tus recetas en un solo lugar, numeradas y por orden alfabético. Con las letras A–Z saltas a una inicial; con las categorías de arriba ves solo un tipo de receta.'
  ],
  [
    'Zoek bovenin op receptnaam, ingrediënt, component of techniek. Je vindt zo ook het recept waar die ene saus in zit.',
    'Search at the top by recipe name, ingredient, component or technique. That way you also find the recipe that contains that one sauce.',
    'Suche oben nach Rezeptname, Zutat, Komponente oder Technik. So findest du auch das Rezept, in dem diese eine Sauce steckt.',
    'Busca arriba por nombre, ingrediente, componente o técnica. Así encuentras también la receta que lleva esa salsa.'
  ],
  ['Een recept openen', 'Opening a recipe', 'Ein Rezept öffnen', 'Abrir una receta'],
  [
    'In een recept start je de kookmodus, reken je de opbrengst om, print of deel je het, en bewerk je het. Via ⋯ zet je het in een map of verwijder je het.',
    'In a recipe you start cook mode, scale the yield, print or share it, and edit it. Via ⋯ you put it in a folder or delete it.',
    'In einem Rezept startest du den Kochmodus, rechnest die Ausbeute um, druckst oder teilst es und bearbeitest es. Über ⋯ legst du es in einen Ordner oder löschst es.',
    'En una receta inicias el modo cocina, escalas el rendimiento, la imprimes o compartes y la editas. Con ⋯ la pones en una carpeta o la eliminas.'
  ],
  [
    'Met het sterretje maak je een recept favoriet. Je favorieten staan apart onder Favorieten in het menu.',
    'Use the star to make a recipe a favourite. Your favourites are listed separately under Favourites in the menu.',
    'Mit dem Stern machst du ein Rezept zum Favoriten. Deine Favoriten stehen separat unter Favoriten im Menü.',
    'Con la estrella marcas una receta como favorita. Tus favoritas aparecen aparte en Favoritos en el menú.'
  ],
  ['Opruimen', 'Tidying up', 'Aufräumen', 'Ordenar'],
  [
    'Met “Verwijder recepten” verwijder je meerdere recepten tegelijk. Dubbele recepten en nummers voor receptnamen vind je onder Instellingen → Opschonen.',
    'With “Delete recipes” you delete several recipes at once. Duplicate recipes and numbers in front of recipe names are found under Settings → Clean up.',
    'Mit „Rezepte löschen“ löschst du mehrere Rezepte auf einmal. Doppelte Rezepte und Nummern vor Rezeptnamen findest du unter Einstellungen → Aufräumen.',
    'Con «Eliminar recetas» eliminas varias recetas a la vez. Las recetas duplicadas y los números delante de los nombres están en Ajustes → Limpiar.'
  ],
  ['Hoeveel recepten', 'How many recipes', 'Wie viele Rezepte', 'Cuántas recetas'],
  [
    'Een gratis account bewaart tot 100 recepten. Met Savour Pro bewaar je onbeperkt recepten.',
    'A free account stores up to 100 recipes. With Savour Pro you store unlimited recipes.',
    'Ein kostenloses Konto speichert bis zu 100 Rezepte. Mit Savour Pro speicherst du unbegrenzt Rezepte.',
    'Una cuenta gratuita guarda hasta 100 recetas. Con Savour Pro guardas recetas ilimitadas.'
  ],
  ['Zo werken categorieën', 'How categories work', 'So funktionieren Kategorien', 'Así funcionan las categorías'],
  ['Waarvoor', 'What for', 'Wofür', 'Para qué'],
  [
    'Een categorie zegt wat voor recept het is, bijvoorbeeld sauzen, ijs of garnituren. Bovenaan bij Alle recepten filter je er direct op.',
    'A category says what kind of recipe it is, for example sauces, ice cream or garnishes. At the top of All recipes you filter on it directly.',
    'Eine Kategorie sagt, was für ein Rezept es ist, zum Beispiel Saucen, Eis oder Garnituren. Oben bei Alle Rezepte filterst du direkt danach.',
    'Una categoría indica qué tipo de receta es, por ejemplo salsas, helados o guarniciones. Arriba en Todas las recetas filtras directamente por ella.'
  ],
  ['Zelf beheren', 'Managing them yourself', 'Selbst verwalten', 'Gestionarlas tú'],
  [
    'Voeg categorieën toe, wijzig de naam of verwijder ze. De lijst is persoonlijk en wordt ook gebruikt bij het invoeren en importeren van recepten.',
    'Add categories, rename or delete them. The list is personal and is also used when entering and importing recipes.',
    'Füge Kategorien hinzu, benenne sie um oder lösche sie. Die Liste ist persönlich und wird auch beim Eingeben und Importieren von Rezepten verwendet.',
    'Añade categorías, cámbiales el nombre o elimínalas. La lista es personal y se usa también al introducir e importar recetas.'
  ],
  [
    'Met “Standaardlijst” zet je in één keer een lijst neer die past bij de professionele keuken. Je eigen categorieën blijven staan.',
    'With “Standard list” you add a list suited to the professional kitchen in one go. Your own categories stay.',
    'Mit „Standardliste“ legst du auf einmal eine Liste an, die zur Profiküche passt. Deine eigenen Kategorien bleiben erhalten.',
    'Con «Lista estándar» añades de una vez una lista pensada para la cocina profesional. Tus propias categorías se mantienen.'
  ],
  [
    'Geef per categorie trefwoorden op, bijvoorbeeld sorbet voor IJs. Komt zo’n woord in de receptnaam voor, dan stelt Savour die categorie voor.',
    'Give each category keywords, for example sorbet for Ice cream. If such a word appears in the recipe name, Savour suggests that category.',
    'Gib pro Kategorie Stichwörter an, zum Beispiel Sorbet für Eis. Kommt so ein Wort im Rezeptnamen vor, schlägt Savour diese Kategorie vor.',
    'Indica palabras clave por categoría, por ejemplo sorbete para Helados. Si esa palabra aparece en el nombre de la receta, Savour propone esa categoría.'
  ],
  [
    'Met “Categorieën voorstellen” zoekt Savour voor al je recepten een passende categorie op basis van de trefwoorden. Je bevestigt altijd zelf wat er verandert.',
    'With “Suggest categories” Savour finds a fitting category for all your recipes based on the keywords. You always confirm what changes yourself.',
    'Mit „Kategorien vorschlagen“ sucht Savour für alle deine Rezepte eine passende Kategorie anhand der Stichwörter. Was sich ändert, bestätigst du immer selbst.',
    'Con «Proponer categorías» Savour busca una categoría adecuada para todas tus recetas según las palabras clave. Siempre confirmas tú lo que cambia.'
  ],
  ['Zo voeg je recepten toe', 'How to add recipes', 'So fügst du Rezepte hinzu', 'Así añades recetas'],
  ['Word, PDF of tekst', 'Word, PDF or text', 'Word, PDF oder Text', 'Word, PDF o texto'],
  [
    'Importeer een heel bestand in één keer, ook met honderden recepten. De Savour-lezer splitst ze zelf op en herkent titel, opbrengst, ingrediënten en bereiding.',
    'Import a whole file at once, even with hundreds of recipes. The Savour reader splits them up itself and recognises title, yield, ingredients and method.',
    'Importiere eine ganze Datei auf einmal, auch mit Hunderten von Rezepten. Der Savour-Leser teilt sie selbst auf und erkennt Titel, Ausbeute, Zutaten und Zubereitung.',
    'Importa un archivo entero de una vez, incluso con cientos de recetas. El lector de Savour las separa y reconoce título, rendimiento, ingredientes y elaboración.'
  ],
  [
    'Maak een foto van een handgeschreven of gescand recept. De AI leest het voor je uit (Savour Pro, tot 150 per maand). Het originele kladje blijft bewaard bij het recept.',
    'Take a photo of a handwritten or scanned recipe. The AI reads it for you (Savour Pro, up to 150 per month). The original note is kept with the recipe.',
    'Fotografiere ein handgeschriebenes oder gescanntes Rezept. Die KI liest es für dich aus (Savour Pro, bis zu 150 pro Monat). Die Originalnotiz bleibt beim Rezept gespeichert.',
    'Haz una foto de una receta escrita a mano o escaneada. La IA la lee por ti (Savour Pro, hasta 150 al mes). La nota original se guarda con la receta.'
  ],
  [
    'Typ een recept in de recepteditor: titel, categorie, opbrengst, ingrediënten en stappen.',
    'Type a recipe in the recipe editor: title, category, yield, ingredients and steps.',
    'Tippe ein Rezept im Rezepteditor: Titel, Kategorie, Ausbeute, Zutaten und Schritte.',
    'Escribe una receta en el editor: título, categoría, rendimiento, ingredientes y pasos.'
  ],
  ['Eerst controleren', 'Check first', 'Erst prüfen', 'Revisar primero'],
  [
    'Je ziet altijd wat er is herkend voordat je opslaat. Savour verzint nooit hoeveelheden, ingrediënten of stappen; twijfelt het, dan zie je dat.',
    'You always see what was recognised before you save. Savour never invents quantities, ingredients or steps; when in doubt, you see it.',
    'Du siehst immer, was erkannt wurde, bevor du speicherst. Savour erfindet nie Mengen, Zutaten oder Schritte; bei Zweifeln siehst du das.',
    'Siempre ves lo que se ha reconocido antes de guardar. Savour nunca inventa cantidades, ingredientes ni pasos; si duda, lo verás.'
  ],
  [
    'Zo werken je recepten mappen',
    'How your recipe folders work',
    'So funktionieren deine Rezeptordner',
    'Así funcionan tus carpetas de recetas'
  ],
  ['Je eigen mappen', 'Your own folders', 'Deine eigenen Ordner', 'Tus propias carpetas'],
  [
    'Orden je recepten zoals jij werkt: per partie, menu of seizoen. Een recept kan in meerdere mappen staan.',
    'Organise your recipes the way you work: by section, menu or season. A recipe can be in several folders.',
    'Ordne deine Rezepte so, wie du arbeitest: nach Posten, Menü oder Saison. Ein Rezept kann in mehreren Ordnern stehen.',
    'Ordena tus recetas como trabajas: por partida, menú o temporada. Una receta puede estar en varias carpetas.'
  ],
  ['Recepten in een map', 'Recipes in a folder', 'Rezepte in einem Ordner', 'Recetas en una carpeta'],
  [
    'Open een map en kies welke recepten erin horen, of zet een recept vanuit het recept zelf in een map via ⋯.',
    'Open a folder and choose which recipes belong in it, or put a recipe in a folder from the recipe itself via ⋯.',
    'Öffne einen Ordner und wähle, welche Rezepte hineingehören, oder lege ein Rezept direkt aus dem Rezept über ⋯ in einen Ordner.',
    'Abre una carpeta y elige qué recetas van en ella, o pon una receta en una carpeta desde la propia receta con ⋯.'
  ],
  ['Menu en volgorde', 'Menu and order', 'Menü und Reihenfolge', 'Menú y orden'],
  [
    'Kies welke mappen in het menu verschijnen en sleep ze in de volgorde die voor jou logisch is.',
    'Choose which folders appear in the menu and drag them into the order that makes sense to you.',
    'Wähle, welche Ordner im Menü erscheinen, und ziehe sie in die Reihenfolge, die für dich logisch ist.',
    'Elige qué carpetas aparecen en el menú y arrástralas al orden que te parezca lógico.'
  ],
  [
    'Print een hele map in één keer: met voorblad, inhoudsopgave en het nummer van elk recept onderaan de pagina. Met Savour Pro staat het logo van je restaurant erop.',
    'Print a whole folder at once: with a cover, table of contents and the number of each recipe at the bottom of the page. With Savour Pro your restaurant’s logo is on it.',
    'Drucke einen ganzen Ordner auf einmal: mit Deckblatt, Inhaltsverzeichnis und der Nummer jedes Rezepts unten auf der Seite. Mit Savour Pro steht das Logo deines Restaurants darauf.',
    'Imprime una carpeta entera de una vez: con portada, índice y el número de cada receta al pie de la página. Con Savour Pro aparece el logo de tu restaurante.'
  ],
  ['Samenwerken', 'Working together', 'Zusammenarbeiten', 'Trabajar juntos'],
  [
    'Je eigen mappen zie alleen jij. Wil je recepten delen met je keukenteam, gebruik dan een keukenteam.',
    'Only you see your own folders. To share recipes with your kitchen team, use a kitchen team.',
    'Deine eigenen Ordner siehst nur du. Willst du Rezepte mit deinem Küchenteam teilen, nutze ein Küchenteam.',
    'Tus propias carpetas solo las ves tú. Para compartir recetas con tu equipo, usa un equipo de cocina.'
  ],
  [
    'Zo werken je instellingen',
    'How your settings work',
    'So funktionieren deine Einstellungen',
    'Así funcionan tus ajustes'
  ],
  [
    'Pas je naam en profielfoto aan, verander je wachtwoord of log uit.',
    'Change your name and profile photo, change your password or log out.',
    'Ändere deinen Namen und dein Profilbild, ändere dein Passwort oder melde dich ab.',
    'Cambia tu nombre y foto de perfil, cambia tu contraseña o cierra sesión.'
  ],
  ['Printen en downloaden', 'Printing and downloading', 'Drucken und herunterladen', 'Imprimir y descargar'],
  [
    'Print al je recepten in één keer in de printopmaak van Savour. Met Savour Pro download je ze ook naar Word of als back-up.',
    'Print all your recipes at once in the Savour print layout. With Savour Pro you also download them to Word or as a backup.',
    'Drucke alle deine Rezepte auf einmal im Druckformat von Savour. Mit Savour Pro lädst du sie auch als Word oder Backup herunter.',
    'Imprime todas tus recetas de una vez con el formato de Savour. Con Savour Pro también las descargas en Word o como copia de seguridad.'
  ],
  [
    'Bekijk of beheer je Savour Pro of Savour Zakelijk, nodig je team uit en stel het logo voor je prints in.',
    'View or manage your Savour Pro or team subscription, invite your team and set the logo for your prints.',
    'Sieh oder verwalte dein Savour Pro oder Savour Business, lade dein Team ein und lege das Logo für deine Ausdrucke fest.',
    'Consulta o gestiona tu Savour Pro o suscripción de organización, invita a tu equipo y configura el logo de tus impresiones.'
  ],
  [
    'Kies het donkere of lichte thema; je keuze wordt bewaard in je account.',
    'Choose the dark or light theme; your choice is saved in your account.',
    'Wähle das dunkle oder helle Design; deine Wahl wird in deinem Konto gespeichert.',
    'Elige el tema oscuro o claro; tu elección se guarda en tu cuenta.'
  ],
  [
    'Beheer je eigen categorieën en hun trefwoorden.',
    'Manage your own categories and their keywords.',
    'Verwalte deine eigenen Kategorien und ihre Stichwörter.',
    'Gestiona tus propias categorías y sus palabras clave.'
  ],
  [
    'Savour zoekt nummers voor receptnamen en dubbele recepten. Je ziet altijd eerst wat er verandert.',
    'Savour looks for numbers in front of recipe names and duplicate recipes. You always see what changes first.',
    'Savour sucht Nummern vor Rezeptnamen und doppelte Rezepte. Du siehst immer zuerst, was sich ändert.',
    'Savour busca números delante de los nombres y recetas duplicadas. Siempre ves primero lo que cambia.'
  ],
  [
    'Collega uitnodigen en app',
    'Inviting a colleague and the app',
    'Kollegen einladen und App',
    'Invitar a un colega y la app'
  ],
  [
    'Zo werkt een keukenteam',
    'How a kitchen team works',
    'So funktioniert ein Küchenteam',
    'Así funciona un equipo de cocina'
  ],
  ['Lees het hele artikel', 'Read the full article', 'Den ganzen Artikel lesen', 'Leer el artículo completo'],
  [
    'Eén receptenboek voor je team',
    'One recipe book for your team',
    'Ein Rezeptbuch für dein Team',
    'Un recetario para tu equipo'
  ],
  [
    'Een keukenteam is het receptenboek van je keuken. Iedereen die lid is, ziet dezelfde recepten op zijn eigen telefoon, tablet of computer. Past de maker een recept aan, dan ziet iedereen meteen de nieuwe versie.',
    'A kitchen team is your kitchen’s recipe book. Every member sees the same recipes on their own phone, tablet or computer. When the creator changes a recipe, everyone sees the new version straight away.',
    'Ein Küchenteam ist das Rezeptbuch deiner Küche. Jedes Mitglied sieht dieselben Rezepte auf dem eigenen Handy, Tablet oder Computer. Ändert der Ersteller ein Rezept, sieht jeder sofort die neue Version.',
    'Un equipo de cocina es el recetario de tu cocina. Cada miembro ve las mismas recetas en su propio móvil, tableta u ordenador. Si el autor cambia una receta, todos ven enseguida la nueva versión.'
  ],
  ['Rollen', 'Roles', 'Rollen', 'Roles'],
  [
    'Eigenaar: beheert de map, de leden en hun rol. Editor: voegt recepten en mappen toe, haalt ze uit de map en beheert de mappen. Viewer: bekijkt, print en rekent om. Een recept bewerken kan altijd alleen de maker van dat recept.',
    'Owner: manages the folder, the members and their roles. Editor: adds recipes and folders, removes them and manages the folders. Viewer: views, prints and scales. Only the creator of a recipe can ever edit it.',
    'Eigentümer: verwaltet den Ordner, die Mitglieder und ihre Rollen. Editor: fügt Rezepte und Ordner hinzu, entfernt sie und verwaltet die Ordner. Betrachter: ansehen, drucken und umrechnen. Bearbeiten kann ein Rezept immer nur sein Ersteller.',
    'Propietario: gestiona la carpeta, los miembros y sus roles. Editor: añade recetas y carpetas, las quita y gestiona las carpetas. Lector: ver, imprimir y escalar. Solo el autor de una receta puede editarla.'
  ],
  ['Recepten toevoegen', 'Adding recipes', 'Rezepte hinzufügen', 'Añadir recetas'],
  [
    'Kies “Recept toevoegen” en vink recepten uit je eigen bibliotheek aan. Het recept blijft van jou: het staat in het keukenteam en in je eigen recepten.',
    'Choose “Add recipe” and tick recipes from your own library. The recipe stays yours: it is in the kitchen team and in your own recipes.',
    'Wähle „Rezept hinzufügen“ und markiere Rezepte aus deiner eigenen Bibliothek. Das Rezept bleibt deins: Es ist im Küchenteam und in deinen eigenen Rezepten.',
    'Elige «Añadir receta» y marca recetas de tu propia biblioteca. La receta sigue siendo tuya: está en el equipo de cocina y en tus propias recetas.'
  ],
  ['Mappen (receptenklappers)', 'Folders (recipe binders)', 'Ordner (Rezeptordner)', 'Carpetas (archivadores)'],
  [
    'Deel het keukenteam op in mappen, bijvoorbeeld per partie of per menu. Met “Mappen beheren” wijzig je de naam, zet je de mappen in jouw volgorde en archiveer je mappen die je niet meer gebruikt. Recepten in een gearchiveerde map blijven bewaard en staan onderaan onder “Archief”.',
    'Split the kitchen team into folders, for example per section or per menu. With “Manage folders” you rename them, put them in your order and archive folders you no longer use. Recipes in an archived folder are kept and appear at the bottom under “Archive”.',
    'Teile das Küchenteam in Ordner auf, zum Beispiel pro Posten oder pro Menü. Mit „Ordner verwalten“ benennst du sie um, bringst sie in deine Reihenfolge und archivierst Ordner, die du nicht mehr brauchst. Rezepte in einem archivierten Ordner bleiben erhalten und stehen unten unter „Archiv“.',
    'Divide el equipo de cocina en carpetas, por ejemplo por partida o por menú. Con «Gestionar carpetas» cambias el nombre, las ordenas a tu manera y archivas las que ya no usas. Las recetas de una carpeta archivada se conservan y aparecen abajo en «Archivo».'
  ],
  [
    'Nodig collega’s uit via WhatsApp, Telegram, e-mail of de uitnodigingslink. Na het inloggen worden ze lid als viewer; de eigenaar kan daarna hun rol aanpassen. Lid zijn van een keukenteam is gratis.',
    'Invite colleagues via WhatsApp, Telegram, email or the invitation link. After logging in they join as a viewer; the owner can then change their role. Being a member of a kitchen team is free.',
    'Lade Kollegen per WhatsApp, Telegram, E-Mail oder Einladungslink ein. Nach der Anmeldung sind sie Betrachter; der Eigentümer kann ihre Rolle danach ändern. Mitglied eines Küchenteams zu sein ist kostenlos.',
    'Invita a tus compañeros por WhatsApp, Telegram, correo o el enlace de invitación. Al iniciar sesión se unen como lector; el propietario puede cambiar después su rol. Ser miembro de un equipo de cocina es gratis.'
  ],
  [
    'Print de hele keukenteam, één map of een eigen selectie in één keer: met een inhoudsopgave, het nummer van elk recept onderaan de pagina en, met Savour Pro, het logo van je restaurant.',
    'Print the whole kitchen team, one folder or your own selection at once: with a table of contents, the number of each recipe at the bottom of the page and, with Savour Pro, your restaurant’s logo.',
    'Drucke den ganzen Küchenteam, einen Ordner oder eine eigene Auswahl auf einmal: mit Inhaltsverzeichnis, der Nummer jedes Rezepts unten auf der Seite und mit Savour Pro dem Logo deines Restaurants.',
    'Imprime toda el equipo de cocina, una carpeta o tu propia selección de una vez: con índice, el número de cada receta al pie de la página y, con Savour Pro, el logo de tu restaurante.'
  ],
  ['Omrekenen en kookmodus', 'Scaling and cook mode', 'Umrechnen und Kochmodus', 'Escalar y modo cocina'],
  [
    'Reken elk recept om naar een andere opbrengst. De kookmodus toont alleen het recept in grote letters en houdt je scherm aan; vink ingrediënten en stappen af terwijl je werkt.',
    'Scale any recipe to another yield. Cook mode shows only the recipe in large type and keeps your screen on; tick off ingredients and steps as you work.',
    'Rechne jedes Rezept auf eine andere Ausbeute um. Der Kochmodus zeigt nur das Rezept in großer Schrift und hält den Bildschirm an; hake Zutaten und Schritte beim Arbeiten ab.',
    'Escala cualquier receta a otro rendimiento. El modo cocina muestra solo la receta en letra grande y mantiene la pantalla encendida; marca ingredientes y pasos mientras trabajas.'
  ],
  ['Recept overnemen', 'Copying a recipe', 'Rezept übernehmen', 'Copiar una receta'],
  [
    'Heeft de maker het toegestaan, dan zie je bij een recept “Toevoegen aan mijn recepten”. Je krijgt een eigen kopie die je zelf kunt aanpassen.',
    'If the creator allows it, you see “Add to my recipes” on a recipe. You get your own copy that you can change.',
    'Wenn der Ersteller es erlaubt, siehst du bei einem Rezept „Zu meinen Rezepten hinzufügen“. Du bekommst eine eigene Kopie, die du anpassen kannst.',
    'Si el autor lo permite, verás «Añadir a mis recetas» en una receta. Obtienes tu propia copia, que puedes modificar.'
  ],
  ['Zonder internet', 'Without internet', 'Ohne Internet', 'Sin internet'],
  [
    'Recepten die je hebt geopend, blijven op je apparaat beschikbaar, ook in een keuken zonder wifi.',
    'Recipes you have opened stay available on your device, even in a kitchen without wifi.',
    'Rezepte, die du geöffnet hast, bleiben auf deinem Gerät verfügbar, auch in einer Küche ohne WLAN.',
    'Las recetas que has abierto siguen disponibles en tu dispositivo, incluso en una cocina sin wifi.'
  ],
  [
    'Map verlaten of verwijderen',
    'Leaving or deleting a folder',
    'Ordner verlassen oder löschen',
    'Salir o eliminar una carpeta'
  ],
  [
    'Een lid kan een keukenteam altijd verlaten. Alleen de eigenaar kan de map verwijderen; de recepten zelf blijven dan in de bibliotheek van hun maker.',
    'A member can always leave a kitchen team. Only the owner can delete it; the recipes themselves stay in their creator’s library.',
    'Ein Mitglied kann ein Küchenteam jederzeit verlassen. Nur der Eigentümer kann ihn löschen; die Rezepte selbst bleiben in der Bibliothek ihres Erstellers.',
    'Un miembro siempre puede salir de un equipo de cocina. Solo el propietario puede eliminarla; las recetas siguen en la biblioteca de su autor.'
  ],
  ['Mappen beheren', 'Manage folders', 'Ordner verwalten', 'Gestionar carpetas'],
  [
    'Pas de naam aan, zet de mappen in jouw volgorde of archiveer mappen die je niet meer gebruikt. Recepten in een gearchiveerde map blijven bewaard.',
    'Rename folders, put them in your own order or archive folders you no longer use. Recipes in an archived folder are kept.',
    'Benenne Ordner um, bringe sie in deine Reihenfolge oder archiviere Ordner, die du nicht mehr brauchst. Rezepte in einem archivierten Ordner bleiben erhalten.',
    'Cambia el nombre, ordena las carpetas a tu manera o archiva las que ya no usas. Las recetas de una carpeta archivada se conservan.'
  ],
  ['Omhoog', 'Up', 'Nach oben', 'Subir'],
  ['Omlaag', 'Down', 'Nach unten', 'Bajar'],
  ['Archiveren', 'Archive', 'Archivieren', 'Archivar'],
  ['Terugzetten', 'Restore', 'Wiederherstellen', 'Restaurar'],
  ['Archief', 'Archive', 'Archiv', 'Archivo'],
  ['Geen actieve mappen.', 'No active folders.', 'Keine aktiven Ordner.', 'No hay carpetas activas.'],
  [
    'Mappen beheren is nog niet beschikbaar',
    'Managing folders is not available yet',
    'Ordner verwalten ist noch nicht verfügbar',
    'Gestionar carpetas aún no está disponible'
  ],
  [
    'Alleen de eigenaar of een editor kan mappen beheren',
    'Only the owner or an editor can manage folders',
    'Nur der Eigentümer oder ein Editor kann Ordner verwalten',
    'Solo el propietario o un editor puede gestionar carpetas'
  ],
  [
    'De map kon niet worden bijgewerkt',
    'The folder could not be updated',
    'Der Ordner konnte nicht aktualisiert werden',
    'No se pudo actualizar la carpeta'
  ],
  ['Naam gewijzigd', 'Name changed', 'Name geändert', 'Nombre cambiado'],
  ['Map gearchiveerd', 'Folder archived', 'Ordner archiviert', 'Carpeta archivada'],
  ['Map teruggezet', 'Folder restored', 'Ordner wiederhergestellt', 'Carpeta restaurada'],
  [
    'Nog geen mappen in dit keukenteam.',
    'No folders in this kitchen team yet.',
    'Noch keine Ordner in diesem Küchenteam.',
    'Aún no hay carpetas en este equipo de cocina.'
  ],
  ['1 uur', '1 hour', '1 Stunde', '1 hora'],
  [
    'Gedeeld door een gebruiker. Alleen de maker van het recept kan het bewerken.',
    'Shared by another user. Only the creator of the recipe can edit it.',
    'Von einem anderen Nutzer geteilt. Nur der Ersteller des Rezepts kann es bearbeiten.',
    'Compartida por otro usuario. Solo el autor de la receta puede editarla.'
  ],
  ['Hoelang?', 'For how long?', 'Wie lange?', '¿Durante cuánto tiempo?'],
  ['24 uur', '24 hours', '24 Stunden', '24 horas'],
  ['7 dagen', '7 days', '7 Tage', '7 días'],
  ['30 dagen', '30 days', '30 Tage', '30 días'],
  ['Onbeperkt', 'Unlimited', 'Unbegrenzt', 'Sin límite'],
  [
    'Overnemen kan onbeperkt, tot je het uitzet.',
    'Copying is possible until you turn it off.',
    'Übernehmen ist möglich, bis du es ausschaltest.',
    'Se puede copiar hasta que lo desactives.'
  ],
  ['Overnemen kan tot', 'Copying is possible until', 'Übernehmen ist möglich bis', 'Se puede copiar hasta el'],
  [
    'Ontvangers mogen dit recept overnemen',
    'Recipients may copy this recipe',
    'Empfänger dürfen dieses Rezept übernehmen',
    'Los destinatarios pueden copiar esta receta'
  ],
  [
    'Wie is ingelogd, kan het dan toevoegen aan de eigen recepten. Jouw recept blijft van jou.',
    'Anyone logged in can then add it to their own recipes. Your recipe stays yours.',
    'Wer angemeldet ist, kann es dann zu den eigenen Rezepten hinzufügen. Dein Rezept bleibt deins.',
    'Quien haya iniciado sesión puede añadirla a sus propias recetas. Tu receta sigue siendo tuya.'
  ],
  [
    'Ontvangers kunnen dit recept nu overnemen',
    'Recipients can now copy this recipe',
    'Empfänger können dieses Rezept jetzt übernehmen',
    'Los destinatarios ya pueden copiar esta receta'
  ],
  ['Overnemen staat uit', 'Copying is off', 'Übernehmen ist aus', 'Copiar está desactivado'],
  [
    'Instelling kon niet worden opgeslagen',
    'Setting could not be saved',
    'Einstellung konnte nicht gespeichert werden',
    'No se pudo guardar el ajuste'
  ],
  ['Toevoegen aan mijn recepten', 'Add to my recipes', 'Zu meinen Rezepten hinzufügen', 'Añadir a mis recetas'],
  ['Toegevoegd aan je recepten', 'Added to your recipes', 'Zu deinen Rezepten hinzugefügt', 'Añadida a tus recetas'],
  [
    'Het recept kon niet worden toegevoegd',
    'The recipe could not be added',
    'Das Rezept konnte nicht hinzugefügt werden',
    'No se pudo añadir la receta'
  ],
  [
    'Log in om recepten over te nemen',
    'Log in to copy recipes',
    'Melde dich an, um Rezepte zu übernehmen',
    'Inicia sesión para copiar recetas'
  ],
  [
    'Je hebt dit recept al overgenomen',
    'You already copied this recipe',
    'Du hast dieses Rezept schon übernommen',
    'Ya copiaste esta receta'
  ],
  ['Mijn kopie openen', 'Open my copy', 'Meine Kopie öffnen', 'Abrir mi copia'],
  ['Nog een kopie maken', 'Make another copy', 'Noch eine Kopie erstellen', 'Hacer otra copia'],
  [
    'Gedeeld recept. Voeg het toe aan je eigen recepten om het aan te passen.',
    'Shared recipe. Add it to your own recipes to change it.',
    'Geteiltes Rezept. Füge es zu deinen eigenen Rezepten hinzu, um es anzupassen.',
    'Receta compartida. Añádela a tus propias recetas para modificarla.'
  ],
  [
    'Log in of maak gratis een account; daarna staat het recept in je eigen bibliotheek.',
    'Log in or create a free account; the recipe then goes into your own library.',
    'Melde dich an oder erstelle kostenlos ein Konto; danach ist das Rezept in deiner eigenen Bibliothek.',
    'Inicia sesión o crea una cuenta gratis; después la receta estará en tu propia biblioteca.'
  ],
  [
    'Alle recepten downloaden naar Word of als back-up',
    'Download all recipes to Word or as a backup',
    'Alle Rezepte als Word oder Backup herunterladen',
    'Descargar todas las recetas en Word o como copia de seguridad'
  ],
  [
    'Gedeeld recept. Je kunt het bekijken, omrekenen en printen; alleen de maker kan het aanpassen.',
    'Shared recipe. You can view, scale and print it; only the creator can change it.',
    'Geteiltes Rezept. Du kannst es ansehen, umrechnen und drucken; nur der Ersteller kann es ändern.',
    'Receta compartida. Puedes verla, escalarla e imprimirla; solo su autor puede modificarla.'
  ],
  [
    'Dit gedeelde recept bestaat niet meer',
    'This shared recipe no longer exists',
    'Dieses geteilte Rezept existiert nicht mehr',
    'Esta receta compartida ya no existe'
  ],
  [
    'Dit gedeelde recept kon niet worden geladen',
    'This shared recipe could not be loaded',
    'Dieses geteilte Rezept konnte nicht geladen werden',
    'No se pudo cargar esta receta compartida'
  ],
  ['Gedeeld recept', 'Shared recipe', 'Geteiltes Rezept', 'Receta compartida'],
  [
    'Ook je eigen recepten zo overzichtelijk?',
    'Want your own recipes this clear?',
    'Deine eigenen Rezepte auch so übersichtlich?',
    '¿Quieres tus propias recetas así de claras?'
  ],
  [
    "Savour zet je Word-bestanden, PDF's en kladjes om in één receptenboek, op computer en telefoon, voor je hele keuken.",
    'Savour turns your Word files, PDFs and handwritten notes into one recipe book, on computer and phone, for your whole kitchen.',
    'Savour macht aus deinen Word-Dateien, PDFs und Notizzetteln ein Rezeptbuch, auf Computer und Handy, für deine ganze Küche.',
    'Savour convierte tus archivos de Word, PDF y notas en un solo recetario, en ordenador y móvil, para toda tu cocina.'
  ],
  ['Meer over Savour', 'More about Savour', 'Mehr über Savour', 'Más sobre Savour'],
  ['Naar Savour', 'Go to Savour', 'Zu Savour', 'Ir a Savour'],
  ['Uitnodiging voor', 'Invitation to', 'Einladung zu', 'Invitación a'],
  [
    'Maak een Savour-account of log in om verder te gaan. Na het inloggen word je lid als viewer: je kunt de recepten bekijken, printen en omrekenen. De eigenaar kan je daarna meer rechten geven.',
    'Create a Savour account or log in to continue. After logging in you join as a viewer: you can view, print and scale the recipes. The owner can give you more rights afterwards.',
    'Erstelle ein Savour-Konto oder melde dich an, um fortzufahren. Nach der Anmeldung bist du Mitglied als Betrachter: Du kannst die Rezepte ansehen, drucken und umrechnen. Der Eigentümer kann dir danach mehr Rechte geben.',
    'Crea una cuenta de Savour o inicia sesión para continuar. Al iniciar sesión te unes como lector: puedes ver, imprimir y escalar las recetas. El propietario puede darte más permisos después.'
  ],
  [
    'Ik bewaar mijn recepten in Savour, handig in de keuken. Probeer het via deze link, je krijgt 7 dagen Savour Pro gratis:',
    'I keep my recipes in Savour, handy in the kitchen. Try it with this link, you get 7 days of Savour Pro for free:',
    'Ich speichere meine Rezepte in Savour, praktisch in der Küche. Probier es über diesen Link, du bekommst 7 Tage Savour Pro gratis:',
    'Guardo mis recetas en Savour, muy práctico en la cocina. Pruébalo con este enlace, tienes 7 días de Savour Pro gratis:'
  ],
  [
    'Je bent uitgenodigd door een collega. Maak een account aan en probeer Savour Pro 7 dagen gratis.',
    'A colleague invited you. Create an account and try Savour Pro free for 7 days.',
    'Ein Kollege hat dich eingeladen. Erstelle ein Konto und teste Savour Pro 7 Tage gratis.',
    'Te ha invitado un colega. Crea una cuenta y prueba Savour Pro gratis durante 7 días.'
  ],
  ['Collega uitnodigen', 'Invite a colleague', 'Kollegen einladen', 'Invitar a un colega'],
  ['Nodig een collega uit', 'Invite a colleague', 'Lade einen Kollegen ein', 'Invita a un colega'],
  ['Collega’s uitgenodigd:', 'Colleagues invited:', 'Eingeladene Kollegen:', 'Colegas invitados:'],
  ['Delen via WhatsApp', 'Share via WhatsApp', 'Über WhatsApp teilen', 'Compartir por WhatsApp'],
  ['Delen via…', 'Share via…', 'Teilen über…', 'Compartir por…'],
  [
    'Mail, berichten of een andere app',
    'Email, messages or another app',
    'Mail, Nachrichten oder eine andere App',
    'Correo, mensajes u otra app'
  ],
  [
    'Link gekopieerd, plak hem in een bericht aan je collega',
    'Link copied, paste it into a message to your colleague',
    'Link kopiert, füge ihn in eine Nachricht an deinen Kollegen ein',
    'Enlace copiado, pégalo en un mensaje a tu colega'
  ],
  ['Kopieer deze link', 'Copy this link', 'Kopiere diesen Link', 'Copia este enlace'],
  ['Klaar', 'Done', 'Fertig', 'Listo'],
  [
    'Maak een account aan om collega’s uit te nodigen',
    'Create an account to invite colleagues',
    'Erstelle ein Konto, um Kollegen einzuladen',
    'Crea una cuenta para invitar a colegas'
  ],
  ['Mooi', 'Great', 'Super', 'Genial'],
  [
    'Al je recepten printen of downloaden',
    'Print or download all your recipes',
    'Alle Rezepte drucken oder herunterladen',
    'Imprimir o descargar todas tus recetas'
  ],
  [
    'Print al je recepten in de printopmaak van Savour, of download ze. Je recepten blijven daarnaast gewoon in Savour staan.',
    'Print all your recipes in the Savour print layout, or download them. Your recipes also simply stay in Savour.',
    'Drucke alle Rezepte im Druckformat von Savour oder lade sie herunter. Deine Rezepte bleiben außerdem in Savour.',
    'Imprime todas tus recetas con el formato de impresión de Savour o descárgalas. Tus recetas también siguen en Savour.'
  ],
  ['Alle recepten printen', 'Print all recipes', 'Alle Rezepte drucken', 'Imprimir todas las recetas'],
  ['Downloaden', 'Download', 'Herunterladen', 'Descargar'],
  ['Meer bronnen', 'More sources', 'Weitere Quellen', 'Más fuentes'],
  [
    'Nog geen keukenteams. Maak je eerste keukenteam met ＋ Nieuw keukenteam.',
    'No kitchen teams yet. Create your first one with ＋ New kitchen team.',
    'Noch keine Küchenteams. Erstelle dein erstes mit ＋ Neues Küchenteam.',
    'Aún no hay equipos de cocina. Crea el primero con ＋ Nuevo equipo de cocina.'
  ],
  [
    'Savour zet een kopie in het keukenteam. Je eigen recept blijft staan; wijzigingen in het team gelden alleen daar.',
    'Savour puts a copy in the kitchen team. Your own recipe stays; changes in the team only apply there.',
    'Savour legt eine Kopie im Küchenteam an. Dein eigenes Rezept bleibt; Änderungen im Team gelten nur dort.',
    'Savour pone una copia en el equipo de cocina. Tu propia receta se queda; los cambios en el equipo solo valen allí.'
  ],
  [
    'Je recept blijft van jou en staat ook in het keukenteam. Pas je het aan, dan verandert het op beide plekken.',
    'Your recipe stays yours and is also in the kitchen team. Change it and it changes in both places.',
    'Dein Rezept bleibt deins und steht auch im Küchenteam. Änderst du es, ändert es sich an beiden Stellen.',
    'Tu receta sigue siendo tuya y también está en el equipo de cocina. Si la cambias, cambia en los dos sitios.'
  ],
  [
    '1 recept in het keukenteam gezet',
    '1 recipe added to the kitchen team',
    '1 Rezept ins Küchenteam gelegt',
    '1 receta añadida al equipo de cocina'
  ],
  [
    'recepten in het keukenteam gezet',
    'recipes added to the kitchen team',
    'Rezepte ins Küchenteam gelegt',
    'recetas añadidas al equipo de cocina'
  ],
  [
    'Deze recepten staan al in het keukenteam',
    'These recipes are already in the kitchen team',
    'Diese Rezepte sind schon im Küchenteam',
    'Estas recetas ya están en el equipo de cocina'
  ],
  [
    '1 recept als kopie in het keukenteam gezet',
    '1 recipe copied to the kitchen team',
    '1 Rezept als Kopie ins Küchenteam gelegt',
    '1 receta copiada al equipo de cocina'
  ],
  [
    'recepten als kopie in het keukenteam gezet',
    'recipes copied to the kitchen team',
    'Rezepte als Kopie ins Küchenteam gelegt',
    'recetas copiadas al equipo de cocina'
  ],
  [
    '1 recept over om te controleren.',
    '1 recipe left to check.',
    '1 Rezept noch zu prüfen.',
    'Queda 1 receta por revisar.'
  ],
  ['Recept controleren', 'Check recipe', 'Rezept prüfen', 'Revisar receta'],
  ['Hulp en contact', 'Help and contact', 'Hilfe und Kontakt', 'Ayuda y contacto'],
  [
    'Recepten en mappen toevoegen en aanpassen, met Savour Pro',
    'Add and edit recipes and folders, with Savour Pro',
    'Rezepte und Ordner hinzufügen und bearbeiten, mit Savour Pro',
    'Añadir y editar recetas y carpetas, con Savour Pro'
  ],
  [
    'Print al je recepten in één keer in de printopmaak van Savour, of download een back-up. Met Savour Pro download je ze ook naar Word.',
    'Print all your recipes at once in the Savour print layout, or download a backup. With Savour Pro you also download them to Word.',
    'Drucke alle deine Rezepte auf einmal im Druckformat von Savour oder lade ein Backup herunter. Mit Savour Pro lädst du sie auch als Word herunter.',
    'Imprime todas tus recetas de una vez con el formato de impresión de Savour, o descarga una copia de seguridad. Con Savour Pro también las descargas en Word.'
  ],
  [
    'Een back-up van al je recepten downloaden',
    'Download a backup of all your recipes',
    'Ein Backup aller Rezepte herunterladen',
    'Descargar una copia de seguridad de todas tus recetas'
  ],
  [
    'Alle recepten downloaden naar Word',
    'Download all recipes to Word',
    'Alle Rezepte als Word herunterladen',
    'Descargar todas las recetas en Word'
  ],
  [
    'Recepten downloaden naar Word is onderdeel van Savour Pro',
    'Downloading recipes to Word is part of Savour Pro',
    'Rezepte als Word herunterladen gehört zu Savour Pro',
    'Descargar recetas en Word es parte de Savour Pro'
  ],
  [
    'Je recepten blijven altijd in Savour staan, ook zonder Pro: je kunt ze bekijken, printen en als back-up downloaden. Met Savour Pro download je ze ook naar Word.',
    'Your recipes always stay in Savour, even without Pro: you can view them, print them and download a backup. With Savour Pro you also download them to Word.',
    'Deine Rezepte bleiben immer in Savour, auch ohne Pro: Du kannst sie ansehen, drucken und als Backup herunterladen. Mit Savour Pro lädst du sie auch als Word herunter.',
    'Tus recetas siempre se quedan en Savour, también sin Pro: puedes verlas, imprimirlas y descargar una copia de seguridad. Con Savour Pro también las descargas en Word.'
  ],
  ['Word per recept', 'Word per recipe', 'Word pro Rezept', 'Word por receta'],
  [
    'Elk recept een eigen Word-bestand in de printopmaak, samen in een .zip',
    'Each recipe its own Word file in the print layout, together in a .zip',
    'Jedes Rezept als eigene Word-Datei im Druckformat, zusammen in einer .zip',
    'Cada receta en su propio archivo de Word con el formato de impresión, juntas en un .zip'
  ],
  [
    'Alles in één Word-bestand',
    'Everything in one Word file',
    'Alles in einer Word-Datei',
    'Todo en un archivo de Word'
  ],
  [
    'Eenvoudige opmaak: titel, opbrengst, ingrediënten en bereiding',
    'Simple layout: title, yield, ingredients and method',
    'Einfaches Layout: Titel, Ausbeute, Zutaten und Zubereitung',
    'Formato sencillo: título, rendimiento, ingredientes y elaboración'
  ],
  ['Back-up', 'Backup', 'Backup', 'Copia de seguridad'],
  [
    'Recepten en mappen als JSON-bestand',
    'Recipes and folders as a JSON file',
    'Rezepte und Ordner als JSON-Datei',
    'Recetas y carpetas como archivo JSON'
  ],
  [
    'Je hebt nog geen recepten om te printen',
    'You have no recipes to print yet',
    'Du hast noch keine Rezepte zum Drucken',
    'Aún no tienes recetas para imprimir'
  ],
  ['Recepten downloaden', 'Download recipes', 'Rezepte herunterladen', 'Descargar recetas'],
  [
    'Download al je recepten in één keer: als Word-document om te lezen of te printen, of als back-up met je recepten en mappen. Je recepten blijven daarnaast gewoon in Savour staan.',
    'Download all your recipes at once: as a Word document to read or print, or as a backup with your recipes and folders. Your recipes also simply stay in Savour.',
    'Lade alle Rezepte auf einmal herunter: als Word-Dokument zum Lesen oder Drucken, oder als Backup mit Rezepten und Ordnern. Deine Rezepte bleiben außerdem in Savour.',
    'Descarga todas tus recetas de una vez: como documento de Word para leer o imprimir, o como copia de seguridad con tus recetas y carpetas. Tus recetas también siguen en Savour.'
  ],
  ['Word-document', 'Word document', 'Word-Dokument', 'Documento de Word'],
  ['Back-up (JSON)', 'Backup (JSON)', 'Backup (JSON)', 'Copia de seguridad (JSON)'],
  [
    'Recepten downloaden is onderdeel van Savour Pro',
    'Downloading recipes is part of Savour Pro',
    'Rezepte herunterladen ist Teil von Savour Pro',
    'Descargar recetas forma parte de Savour Pro'
  ],
  [
    'Je recepten blijven altijd in Savour staan, ook zonder Pro: je kunt ze bekijken en printen. Met Savour Pro download je ze ook in één keer.',
    'Your recipes always stay in Savour, even without Pro: you can view and print them. With Savour Pro you can also download them all at once.',
    'Deine Rezepte bleiben immer in Savour, auch ohne Pro: Du kannst sie ansehen und drucken. Mit Savour Pro lädst du sie auch auf einmal herunter.',
    'Tus recetas siempre se quedan en Savour, también sin Pro: puedes verlas e imprimirlas. Con Savour Pro también las descargas todas de una vez.'
  ],
  [
    'Je hebt nog geen recepten om te downloaden',
    'You have no recipes to download yet',
    'Du hast noch keine Rezepte zum Herunterladen',
    'Aún no tienes recetas para descargar'
  ],
  ['App installeren', 'Install app', 'App installieren', 'Instalar app'],
  ['Savour als app', 'Savour as an app', 'Savour als App', 'Savour como app'],
  [
    'Zet Savour op het beginscherm van je telefoon, tablet of computer. Dan opent het als een eigen app, ook zonder internet.',
    'Put Savour on the home screen of your phone, tablet or computer. It then opens as its own app, even without internet.',
    'Lege Savour auf den Startbildschirm deines Handys, Tablets oder Computers. Dann öffnet es sich als eigene App, auch ohne Internet.',
    'Pon Savour en la pantalla de inicio de tu móvil, tableta u ordenador. Así se abre como una app propia, también sin internet.'
  ],
  [
    'Je gebruikt Savour al als app',
    'You are already using Savour as an app',
    'Du nutzt Savour bereits als App',
    'Ya estás usando Savour como app'
  ],
  [
    'Savour staat nu op je beginscherm',
    'Savour is now on your home screen',
    'Savour ist jetzt auf deinem Startbildschirm',
    'Savour ya está en tu pantalla de inicio'
  ],
  ['Begrepen', 'Got it', 'Verstanden', 'Entendido'],
  [
    'Savour op je beginscherm zetten',
    'Put Savour on your home screen',
    'Savour auf den Home-Bildschirm legen',
    'Poner Savour en tu pantalla de inicio'
  ],
  [
    '1. Tik onderaan in Safari op Delen (het vierkantje met de pijl omhoog).\n2. Kies “Zet op beginscherm”.\n3. Tik op “Voeg toe”.\n\nLog daarna één keer in met “Ingelogd blijven” aan. Dan werkt Savour ook zonder internet.',
    '1. In Safari, tap Share at the bottom (the square with the arrow pointing up).\n2. Choose “Add to Home Screen”.\n3. Tap “Add”.\n\nThen log in once with “Stay signed in” ticked. Savour then also works without internet.',
    '1. Tippe in Safari unten auf Teilen (das Quadrat mit dem Pfeil nach oben).\n2. Wähle „Zum Home-Bildschirm“.\n3. Tippe auf „Hinzufügen“.\n\nMelde dich danach einmal mit „Angemeldet bleiben“ an. Dann funktioniert Savour auch ohne Internet.',
    '1. En Safari, toca Compartir abajo (el cuadrado con la flecha hacia arriba).\n2. Elige «Añadir a pantalla de inicio».\n3. Toca «Añadir».\n\nDespués inicia sesión una vez con «Mantener la sesión iniciada» marcado. Así Savour también funciona sin internet.'
  ],
  [
    'Open Savour eerst in je browser',
    'Open Savour in your browser first',
    'Öffne Savour zuerst in deinem Browser',
    'Abre Savour primero en tu navegador'
  ],
  [
    'In deze ingebouwde browser kun je niets installeren. Tik op ••• of het menu en kies “Open in browser” (Safari of Chrome). Kies daar opnieuw “App installeren”.',
    'You cannot install anything in this built-in browser. Tap ••• or the menu and choose “Open in browser” (Safari or Chrome). Then choose “Install app” again there.',
    'In diesem eingebauten Browser kannst du nichts installieren. Tippe auf ••• oder das Menü und wähle „Im Browser öffnen“ (Safari oder Chrome). Wähle dort erneut „App installieren“.',
    'En este navegador integrado no se puede instalar nada. Toca ••• o el menú y elige «Abrir en el navegador» (Safari o Chrome). Allí elige otra vez «Instalar app».'
  ],
  [
    'Savour op je startscherm zetten',
    'Put Savour on your home screen',
    'Savour auf den Startbildschirm legen',
    'Poner Savour en tu pantalla de inicio'
  ],
  [
    'Tik rechtsboven in Chrome op ⋮ en kies “App installeren” of “Toevoegen aan startscherm”.\n\nLog daarna één keer in met “Ingelogd blijven” aan. Dan werkt Savour ook zonder internet.',
    'In Chrome, tap ⋮ at the top right and choose “Install app” or “Add to Home screen”.\n\nThen log in once with “Stay signed in” ticked. Savour then also works without internet.',
    'Tippe in Chrome oben rechts auf ⋮ und wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“.\n\nMelde dich danach einmal mit „Angemeldet bleiben“ an. Dann funktioniert Savour auch ohne Internet.',
    'En Chrome, toca ⋮ arriba a la derecha y elige «Instalar app» o «Añadir a pantalla de inicio».\n\nDespués inicia sesión una vez con «Mantener la sesión iniciada» marcado. Así Savour también funciona sin internet.'
  ],
  ['Savour als app installeren', 'Install Savour as an app', 'Savour als App installieren', 'Instalar Savour como app'],
  [
    'Kies in Safari bovenin Archief → “Voeg toe aan Dock”.',
    'In Safari, choose File → “Add to Dock” at the top.',
    'Wähle in Safari oben Ablage → „Zum Dock hinzufügen“.',
    'En Safari, elige Archivo → «Añadir al Dock» arriba.'
  ],
  [
    'Klik rechts in de adresbalk op het installatie-icoon (een schermpje met een pijl), of kies in het menu van je browser “Savour installeren”.',
    'Click the install icon on the right of the address bar (a small screen with an arrow), or choose “Install Savour” in your browser menu.',
    'Klicke rechts in der Adressleiste auf das Installationssymbol (ein Bildschirm mit Pfeil) oder wähle im Browsermenü „Savour installieren“.',
    'Haz clic en el icono de instalación a la derecha de la barra de direcciones (una pantalla con una flecha) o elige «Instalar Savour» en el menú del navegador.'
  ],
  [
    'Alleen zichtbaar voor beheerders: accounts, abonnementen, omzet en bezoekers.',
    'Only visible to administrators: accounts, subscriptions, revenue and visitors.',
    'Nur für Administratoren sichtbar: Konten, Abos, Umsatz und Besucher.',
    'Solo visible para administradores: cuentas, suscripciones, ingresos y visitas.'
  ],
  ['Naar het beheerscherm', 'Go to admin', 'Zur Verwaltung', 'Ir a administración'],
  ['Ingelogd blijven', 'Stay signed in', 'Angemeldet bleiben', 'Mantener la sesión iniciada'],
  // Inlogscherm op de telefoon (2026-11-06)
  [
    'Receptenplatform voor de professionele keuken',
    'Recipe platform for the professional kitchen',
    'Rezeptplattform für die Profiküche',
    'Plataforma de recetas para la cocina profesional'
  ],
  ['Ik heb al een account', 'I already have an account', 'Ich habe schon ein Konto', 'Ya tengo una cuenta'],
  ['of', 'or', 'oder', 'o'],
  ['Wachtwoord onthouden', 'Remember password', 'Passwort merken', 'Recordar contraseña'],
  ['Recepten printen', 'Print recipes', 'Rezepte drucken', 'Imprimir recetas'],
  [
    'Welke recepten wil je printen?',
    'Which recipes do you want to print?',
    'Welche Rezepte möchtest du drucken?',
    '¿Qué recetas quieres imprimir?'
  ],
  ['Zoek een recept', 'Search a recipe', 'Rezept suchen', 'Buscar una receta'],
  ['Niets', 'None', 'Keine', 'Nada'],
  ['Verder', 'Continue', 'Weiter', 'Continuar'],
  ['Overige recepten', 'Other recipes', 'Weitere Rezepte', 'Otras recetas'],
  [
    'Kies minstens één recept',
    'Choose at least one recipe',
    'Wähle mindestens ein Rezept',
    'Elige al menos una receta'
  ],
  [
    'Printen met het logo van je restaurant',
    "Printing with your restaurant's logo",
    'Drucken mit dem Logo deines Restaurants',
    'Imprimir con el logo de tu restaurante'
  ],
  ['Recept printen', 'Print recipe', 'Rezept drucken', 'Imprimir receta'],
  ["Met foto's", 'With photos', 'Mit Fotos', 'Con fotos'],
  ['Met voorblad en inhoud', 'With cover page and contents', 'Mit Deckblatt und Inhalt', 'Con portada e índice'],
  [
    'A5, voor een kleine map aan de pass',
    'A5, for a small binder at the pass',
    'A5, für eine kleine Mappe am Pass',
    'A5, para una carpeta pequeña en el pase'
  ],
  ['Papierformaat', 'Paper size', 'Papierformat', 'Tamaño del papel'],
  ['Gemaakt met Savour', 'Made with Savour', 'Erstellt mit Savour', 'Hecho con Savour'],
  ['Logo op prints', 'Logo on prints', 'Logo auf Ausdrucken', 'Logo en las impresiones'],
  ['Naam op de print', 'Name on the print', 'Name auf dem Ausdruck', 'Nombre en la impresión'],
  [
    'Bijv. Restaurant De Zwaan',
    'E.g. Restaurant The Swan',
    'Z. B. Restaurant Zum Schwan',
    'P. ej. Restaurante El Cisne'
  ],
  ['Logo kiezen', 'Choose logo', 'Logo wählen', 'Elegir logo'],
  ['Ander logo kiezen', 'Choose another logo', 'Anderes Logo wählen', 'Elegir otro logo'],
  ['Logo weghalen', 'Remove logo', 'Logo entfernen', 'Quitar logo'],
  ['Logo weghalen?', 'Remove logo?', 'Logo entfernen?', '¿Quitar el logo?'],
  ['Weghalen', 'Remove', 'Entfernen', 'Quitar'],
  [
    'Logo in zwart-wit printen (beter op een keukenprinter)',
    'Print logo in black and white (better on a kitchen printer)',
    'Logo schwarz-weiß drucken (besser auf einem Küchendrucker)',
    'Imprimir el logo en blanco y negro (mejor en una impresora de cocina)'
  ],
  [
    'Opgeslagen. Je volgende print heeft dit logo.',
    'Saved. Your next print will have this logo.',
    'Gespeichert. Dein nächster Ausdruck hat dieses Logo.',
    'Guardado. Tu próxima impresión llevará este logo.'
  ],
  ['Logo weggehaald', 'Logo removed', 'Logo entfernt', 'Logo quitado'],
  [
    'Opslaan lukte niet. Probeer een kleiner logo.',
    'Saving failed. Try a smaller logo.',
    'Speichern fehlgeschlagen. Versuche ein kleineres Logo.',
    'No se pudo guardar. Prueba con un logo más pequeño.'
  ],
  [
    'Je prints krijgen dan alleen de naam van je restaurant.',
    "Your prints will then only show your restaurant's name.",
    'Deine Ausdrucke zeigen dann nur den Namen deines Restaurants.',
    'Tus impresiones mostrarán solo el nombre de tu restaurante.'
  ],
  [
    'Dit logo staat op de prints van iedereen in je team.',
    'This logo appears on the prints of everyone in your team.',
    'Dieses Logo erscheint auf den Ausdrucken aller in deinem Team.',
    'Este logo aparece en las impresiones de todo tu equipo.'
  ],
  [
    'Dit logo staat bovenaan elke pagina die je print: het logo links, de naam in het midden.',
    'This logo appears at the top of every page you print: the logo on the left, the name in the centre.',
    'Dieses Logo steht oben auf jeder Seite, die du druckst: das Logo links, der Name in der Mitte.',
    'Este logo aparece arriba en cada página que imprimes: el logo a la izquierda, el nombre en el centro.'
  ],
  [
    'Logo op prints is binnenkort beschikbaar.',
    'Logo on prints is coming soon.',
    'Logo auf Ausdrucken ist bald verfügbar.',
    'El logo en las impresiones estará disponible pronto.'
  ],
  [
    'Met Savour Pro print je recepten en mappen met het logo en de naam van je restaurant bovenaan. In de demo kun je dit niet instellen.',
    "With Savour Pro you print recipes and folders with your restaurant's logo and name at the top. You can't set this up in the demo.",
    'Mit Savour Pro druckst du Rezepte und Mappen mit Logo und Namen deines Restaurants oben auf der Seite. In der Demo kannst du das nicht einrichten.',
    'Con Savour Pro imprimes recetas y carpetas con el logo y el nombre de tu restaurante arriba. En la demo no puedes configurarlo.'
  ],
  [
    'Print je recepturen als eigen receptenboek, met het logo en de naam van je restaurant bovenaan elke pagina. Dit is onderdeel van Savour Pro.',
    "Print your recipes as your own recipe book, with your restaurant's logo and name at the top of every page. This is part of Savour Pro.",
    'Drucke deine Rezepturen als eigenes Rezeptbuch, mit Logo und Namen deines Restaurants oben auf jeder Seite. Das ist Teil von Savour Pro.',
    'Imprime tus recetas como tu propio recetario, con el logo y el nombre de tu restaurante arriba en cada página. Forma parte de Savour Pro.'
  ],
  [
    'Voorbeeld van een geprinte pagina',
    'Preview of a printed page',
    'Vorschau einer gedruckten Seite',
    'Vista previa de una página impresa'
  ],
  ['Origineel kladje bekijken', 'View original note', 'Original-Notiz ansehen', 'Ver la nota original'],
  ['Origineel kladje', 'Original note', 'Original-Notiz', 'Nota original'],
  [
    'Zo stond het recept op papier, voordat Savour het las.',
    'This is how the recipe looked on paper, before Savour read it.',
    'So stand das Rezept auf Papier, bevor Savour es gelesen hat.',
    'Así estaba la receta en papel, antes de que Savour la leyera.'
  ],
  [
    'Het origineel kon niet worden geladen.',
    'The original could not be loaded.',
    'Das Original konnte nicht geladen werden.',
    'No se pudo cargar el original.'
  ],
  ['Offline', 'Offline', 'Offline', 'Sin conexión'],
  ['Abonnement en team', 'Subscription and organisation', 'Abo und Organisation', 'Suscripción y organización'],
  ['Opschonen', 'Clean up', 'Aufräumen', 'Limpiar'],
  [
    'Savour kijkt hier of er nummers voor receptnamen staan, zoals “12. Kalfsjus”, en of recepten dubbel in je bibliotheek staan. Je ziet altijd eerst wat er verandert.',
    'Savour checks here whether recipe names start with numbers, such as “12. Veal jus”, and whether recipes appear twice in your library. You always see what will change first.',
    'Savour prüft hier, ob Rezeptnamen mit Nummern beginnen, wie „12. Kalbsjus“, und ob Rezepte doppelt in deiner Bibliothek stehen. Du siehst immer zuerst, was sich ändert.',
    'Savour comprueba aquí si los nombres empiezan con números, como “12. Jugo de ternera”, y si hay recetas duplicadas en tu biblioteca. Siempre ves primero lo que cambia.'
  ],
  [
    '✓ Er is niets op te schonen: geen nummers voor receptnamen en geen dubbele recepten.',
    '✓ Nothing to clean up: no numbers before recipe names and no duplicate recipes.',
    '✓ Nichts aufzuräumen: keine Nummern vor Rezeptnamen und keine doppelten Rezepte.',
    '✓ No hay nada que limpiar: ningún número delante de los nombres y ninguna receta duplicada.'
  ],
  ['Welkom bij Savour', 'Welcome to Savour', 'Willkommen bei Savour', 'Bienvenido a Savour'],
  [
    'Je receptenboek is nog leeg. Zo vul je het: importeer je Word-bestanden of PDF’s in één keer, maak een foto van een handgeschreven kladje, of voer een recept zelf in. Daarna orden je alles in mappen en deel je het met je keukenteam.',
    'Your recipe book is still empty. Here is how to fill it: import your Word files or PDFs in one go, take a photo of a handwritten note, or enter a recipe yourself. Then organise everything in folders and share it with your kitchen team.',
    'Dein Rezeptbuch ist noch leer. So füllst du es: Importiere deine Word-Dateien oder PDFs auf einmal, mach ein Foto einer handschriftlichen Notiz oder gib ein Rezept selbst ein. Danach ordnest du alles in Ordnern und teilst es mit deinem Küchenteam.',
    'Tu recetario aún está vacío. Así lo llenas: importa tus archivos de Word o PDF de una vez, haz una foto de una nota escrita a mano o introduce una receta tú mismo. Después lo ordenas todo en carpetas y lo compartes con tu equipo de cocina.'
  ],
  ['Word of PDF importeren', 'Import Word or PDF', 'Word oder PDF importieren', 'Importar Word o PDF'],
  [
    'Ook honderden recepten tegelijk',
    'Even hundreds of recipes at once',
    'Auch Hunderte Rezepte auf einmal',
    'Incluso cientos de recetas a la vez'
  ],
  [
    'De AI leest het voor je uit (Savour Pro)',
    'The AI reads it for you (Savour Pro)',
    'Die KI liest es für dich aus (Savour Pro)',
    'La IA lo lee por ti (Savour Pro)'
  ],
  ['Zelf een recept invoeren', 'Enter a recipe yourself', 'Rezept selbst eingeben', 'Introducir una receta'],
  ['Eerst rondkijken', 'Look around first', 'Erst umsehen', 'Primero echar un vistazo'],
  [
    'Welkom bij Savour. Kies hieronder je wachtwoord',
    'Welcome to Savour. Choose your password below',
    'Willkommen bei Savour. Wähle unten dein Passwort',
    'Bienvenido a Savour. Elige tu contraseña abajo'
  ],
  [
    'Hoe krijgen mijn teamleden Pro?',
    'How do the members of my organisation get Pro?',
    'Wie bekommen die Mitglieder meiner Organisation Pro?',
    '¿Cómo obtienen Pro los miembros de mi organización?'
  ],
  [
    'Je voegt ze toe via Mijn team in het menu, of op je telefoon via Mijn account → Abonnement. Ze krijgen een uitnodiging per mail en hebben Savour Pro zodra ze inloggen of zich aanmelden met precies dat e-mailadres. Jij telt zelf als eerste plek mee.',
    'You add them via My team in the menu, or on your phone via My account → Subscription. They get an invitation by email and have Savour Pro as soon as they log in or sign up with exactly that email address. You count as the first seat yourself.',
    'Du fügst sie über Mein Team im Menü hinzu, oder am Handy über Mein Konto → Abo. Sie bekommen eine Einladung per E-Mail und haben Savour Pro, sobald sie sich mit genau dieser E-Mail-Adresse anmelden oder registrieren. Du selbst zählst als erster Platz.',
    'Los añades desde Mi equipo en el menú, o en el móvil desde Mi cuenta → Suscripción. Reciben una invitación por correo y tienen Savour Pro en cuanto inician sesión o se registran con exactamente ese correo. Tú cuentas como la primera plaza.'
  ],
  // Pro-pagina: menu heet nu Savour Pro (2026-11-02)
  [
    'In Mijn account → Savour Pro → Abonnement beheren. Daar wijzig je ook je betaalmethode en download je facturen.',
    'In My account → Savour Pro → Manage subscription. There you can also change your payment method and download invoices.',
    'Unter Mein Konto → Savour Pro → Abo verwalten. Dort änderst du auch die Zahlungsmethode und lädst Rechnungen herunter.',
    'En Mi cuenta → Savour Pro → Gestionar suscripción. Allí también cambias el método de pago y descargas facturas.'
  ],
  [
    'Je voegt ze toe via Mijn team in het menu, of op je telefoon via Mijn account → Savour Pro. Ze krijgen een uitnodiging per mail en hebben Savour Pro zodra ze inloggen of zich aanmelden met precies dat e-mailadres. Jij telt zelf als eerste plek mee.',
    'You add them via My team in the menu, or on your phone via My account → Savour Pro. They get an invitation by email and have Savour Pro as soon as they log in or sign up with exactly that email address. You count as the first seat yourself.',
    'Du fügst sie über Mein Team im Menü hinzu, oder am Handy über Mein Konto → Savour Pro. Sie bekommen eine Einladung per E-Mail und haben Savour Pro, sobald sie sich mit genau dieser E-Mail-Adresse anmelden oder registrieren. Du selbst zählst als erster Platz.',
    'Los añades desde Mi equipo en el menú, o en el móvil desde Mi cuenta → Savour Pro. Reciben una invitación por correo y tienen Savour Pro en cuanto inician sesión o se registran con exactamente ese correo. Tú cuentas como la primera plaza.'
  ],
  // ---- Teams: uitnodigen en uitleg (2026-10-23) ----
  ['Mijn team', 'My team', 'Mein Team', 'Mi equipo'],
  ["Collega's toevoegen", 'Add colleagues', 'Kollegen hinzufügen', 'Añadir compañeros'],
  ['Aan de slag', 'Get started', 'Los geht’s', 'Empezar'],
  ['Je team staat klaar', 'Your team is ready', 'Dein Team ist bereit', 'Tu equipo está lista'],
  [
    'Vul het e-mailadres van een collega in en kies Toevoegen.',
    'Enter a colleague’s email address and choose Add.',
    'Gib die E-Mail-Adresse eines Kollegen ein und wähle Hinzufügen.',
    'Introduce el correo de un compañero y elige Añadir.'
  ],
  [
    'Je collega krijgt een uitnodiging van ons per mail.',
    'Your colleague gets an invitation from us by email.',
    'Dein Kollege bekommt von uns eine Einladung per E-Mail.',
    'Tu compañero recibe una invitación nuestra por correo.'
  ],
  [
    'Je collega heeft Savour Pro zodra die inlogt of zich aanmeldt met precies dat e-mailadres. Vertrekt iemand, geef dan de plek vrij voor een ander.',
    'Your colleague has Savour Pro as soon as they log in or sign up with exactly that email address. If someone leaves, free up the seat for someone else.',
    'Dein Kollege hat Savour Pro, sobald er sich mit genau dieser E-Mail-Adresse anmeldet oder registriert. Geht jemand, gib den Platz für jemand anderen frei.',
    'Tu compañero tiene Savour Pro en cuanto inicia sesión o se registra con exactamente ese correo. Si alguien se va, libera la plaza para otra persona.'
  ],
  [
    'Je hebt Savour Pro via je team: onbeperkt recepten, keukenteams en AI voor handgeschreven kladjes. Je hoeft niets te betalen; dat regelt je team.',
    'You have Savour Pro through your team: unlimited recipes, kitchen teams and AI for handwritten notes. You do not have to pay anything; your team takes care of that.',
    'Du hast Savour Pro über dein Team: unbegrenzt Rezepte, Küchenteams und KI für handschriftliche Notizen. Du musst nichts bezahlen; das regelt dein Team.',
    'Tienes Savour Pro a través de tu equipo: recetas ilimitadas, equipos de cocina e IA para notas escritas a mano. No tienes que pagar nada; de eso se encarga tu equipo.'
  ],
  // ---- Camera: foto van een kladje (2026-10-23) ----
  ['Foto van een kladje', 'Photo of a note', 'Foto einer Notiz', 'Foto de una nota'],
  [
    'Maak met je camera een foto van een handgeschreven recept. De AI zet het om in een net recept.',
    'Take a photo of a handwritten recipe with your camera. The AI turns it into a clean recipe.',
    'Mach mit deiner Kamera ein Foto eines handgeschriebenen Rezepts. Die KI macht daraus ein sauberes Rezept.',
    'Haz una foto de una receta escrita a mano con tu cámara. La IA la convierte en una receta limpia.'
  ],
  ['Foto van je kladje', 'Photo of your note', 'Foto deiner Notiz', 'Foto de tu nota'],
  [
    'Leg het kladje plat, in goed licht, en fotografeer recht van boven.',
    'Lay the note flat, in good light, and photograph it straight from above.',
    'Leg die Notiz flach hin, in gutem Licht, und fotografiere gerade von oben.',
    'Coloca la nota plana, con buena luz, y fotografíala desde arriba.'
  ],
  ['Foto maken', 'Take photo', 'Foto aufnehmen', 'Hacer foto'],
  [
    'Bron: foto met je camera',
    'Source: photo from your camera',
    'Quelle: Foto mit deiner Kamera',
    'Fuente: foto con tu cámara'
  ],
  [
    'Camera niet beschikbaar. Kies een foto van je kladje.',
    'Camera not available. Choose a photo of your note.',
    'Kamera nicht verfügbar. Wähle ein Foto deiner Notiz.',
    'Cámara no disponible. Elige una foto de tu nota.'
  ],
  // ---- Veelgestelde vragen: gratis en Pro (2026-10-22) ----
  [
    '. Je kunt een recept zelf invoeren of een bron importeren. Na import controleer je de herkende gegevens voordat je ze opslaat.',
    '. You can enter a recipe yourself or import a source. After importing, you check the recognised details before saving.',
    '. Du kannst ein Rezept selbst eingeben oder eine Quelle importieren. Nach dem Import prüfst du die erkannten Angaben, bevor du sie speicherst.',
    '. Puedes introducir una receta tú mismo o importar una fuente. Después de importar, revisas los datos reconocidos antes de guardarlos.'
  ],
  ['Wat kan ik gratis?', 'What can I do for free?', 'Was kann ich kostenlos?', '¿Qué puedo hacer gratis?'],
  [
    'Met een gratis account bewaar je tot 100 recepten, importeer je Word, PDF en tekst met de Savour-lezer en ben je lid van de keukenteams van anderen. Nieuwe accounts proberen daarnaast 7 dagen Savour Pro gratis, zonder betaalgegevens; ook dan bewaar je tot 100 recepten.',
    "With a free account you store up to 100 recipes, import Word, PDF and text with the Savour reader and can be a member of other people's kitchen teams. New accounts also try Savour Pro free for 7 days, without payment details; during that time you also store up to 100 recipes.",
    'Mit einem kostenlosen Konto speicherst du bis zu 100 Rezepte, importierst Word, PDF und Text mit dem Savour-Leser und kannst Mitglied in Küchenteams anderer sein. Neue Konten testen außerdem 7 Tage Savour Pro kostenlos, ohne Zahlungsdaten; auch dann speicherst du bis zu 100 Rezepte.',
    'Con una cuenta gratuita guardas hasta 100 recetas, importas Word, PDF y texto con el lector de Savour y puedes ser miembro de equipos de cocina de otros. Las cuentas nuevas además prueban Savour Pro 7 días gratis, sin datos de pago; también entonces guardas hasta 100 recetas.'
  ],
  [
    'Wat krijg ik met Savour Pro?',
    'What do I get with Savour Pro?',
    'Was bekomme ich mit Savour Pro?',
    '¿Qué obtengo con Savour Pro?'
  ],
  [
    "Onbeperkt recepten, zelf keukenteams maken en je team uitnodigen, en AI-import van foto's, handgeschreven en gescande recepten. Voor een hele keuken is er Savour Zakelijk: hoe groter het team, hoe lager de prijs per persoon.",
    'Unlimited recipes, creating your own kitchen teams and inviting your team, and AI import of photos, handwritten and scanned recipes. For a whole kitchen there is Savour Business: the bigger the team, the lower the price per person.',
    'Unbegrenzt Rezepte, eigene Küchenteams erstellen und dein Team einladen, und KI-Import von Fotos, handschriftlichen und gescannten Rezepten. Für eine ganze Küche gibt es Savour Business: je größer das Team, desto niedriger der Preis pro Person.',
    'Recetas ilimitadas, crear tus propias equipos de cocina e invitar a tu equipo, e importación con IA de fotos y recetas manuscritas o escaneadas. Para una cocina entera hay Savour Empresa: cuanto mayor el equipo, menor el precio por persona.'
  ],
  [
    'Wat gebeurt er met mijn recepten als ik stop met Pro?',
    'What happens to my recipes if I stop Pro?',
    'Was passiert mit meinen Rezepten, wenn ich Pro beende?',
    '¿Qué pasa con mis recetas si dejo Pro?'
  ],
  [
    'Die blijven allemaal bewaard. Je eerste 100 recepten blijven open, de rest staat op slot tot je weer Pro hebt.',
    'They are all kept. Your first 100 recipes stay open, the rest is locked until you have Pro again.',
    'Sie bleiben alle gespeichert. Deine ersten 100 Rezepte bleiben offen, der Rest ist gesperrt, bis du wieder Pro hast.',
    'Todas quedan guardadas. Tus primeras 100 recetas siguen abiertas y el resto queda bloqueado hasta que vuelvas a tener Pro.'
  ],
  [
    'Savour Pro is voor jou kosteloos geactiveerd.',
    'Savour Pro has been activated for you free of charge.',
    'Savour Pro wurde für dich kostenlos aktiviert.',
    'Savour Pro se ha activado para ti sin coste.'
  ],
  [
    "Alles van Savour, met de Savour-lezer voor Word, PDF en tekst. AI-import (foto's, handgeschreven en gescande recepten) zit in Savour Pro.",
    'All of Savour, with the Savour reader for Word, PDF and text. AI import (photos, handwritten and scanned recipes) is part of Savour Pro.',
    'Alles von Savour, mit dem Savour-Leser für Word, PDF und Text. KI-Import (Fotos, handschriftliche und gescannte Rezepte) ist Teil von Savour Pro.',
    'Todo Savour, con el lector de Savour para Word, PDF y texto. La importación con IA (fotos, recetas manuscritas y escaneadas) forma parte de Savour Pro.'
  ],
  [
    'Je importeert met de Savour-lezer',
    'You import with the Savour reader',
    'Du importierst mit dem Savour-Leser',
    'Importas con el lector de Savour'
  ],
  [
    "Word, PDF en tekst met duidelijke kopjes (“Ingrediënten”, “Bereiding”) worden direct en gratis ingelezen. Foto's, handgeschreven en gescande recepten leest de AI: alleen in Savour Pro.",
    'Word, PDF and text with clear headings (“Ingredients”, “Method”) are read instantly and for free. Photos, handwritten and scanned recipes are read by the AI: only in Savour Pro.',
    'Word, PDF und Text mit klaren Überschriften („Zutaten“, „Zubereitung“) werden sofort und kostenlos eingelesen. Fotos, handschriftliche und gescannte Rezepte liest die KI: nur in Savour Pro.',
    'Word, PDF y texto con encabezados claros («Ingredientes», «Preparación») se leen al instante y gratis. Las fotos y recetas manuscritas o escaneadas las lee la IA: solo en Savour Pro.'
  ],
  ["Foto's lezen gaat met AI", 'Reading photos uses AI', 'Fotos werden mit KI gelesen', 'Leer fotos usa IA'],
  [
    'Dat is onderdeel van Savour Pro (vanaf €2,99 per maand). Met de gratis Savour-lezer importeer je Word, PDF en tekst.',
    'That is part of Savour Pro (from €2.99 per month). With the free Savour reader you import Word, PDF and text.',
    'Das ist Teil von Savour Pro (ab 2,99 € pro Monat). Mit dem kostenlosen Savour-Leser importierst du Word, PDF und Text.',
    'Forma parte de Savour Pro (desde 2,99 € al mes). Con el lector gratuito de Savour importas Word, PDF y texto.'
  ],
  [
    "Foto's lezen gaat met AI: alleen in Savour Pro.",
    'Reading photos uses AI: only in Savour Pro.',
    'Fotos werden mit KI gelesen: nur in Savour Pro.',
    'Leer fotos usa IA: solo en Savour Pro.'
  ],
  [
    "Gescande PDF's lezen gaat met AI: alleen in Savour Pro.",
    'Reading scanned PDFs uses AI: only in Savour Pro.',
    'Gescannte PDFs werden mit KI gelesen: nur in Savour Pro.',
    'Leer PDF escaneados usa IA: solo en Savour Pro.'
  ],
  [
    'AI-import is onderdeel van Savour Pro.',
    'AI import is part of Savour Pro.',
    'KI-Import ist Teil von Savour Pro.',
    'La importación con IA forma parte de Savour Pro.'
  ],
  [
    'Savour Pro is op deze server nog niet ingesteld.',
    'Savour Pro is not set up on this server yet.',
    'Savour Pro ist auf diesem Server noch nicht eingerichtet.',
    'Savour Pro aún no está configurado en este servidor.'
  ],
  [
    'Dit bestand bevat geen leesbare tekst.',
    'This file contains no readable text.',
    'Diese Datei enthält keinen lesbaren Text.',
    'Este archivo no contiene texto legible.'
  ],
  [
    'Pages-bestanden kunnen niet worden gelezen. Exporteer het in Pages als Word (.docx) of PDF.',
    'Pages files cannot be read. Export it from Pages as Word (.docx) or PDF.',
    'Pages-Dateien können nicht gelesen werden. Exportiere sie in Pages als Word (.docx) oder PDF.',
    'Los archivos de Pages no se pueden leer. Expórtalo desde Pages como Word (.docx) o PDF.'
  ],
  [
    'Dit ODT-bestand bevat geen leesbare tekst.',
    'This ODT file contains no readable text.',
    'Diese ODT-Datei enthält keinen lesbaren Text.',
    'Este archivo ODT no contiene texto legible.'
  ],
  [
    'ODT-importmodule kon niet worden geladen.',
    'The ODT import module could not be loaded.',
    'Das ODT-Importmodul konnte nicht geladen werden.',
    'No se pudo cargar el módulo de importación ODT.'
  ],
  [
    'In de demo kun je Savour Pro niet afsluiten.',
    'You cannot subscribe to Savour Pro in the demo.',
    'In der Demo kannst du Savour Pro nicht abschließen.',
    'En la demo no puedes contratar Savour Pro.'
  ],
  [
    'Betalen is nog niet ingesteld. Probeer het later opnieuw.',
    'Payments are not set up yet. Please try again later.',
    'Bezahlen ist noch nicht eingerichtet. Versuche es später erneut.',
    'Los pagos aún no están configurados. Inténtalo más tarde.'
  ],
  [
    'Abonnement beheren is nog niet ingesteld.',
    'Managing subscriptions is not set up yet.',
    'Abo-Verwaltung ist noch nicht eingerichtet.',
    'La gestión de suscripciones aún no está configurada.'
  ],
  [
    'Bedankt! Je abonnement wordt geactiveerd…',
    'Thank you! Your subscription is being activated…',
    'Danke! Dein Abo wird aktiviert…',
    '¡Gracias! Tu suscripción se está activando…'
  ],
  ['Welkom bij Savour Pro.', 'Welcome to Savour Pro.', 'Willkommen bei Savour Pro.', 'Bienvenido a Savour Pro.'],
  [
    'Je betaling wordt nog verwerkt. Kijk zo nog even in Instellingen.',
    'Your payment is still being processed. Check Settings again shortly.',
    'Deine Zahlung wird noch verarbeitet. Schau gleich noch einmal in die Einstellungen.',
    'Tu pago aún se está procesando. Vuelve a mirar en Ajustes en un momento.'
  ],
  ['Je hebt Savour Pro al.', 'You already have Savour Pro.', 'Du hast Savour Pro bereits.', 'Ya tienes Savour Pro.'],
  [
    'Afrekenen kon niet worden gestart. Probeer het later opnieuw.',
    'Checkout could not be started. Please try again later.',
    'Der Bezahlvorgang konnte nicht gestartet werden. Versuche es später erneut.',
    'No se pudo iniciar el pago. Inténtalo más tarde.'
  ],
  [
    'Er is nog geen abonnement om te beheren.',
    'There is no subscription to manage yet.',
    'Es gibt noch kein Abo zum Verwalten.',
    'Aún no hay ninguna suscripción que gestionar.'
  ],
  [
    'Abonnement beheren kon niet worden geopend.',
    'Subscription management could not be opened.',
    'Die Abo-Verwaltung konnte nicht geöffnet werden.',
    'No se pudo abrir la gestión de la suscripción.'
  ],
  ['Log eerst in.', 'Log in first.', 'Melde dich zuerst an.', 'Inicia sesión primero.'],
  ['Er ging iets mis.', 'Something went wrong.', 'Etwas ist schiefgelaufen.', 'Algo salió mal.'],
  ['Controleren', 'Check', 'Prüfen', 'Revisar'],
  [
    'Niet goed leesbaar, controleer:',
    'Not clearly readable, please check:',
    'Nicht gut lesbar, bitte prüfen:',
    'No se lee bien, revisa:'
  ],
  [
    'Niet volledig in de bron en daarom overgeslagen:',
    'Not complete in the source and therefore skipped:',
    'In der Quelle unvollständig und daher übersprungen:',
    'Incompleta en la fuente y por eso omitida:'
  ],
  [
    '. Maak een foto of bestand van het hele recept om het te importeren.',
    '. Take a photo or file of the whole recipe to import it.',
    '. Mache ein Foto oder eine Datei vom ganzen Rezept, um es zu importieren.',
    '. Haz una foto o un archivo de la receta completa para importarla.'
  ],
  [
    'Onleesbare stukken nagekeken?',
    'Checked the unclear parts?',
    'Unleserliche Stellen geprüft?',
    '¿Has revisado las partes ilegibles?'
  ],
  ['Ja, opslaan', 'Yes, save', 'Ja, speichern', 'Sí, guardar'],
  ['Zo las de AI het', 'How the AI read it', 'So hat die KI es gelesen', 'Así lo leyó la IA'],
  [
    'Staat alleen in de bereiding, niet bij de ingrediënten gezet:',
    'Only in the method, not added to the ingredients:',
    'Steht nur in der Zubereitung, nicht bei den Zutaten übernommen:',
    'Solo en la preparación, no añadido a los ingredientes:'
  ],
  [
    'Allergeenletters achter de ingrediënten weggehaald; ze staan in de beschrijving:',
    'Allergen letters removed after the ingredients; they are in the description:',
    'Allergenbuchstaben hinter den Zutaten entfernt; sie stehen in der Beschreibung:',
    'Letras de alérgenos quitadas tras los ingredientes; están en la descripción:'
  ],
  ['Letters laten staan', 'Keep the letters', 'Buchstaben behalten', 'Mantener las letras'],
  [
    'Allergeenletters blijven achter de ingrediënten staan.',
    'Allergen letters stay after the ingredients.',
    'Allergenbuchstaben bleiben hinter den Zutaten stehen.',
    'Las letras de alérgenos se quedan tras los ingredientes.'
  ],
  ['Toch weghalen', 'Remove anyway', 'Doch entfernen', 'Quitar de todos modos'],
  ['Automatisch verbeterd:', 'Corrected automatically:', 'Automatisch korrigiert:', 'Corregido automáticamente:'],
  ['Receptnamen opschonen', 'Tidy up recipe names', 'Rezeptnamen bereinigen', 'Limpiar nombres de recetas'],
  ['Nummers weghalen', 'Remove numbers', 'Nummern entfernen', 'Quitar números'],
  [
    '1 recept begint met een nummer, bijvoorbeeld',
    '1 recipe starts with a number, for example',
    '1 Rezept beginnt mit einer Nummer, zum Beispiel',
    '1 receta empieza con un número, por ejemplo'
  ],
  [
    '. Savour kan die nummers weghalen:',
    '. Savour can remove those numbers:',
    '. Savour kann diese Nummern entfernen:',
    '. Savour puede quitar esos números:'
  ],
  ['Gelezen met', 'Read with', 'Gelesen mit', 'Leído con'],
  ['↻ Draai foto', '↻ Rotate photo', '↻ Foto drehen', '↻ Girar foto'],
  [
    'Savour kiest per recept de meest waarschijnlijke. Je kunt ze daarna nalopen met "Categorieën voorstellen" op de pagina Categorieën.',
    'Savour picks the most likely one for each recipe. You can review them afterwards with "Suggest categories" on the Categories page.',
    'Savour wählt für jedes Rezept die wahrscheinlichste. Du kannst sie danach mit „Kategorien vorschlagen“ auf der Seite Kategorien prüfen.',
    'Savour elige la más probable para cada receta. Después puedes revisarlas con «Sugerir categorías» en la página Categorías.'
  ],
  ['Toch importeren', 'Import anyway', 'Trotzdem importieren', 'Importar de todos modos'],
  [
    'Toegevoegd als "Mogelijk onvolledig": controleer of er niets ontbreekt.',
    'Added as "Possibly incomplete": check that nothing is missing.',
    'Als „Möglicherweise unvollständig“ hinzugefügt: prüfe, ob nichts fehlt.',
    'Añadida como «Posiblemente incompleta»: comprueba que no falte nada.'
  ],
  ['Mogelijk onvolledig', 'Possibly incomplete', 'Möglicherweise unvollständig', 'Posiblemente incompleta'],
  ['8. Savour Pro', '8. Savour Pro', '8. Savour Pro', '8. Savour Pro'],
  [
    'Savour Pro is een betaald abonnement per maand of per jaar dat automatisch wordt verlengd tot je het opzegt. Opzeggen kan op elk moment via Mijn account; je houdt Savour Pro tot het einde van de betaalde periode. Savour Pro bevat maximaal 150 AI-imports per maand. Betalingen worden verwerkt door Stripe.',
    'Savour Pro is a paid monthly or yearly subscription that renews automatically until you cancel it. You can cancel at any time via My account; you keep Savour Pro until the end of the paid period. Savour Pro includes up to 150 AI imports per month. Payments are processed by Stripe.',
    'Savour Pro ist ein kostenpflichtiges Abo pro Monat, pro 3 Monate oder pro Jahr, das sich automatisch verlängert, bis du es kündigst. Du kannst jederzeit über Mein Konto kündigen; Savour Pro bleibt bis zum Ende des bezahlten Zeitraums aktiv. Savour Pro umfasst bis zu 150 KI-Importe pro Monat. Zahlungen werden von Stripe verarbeitet.',
    'Savour Pro es una suscripción de pago mensual o anual que se renueva automáticamente hasta que la canceles. Puedes cancelarla en cualquier momento desde Mi cuenta; mantienes Savour Pro hasta el final del periodo pagado. Savour Pro incluye hasta 150 importaciones con IA al mes. Los pagos los procesa Stripe.'
  ],
  ['8. Betalingen en AI', '8. Payments and AI', '8. Zahlungen und KI', '8. Pagos e IA'],
  [
    'Betalingen voor Savour Pro worden verwerkt door Stripe. Savour bewaart geen betaalgegevens zoals kaartnummers, alleen de status van je abonnement. Bij AI-import worden de bronnen die je aanlevert via OpenAI verwerkt om er receptgegevens van te maken.',
    'Payments for Savour Pro are processed by Stripe. Savour does not store payment details such as card numbers, only the status of your subscription. With AI import, the sources you provide are processed via OpenAI to turn them into recipe data.',
    'Zahlungen für Savour Pro werden von Stripe verarbeitet. Savour speichert keine Zahlungsdaten wie Kartennummern, nur den Status deines Abos. Beim KI-Import werden die von dir bereitgestellten Quellen über OpenAI verarbeitet, um daraus Rezeptdaten zu erstellen.',
    'Los pagos de Savour Pro los procesa Stripe. Savour no guarda datos de pago como números de tarjeta, solo el estado de tu suscripción. En la importación con IA, las fuentes que aportas se procesan mediante OpenAI para convertirlas en datos de receta.'
  ],
  [
    'De AI is op deze server niet ingesteld.',
    'AI is not set up on this server.',
    'Die KI ist auf diesem Server nicht eingerichtet.',
    'La IA no está configurada en este servidor.'
  ],
  [
    'Het OpenAI-tegoed is op.',
    'The OpenAI credit has run out.',
    'Das OpenAI-Guthaben ist aufgebraucht.',
    'El saldo de OpenAI se ha agotado.'
  ],
  ['Zonder AI · controleren', 'Without AI · check', 'Ohne KI · prüfen', 'Sin IA · revisar'],
  [
    '). Controleer titel, ingrediënten en bereiding extra goed.',
    '). Check the title, ingredients and method carefully.',
    '). Prüfe Titel, Zutaten und Zubereitung besonders gründlich.',
    '). Revisa con atención el título, los ingredientes y la preparación.'
  ],
  ['Geen recepten verwerkt.', 'No recipes processed.', 'Keine Rezepte verarbeitet.', 'No se procesó ninguna receta.'],
  ['Geen recepten verwerkt', 'No recipes processed', 'Keine Rezepte verarbeitet', 'No se procesó ninguna receta'],
  [
    'De naam past bij meerdere categorieën. Kies zelf waar het recept komt.',
    'The name matches several categories. Choose where the recipe goes.',
    'Der Name passt zu mehreren Kategorien. Wähle selbst, wohin das Rezept gehört.',
    'El nombre encaja con varias categorías. Elige dónde va la receta.'
  ],
  ['twijfel: kies zelf', 'unsure: choose yourself', 'unklar: selbst wählen', 'duda: elige tú'],
  [
    'Toevoegen via e-mailadres',
    'Add by email address',
    'Per E-Mail-Adresse hinzufügen',
    'Añadir por correo electrónico'
  ],
  ['naam@restaurant.nl', 'name@restaurant.com', 'name@restaurant.de', 'nombre@restaurante.es'],
  [
    'Heeft deze persoon al een Savour-account, dan is hij of zij direct lid. Zo niet, dan stuur je een uitnodiging per e-mail.',
    'If this person already has a Savour account, they become a member right away. If not, you send an invitation by email.',
    'Hat diese Person bereits ein Savour-Konto, ist sie sofort Mitglied. Wenn nicht, sendest du eine Einladung per E-Mail.',
    'Si esta persona ya tiene una cuenta de Savour, será miembro al instante. Si no, le envías una invitación por correo.'
  ],
  [
    'Of deel de uitnodigingslink, bijvoorbeeld via WhatsApp naar een telefoonnummer. Nadat iemand een account heeft gemaakt, kun je de rechten aanpassen.',
    'Or share the invitation link, for example via WhatsApp to a phone number. Once someone has created an account, you can adjust their permissions.',
    'Oder teile den Einladungslink, zum Beispiel per WhatsApp an eine Telefonnummer. Sobald jemand ein Konto erstellt hat, kannst du die Rechte anpassen.',
    'O comparte el enlace de invitación, por ejemplo por WhatsApp a un número de teléfono. Cuando alguien cree una cuenta, podrás ajustar sus permisos.'
  ],
  [
    'Alleen de eigenaar kan teamleden toevoegen',
    'Only the owner can add team members',
    'Nur der Eigentümer kann Teammitglieder hinzufügen',
    'Solo el propietario puede añadir miembros'
  ],
  [
    'Toevoegen via e-mail is nog niet beschikbaar: voer eerst de Supabase-update uit',
    'Adding by email is not available yet: run the Supabase update first',
    'Hinzufügen per E-Mail ist noch nicht verfügbar: führe zuerst das Supabase-Update aus',
    'Añadir por correo aún no está disponible: ejecuta primero la actualización de Supabase'
  ],
  [
    'Teamlid kon niet worden toegevoegd',
    'Team member could not be added',
    'Teammitglied konnte nicht hinzugefügt werden',
    'No se pudo añadir al miembro'
  ],
  [
    'Dit is je eigen e-mailadres',
    'This is your own email address',
    'Das ist deine eigene E-Mail-Adresse',
    'Este es tu propio correo'
  ],
  [
    'Stuur een uitnodiging per e-mail? Je eigen mailprogramma opent met de link. Na het aanmaken van een account opent de link de map.',
    'Send an invitation by email? Your own email app opens with the link. After creating an account, the link opens the folder.',
    'Eine Einladung per E-Mail senden? Dein E-Mail-Programm öffnet sich mit dem Link. Nach dem Erstellen eines Kontos öffnet der Link den Ordner.',
    '¿Enviar una invitación por correo? Se abrirá tu programa de correo con el enlace. Tras crear una cuenta, el enlace abre la carpeta.'
  ],
  ['Uitnodiging mailen', 'Email invitation', 'Einladung mailen', 'Enviar invitación'],
  [
    'Standaardcategorieën toevoegen?',
    'Add default categories?',
    'Standardkategorien hinzufügen?',
    '¿Añadir categorías estándar?'
  ],
  [
    'Standaardcategorieën toegevoegd',
    'Default categories added',
    'Standardkategorien hinzugefügt',
    'Categorías estándar añadidas'
  ],
  [
    'Standaardcategorieën konden niet worden toegevoegd',
    'Default categories could not be added',
    'Standardkategorien konnten nicht hinzugefügt werden',
    'No se pudieron añadir las categorías estándar'
  ],
  [
    'Je hebt alle standaardcategorieën al',
    'You already have all default categories',
    'Du hast bereits alle Standardkategorien',
    'Ya tienes todas las categorías estándar'
  ],
  ['Niets geselecteerd', 'Nothing selected', 'Nichts ausgewählt', 'Nada seleccionado'],
  [
    'Geen voorstellen: alle recepten passen al bij hun trefwoorden.',
    'No suggestions: all recipes already match their keywords.',
    'Keine Vorschläge: Alle Rezepte passen bereits zu ihren Stichwörtern.',
    'Sin sugerencias: todas las recetas ya coinciden con sus palabras clave.'
  ],
  ['trefwoord', 'keyword', 'Stichwort', 'palabra clave'],
  ['past ook bij', 'also matches', 'passt auch zu', 'también encaja con'],
  [
    'Categorieën konden niet worden aangepast',
    'Categories could not be updated',
    'Kategorien konnten nicht angepasst werden',
    'No se pudieron actualizar las categorías'
  ],
  [
    'Niet alle categorieën konden worden aangepast',
    'Not all categories could be updated',
    'Nicht alle Kategorien konnten angepasst werden',
    'No se pudieron actualizar todas las categorías'
  ],

  // ---- Gedeelde mappen ----
  ['Keukenteam', 'Kitchen team', 'Küchenteam', 'Equipo de cocina'],
  ['Keukenteam openen', 'Open kitchen team', 'Küchenteam öffnen', 'Abrir equipo de cocina'],
  [
    'Kies het keukenteam die je wilt openen.',
    'Choose the kitchen team you want to open.',
    'Wähle das Küchenteam, den du öffnen möchtest.',
    'Elige el equipo de cocina que quieres abrir.'
  ],
  ['＋ Nieuw keukenteam', '＋ New kitchen team', '＋ Neuer Küchenteam', '＋ Nuevo equipo de cocina'],
  [
    'Maak een map die je met je keukenteam kunt delen.',
    'Create a folder you can share with your kitchen team.',
    'Erstelle einen Ordner, den du mit deinem Küchenteam teilen kannst.',
    'Crea una carpeta para compartir con tu equipo de cocina.'
  ],
  ['Naam van het keukenteam', 'Name of the kitchen team', 'Name des Küchenteams', 'Nombre del equipo de cocina'],
  [
    'Bijv. Garde, Patisserie of Keuken algemeen',
    'E.g. Garde manger, Pastry or General kitchen',
    'Z. B. Garde-Manger, Patisserie oder Küche allgemein',
    'P. ej. Garde manger, Pastelería o Cocina general'
  ],
  ['Keukenteam maken', 'Create kitchen team', 'Küchenteam erstellen', 'Crear equipo de cocina'],
  ['Keukenteam beheren', 'Manage kitchen team', 'Küchenteam verwalten', 'Gestionar equipo de cocina'],
  ['Beheer keukenteam', 'Manage kitchen team', 'Küchenteam verwalten', 'Gestionar equipo de cocina'],
  ['Beheer', 'Manage', 'Verwalten', 'Gestionar'],
  [
    'Beheer de keukenteams die je met je team gebruikt. Kies welke in het menu staan en bepaal zelf de volgorde.',
    'Manage the kitchen teams you use with your team. Choose which appear in the menu and set the order yourself.',
    'Verwalte die Küchenteam deines Teams. Wähle, welche im Menü stehen, und bestimme die Reihenfolge.',
    'Gestiona las carpetas que compartes con tu equipo. Elige cuáles aparecen en el menú y su orden.'
  ],
  ['Keukenteams bijgewerkt', 'Kitchen teams updated', 'Küchenteams aktualisiert', 'Equipos de cocina actualizadas'],
  [
    'Nog geen keukenteams. Klik op “Keukenteam toevoegen”.',
    'No kitchen teams yet. Click “Add kitchen team”.',
    'Noch keine Küchenteams. Klicke auf „Küchenteam hinzufügen“.',
    'Aún no hay equipos de cocina. Haz clic en «Añadir equipo de cocina».'
  ],
  [
    'Nog geen keukenteams. Maak je eerste map aan.',
    'No kitchen teams yet. Create your first folder.',
    'Noch keine Küchenteams. Erstelle deinen ersten Ordner.',
    'Aún no hay equipos de cocina. Crea la primera.'
  ],
  ['Alle gedeelde recepten', 'All shared recipes', 'Alle geteilten Rezepte', 'Todas las recetas compartidas'],
  [
    'Geen gedeelde recepten voor deze selectie.',
    'No shared recipes for this selection.',
    'Keine geteilten Rezepte für diese Auswahl.',
    'No hay recetas compartidas para esta selección.'
  ],
  [
    'Dit keukenteam bevat geen recepten voor deze selectie.',
    'This kitchen team contains no recipes for this selection.',
    'Dieses Küchenteam enthält keine Rezepte für diese Auswahl.',
    'Este equipo de cocina no contiene recetas para esta selección.'
  ],
  [
    'Dit keukenteam bevat nog geen recepten',
    'This kitchen team does not contain any recipes yet',
    'Dieses Küchenteam enthält noch keine Rezepte',
    'Este equipo de cocina aún no contiene recetas'
  ],
  ['Recept toevoegen', 'Add recipe', 'Rezept hinzufügen', 'Añadir receta'],
  ['Team uitnodigen', 'Invite team', 'Team einladen', 'Invitar al equipo'],
  ['＋ Iemand uitnodigen', '＋ Invite someone', '＋ Jemanden einladen', '＋ Invitar a un miembro'],
  ['Map verlaten', 'Leave folder', 'Ordner verlassen', 'Abandonar carpeta'],
  ['Foto toevoegen', 'Add photo', 'Foto hinzufügen', 'Añadir foto'],
  ['Foto wijzigen', 'Change photo', 'Foto ändern', 'Cambiar foto'],
  ['Partnerpositie', 'Partner spot', 'Partnerplatz', 'Espacio para socios'],
  [
    'Adverteer hier richting professionele keukens.',
    'Advertise here to professional kitchens.',
    'Werbe hier bei Profiküchen.',
    'Anúnciate aquí ante cocinas profesionales.'
  ],
  [
    'Een rustige positie naast de dagelijkse workflow, zonder de recepten te onderbreken.',
    'A calm spot next to the daily workflow, without interrupting the recipes.',
    'Ein ruhiger Platz neben dem Arbeitsalltag, ohne die Rezepte zu unterbrechen.',
    'Un lugar discreto junto al trabajo diario, sin interrumpir las recetas.'
  ],
  [
    'Openbare uitnodigingslink',
    'Public invitation link',
    'Öffentlicher Einladungslink',
    'Enlace público de invitación'
  ],
  ['Link delen', 'Share link', 'Link teilen', 'Compartir enlace'],
  ['Keukenteam', 'Kitchen team', 'Küchenteam', 'Equipo de cocina'],
  ['Keukenteam toevoegen', 'Add kitchen team', 'Küchenteam hinzufügen', 'Añadir equipo de cocina'],
  [
    'Deel deze uitnodigingslink via WhatsApp, Telegram of e-mail. Nadat iemand een account heeft gemaakt, kun je de rechten aanpassen.',
    'Share this invitation link via WhatsApp, Telegram or email. Once someone has created an account, you can adjust their permissions.',
    'Teile diesen Einladungslink per WhatsApp, Telegram oder E-Mail. Sobald jemand ein Konto erstellt hat, kannst du die Rechte anpassen.',
    'Comparte este enlace por WhatsApp, Telegram o correo. Cuando alguien cree una cuenta, podrás ajustar sus permisos.'
  ],
  ['Uitnodigingslink gekopieerd', 'Invitation link copied', 'Einladungslink kopiert', 'Enlace de invitación copiado'],
  [
    'Owner beheert de map en de leden. Editor kan recepten en mappen toevoegen en uit de map halen. Viewer kan recepten bekijken, printen en omrekenen. Alleen de maker van een recept kan het zelf bewerken.',
    'The owner manages the folder and its members. Editors can add and remove recipes and folders. Viewers can view, print and scale recipes. Only a recipe’s creator can edit it.',
    'Der Eigentümer verwaltet den Ordner und die Mitglieder. Bearbeiter können Rezepte und Ordner hinzufügen und entfernen. Betrachter können Rezepte ansehen, drucken und umrechnen. Nur der Ersteller eines Rezepts kann es bearbeiten.',
    'El propietario gestiona la carpeta y sus miembros. Los editores pueden añadir y quitar recetas y carpetas. Los lectores pueden ver, imprimir y recalcular recetas. Solo el autor de una receta puede editarla.'
  ],
  ['Leden & rechten', 'Members & permissions', 'Mitglieder & Rechte', 'Miembros y permisos'],
  ['Algemeen', 'General', 'Allgemein', 'General'],
  [
    'Alleen de eigenaar kan de mapinstellingen wijzigen.',
    'Only the owner can change the folder settings.',
    'Nur der Eigentümer kann die Ordnereinstellungen ändern.',
    'Solo el propietario puede cambiar la configuración.'
  ],
  ['Keukenteam verwijderen', 'Delete kitchen team', 'Küchenteam löschen', 'Eliminar equipo de cocina'],
  ['Delen / uitnodigen', 'Share / invite', 'Teilen / einladen', 'Compartir / invitar'],
  [
    'Nog geen foto voor dit keukenteam.',
    'No photo for this kitchen team yet.',
    'Noch kein Foto für dieses Küchenteam.',
    'Aún no hay foto para este equipo de cocina.'
  ],
  ['← Terug naar keukenteam', '← Back to kitchen team', '← Zurück zum Küchenteam', '← Volver al equipo de cocina'],
  [
    '← Terug naar keukenteams',
    '← Back to kitchen teams',
    '← Zurück zu den Küchenteams',
    '← Volver a los equipos de cocina'
  ],
  [
    'Nieuwe map in keukenteam',
    'New folder in kitchen team',
    'Neuer Ordner im Küchenteam',
    'Nueva carpeta dentro del equipo de cocina'
  ],
  [
    'Bijv. Parties, Garde of Patisserie',
    'E.g. Sections, Garde manger or Pastry',
    'Z. B. Posten, Garde-Manger oder Patisserie',
    'P. ej. Partidas, Garde manger o Pastelería'
  ],
  [
    'Bepaal zelf hoe dit keukenteam wordt georganiseerd.',
    'Decide for yourself how this kitchen team is organised.',
    'Bestimme selbst, wie dieser Küchenteams organisiert wird.',
    'Decide tú cómo se organiza este equipo de cocina.'
  ],
  [
    'Recepten aan keukenteam toevoegen',
    'Add recipes to kitchen team',
    'Rezepte zum Küchenteam hinzufügen',
    'Añadir recetas al equipo de cocina'
  ],
  [
    'Recepten toegevoegd aan keukenteam',
    'Recipes added to kitchen team',
    'Rezepte zum Küchenteam hinzugefügt',
    'Recetas añadidas al equipo de cocina'
  ],
  [
    'Recept uit keukenteam verwijderd',
    'Recipe removed from kitchen team',
    'Rezept aus geteiltem Ordner entfernt',
    'Receta quitada del equipo de cocina'
  ],
  [
    'Recept kon niet aan het keukenteam worden toegevoegd',
    'Recipe could not be added to the kitchen team',
    'Rezept konnte nicht zum Küchenteam hinzugefügt werden',
    'No se pudo añadir la receta al equipo de cocina'
  ],
  [
    'Recept kon niet uit het keukenteam worden verwijderd',
    'Recipe could not be removed from the kitchen team',
    'Rezept konnte nicht aus dem Küchenteam entfernt werden',
    'No se pudo quitar la receta del equipo de cocina'
  ],
  [
    'Recept kon niet uit een keukenteam worden verwijderd',
    'Recipe could not be removed from a kitchen team',
    'Rezept konnte nicht aus einem Küchenteam entfernt werden',
    'No se pudo quitar la receta de un equipo de cocina'
  ],
  ['Keukenteam aangemaakt', 'Kitchen team created', 'Küchenteam erstellt', 'Equipo de cocina creada'],
  ['Keukenteam hernoemd', 'Kitchen team renamed', 'Küchenteam umbenannt', 'Equipo de cocina renombrada'],
  ['Keukenteam verwijderd', 'Kitchen team deleted', 'Küchenteam gelöscht', 'Equipo de cocina eliminada'],
  [
    'Keukenteam niet gevonden.',
    'Kitchen team not found.',
    'Küchenteam nicht gefunden.',
    'Equipo de cocina no encontrada.'
  ],
  [
    'Keukenteam kon niet worden aangemaakt',
    'Kitchen team could not be created',
    'Küchenteam konnte nicht erstellt werden',
    'No se pudo crear el equipo de cocina'
  ],
  [
    'Keukenteam kon niet worden geladen',
    'Kitchen team could not be loaded',
    'Küchenteam konnte nicht geladen werden',
    'No se pudo cargar el equipo de cocina'
  ],
  [
    'Keukenteam kon niet worden hernoemd',
    'Kitchen team could not be renamed',
    'Küchenteam konnte nicht umbenannt werden',
    'No se pudo renombrar el equipo de cocina'
  ],
  [
    'Keukenteam kon niet worden verwijderd',
    'Kitchen team could not be deleted',
    'Küchenteam konnte nicht gelöscht werden',
    'No se pudo eliminar el equipo de cocina'
  ],
  [
    'Keukenteams konden niet worden geladen.',
    'Kitchen teams could not be loaded.',
    'Küchenteams konnten nicht geladen werden.',
    'No se pudieron cargar los equipos de cocina.'
  ],
  [
    'Dit keukenteam bestaat al',
    'This kitchen team already exists',
    'Dieses Küchenteam existiert bereits',
    'Este equipo de cocina ya existe'
  ],
  [
    'Dit keukenteam bestaat niet meer of je hebt geen toegang.',
    'This kitchen team no longer exists or you do not have access.',
    'Dieses Küchenteam existiert nicht mehr oder du hast keinen Zugriff.',
    'Este equipo de cocina ya no existe o no tienes acceso.'
  ],
  [
    'Nieuwe naam voor dit keukenteam',
    'New name for this kitchen team',
    'Neuer Name für dieses Küchenteam',
    'Nuevo nombre para este equipo de cocina'
  ],
  [
    'Je hebt geen rechten om dit keukenteam te wijzigen',
    'You do not have permission to change this kitchen team',
    'Du hast keine Berechtigung, dieses Küchenteam zu ändern',
    'No tienes permiso para cambiar este equipo de cocina'
  ],
  [
    'Je hebt geen rechten om recepten toe te voegen',
    'You do not have permission to add recipes',
    'Du hast keine Berechtigung, Rezepte hinzuzufügen',
    'No tienes permiso para añadir recetas'
  ],
  [
    'Je hebt geen rechten om recepten toe te voegen aan dit keukenteam',
    'You do not have permission to add recipes to this kitchen team',
    'Du hast keine Berechtigung, diesem Küchenteam Rezepte hinzuzufügen',
    'No tienes permiso para añadir recetas a este equipo de cocina'
  ],
  [
    'Je hebt geen rechten om de foto te wijzigen',
    'You do not have permission to change the photo',
    'Du hast keine Berechtigung, das Foto zu ändern',
    'No tienes permiso para cambiar la foto'
  ],
  [
    'Alleen de eigenaar of een editor kan een map aanmaken',
    'Only the owner or an editor can create a folder',
    'Nur der Eigentümer oder ein Bearbeiter kann einen Ordner erstellen',
    'Solo el propietario o un editor puede crear una carpeta'
  ],
  [
    'Eigenaar kon niet worden toegevoegd',
    'Owner could not be added',
    'Eigentümer konnte nicht hinzugefügt werden',
    'No se pudo añadir al propietario'
  ],
  ['Foto opgeslagen', 'Photo saved', 'Foto gespeichert', 'Foto guardada'],
  [
    'Foto kon niet worden opgeslagen',
    'Photo could not be saved',
    'Foto konnte nicht gespeichert werden',
    'No se pudo guardar la foto'
  ],
  [
    'Foto kon niet worden gelezen',
    'Photo could not be read',
    'Foto konnte nicht gelesen werden',
    'No se pudo leer la foto'
  ],
  ['Rechten aangepast', 'Permissions updated', 'Rechte angepasst', 'Permisos actualizados'],
  [
    'Rechten konden niet worden aangepast',
    'Permissions could not be updated',
    'Rechte konnten nicht angepasst werden',
    'No se pudieron actualizar los permisos'
  ],
  ['Teamlid verwijderd', 'Team member removed', 'Teammitglied entfernt', 'Miembro eliminado'],
  [
    'Teamlid kon niet worden verwijderd',
    'Team member could not be removed',
    'Teammitglied konnte nicht entfernt werden',
    'No se pudo eliminar al miembro'
  ],
  [
    'Je hebt het keukenteam verlaten',
    'You have left the kitchen team',
    'Du hast das Küchenteam verlassen',
    'Has abandonado el equipo de cocina'
  ],
  [
    'Je kon het keukenteam niet verlaten',
    'You could not leave the kitchen team',
    'Du konntest das Küchenteam nicht verlassen',
    'No has podido abandonar el equipo de cocina'
  ],
  [
    'Je kon niet aan het keukenteam worden toegevoegd. Vraag een nieuwe uitnodigingslink.',
    'You could not be added to the kitchen team. Ask for a new invitation link.',
    'Du konntest dem Küchenteam nicht hinzugefügt werden. Bitte um einen neuen Einladungslink.',
    'No se te pudo añadir al equipo de cocina. Pide un nuevo enlace de invitación.'
  ],
  [
    'Dit is je eigen keukenteam.',
    'This is your own kitchen team.',
    'Das ist dein eigener Küchenteam.',
    'Esta es tu propio equipo de cocina.'
  ],
  [
    'De recepten van dit teamlid verdwijnen uit het keukenteam.',
    'This team member’s recipes will disappear from the kitchen team.',
    'Die Rezepte dieses Teammitglieds verschwinden aus dem Küchenteam.',
    'Las recetas de este miembro desaparecerán del equipo de cocina.'
  ],
  [
    'Je eigen recepten blijven in je bibliotheek.',
    'Your own recipes stay in your library.',
    'Deine eigenen Rezepte bleiben in deiner Bibliothek.',
    'Tus recetas siguen en tu biblioteca.'
  ],
  [
    'Het keukenteam en de indeling worden verwijderd. Je persoonlijke recepten blijven behouden.',
    'The kitchen team and its layout will be deleted. Your personal recipes are kept.',
    'Der Küchenteams und seine Struktur werden gelöscht. Deine persönlichen Rezepte bleiben erhalten.',
    'Se eliminarán el equipo de cocina y su organización. Tus recetas personales se conservan.'
  ],

  // ---- Uitnodiging en openbare pagina's ----
  ['Savour · Keukenteam', 'Savour · Kitchen team', 'Savour · Küchenteam', 'Savour · Equipo de cocina'],
  ['Savour · Recept', 'Savour · Recipe', 'Savour · Rezept', 'Savour · Receta'],
  [
    'Je bent uitgenodigd om mee te werken in een gedeelde receptenmap van Savour.',
    'You have been invited to collaborate in a shared Savour recipe folder.',
    'Du wurdest eingeladen, in einem geteilten Savour-Rezeptordner mitzuarbeiten.',
    'Te han invitado a colaborar en una carpeta de recetas compartida de Savour.'
  ],
  [
    'Maak een Savour-account of log in om verder te gaan. Na het inloggen word je lid als viewer: je kunt de recepten bekijken, printen en omrekenen. De eigenaar kan je daarna ook laten toevoegen.',
    'Create a Savour account or log in to continue. After logging in you join as a viewer: you can view, print and scale the recipes. The owner can then allow you to add recipes too.',
    'Erstelle ein Savour-Konto oder melde dich an, um fortzufahren. Nach der Anmeldung bist du Betrachter: du kannst die Rezepte ansehen, drucken und umrechnen. Der Eigentümer kann dir danach auch das Hinzufügen erlauben.',
    'Crea una cuenta de Savour o inicia sesión para continuar. Al entrar te unes como lector: puedes ver, imprimir y recalcular las recetas. Después, el propietario puede permitirte añadir recetas.'
  ],
  ['Uitnodiging niet gevonden', 'Invitation not found', 'Einladung nicht gefunden', 'Invitación no encontrada'],
  [
    'Deze gedeelde-mapuitnodiging bestaat niet meer.',
    'This shared folder invitation no longer exists.',
    'Diese Einladung existiert nicht mehr.',
    'Esta invitación ya no existe.'
  ],
  ['Uitnodiging niet beschikbaar', 'Invitation unavailable', 'Einladung nicht verfügbar', 'Invitación no disponible'],
  [
    'De uitnodiging kon niet worden geladen.',
    'The invitation could not be loaded.',
    'Die Einladung konnte nicht geladen werden.',
    'No se pudo cargar la invitación.'
  ],
  ['Recept niet beschikbaar', 'Recipe unavailable', 'Rezept nicht verfügbar', 'Receta no disponible'],
  ['Recept niet gevonden', 'Recipe not found', 'Rezept nicht gefunden', 'Receta no encontrada'],
  [
    'Deze openbare receptlink bestaat niet meer.',
    'This public recipe link no longer exists.',
    'Dieser öffentliche Rezeptlink existiert nicht mehr.',
    'Este enlace público ya no existe.'
  ],
  [
    'De openbare receptpagina kon niet worden geladen.',
    'The public recipe page could not be loaded.',
    'Die öffentliche Rezeptseite konnte nicht geladen werden.',
    'No se pudo cargar la página pública de la receta.'
  ],
  ['← Terug naar Savour', '← Back to Savour', '← Zurück zu Savour', '← Volver a Savour'],
  [
    'Deze pagina wordt voorbereid.',
    'This page is being prepared.',
    'Diese Seite wird vorbereitet.',
    'Esta página se está preparando.'
  ],

  // ---- Inloggen en account ----
  ['Account aanmaken', 'Create account', 'Konto erstellen', 'Crear cuenta'],
  ['Wachtwoord vergeten?', 'Forgot password?', 'Passwort vergessen?', '¿Has olvidado tu contraseña?'],
  [
    'Log in om je persoonlijke receptenbibliotheek te openen.',
    'Log in to open your personal recipe library.',
    'Melde dich an, um deine Rezeptbibliothek zu öffnen.',
    'Inicia sesión para abrir tu biblioteca de recetas.'
  ],
  [
    'Maak een account aan om je persoonlijke receptenbibliotheek te openen.',
    'Create an account to open your personal recipe library.',
    'Erstelle ein Konto, um deine Rezeptbibliothek zu öffnen.',
    'Crea una cuenta para abrir tu biblioteca de recetas.'
  ],
  [
    'Veilig inloggen met je Savour-account via Supabase.',
    'Log in securely with your Savour account via Supabase.',
    'Sicher mit deinem Savour-Konto über Supabase anmelden.',
    'Inicia sesión de forma segura con tu cuenta de Savour mediante Supabase.'
  ],
  [
    'Vul e-mailadres en wachtwoord in',
    'Enter your email address and password',
    'Gib E-Mail-Adresse und Passwort ein',
    'Introduce tu correo y contraseña'
  ],
  [
    'Vul voornaam en achternaam in',
    'Enter your first and last name',
    'Gib Vor- und Nachnamen ein',
    'Introduce nombre y apellidos'
  ],
  [
    'Vul eerst je e-mailadres in',
    'Enter your email address first',
    'Gib zuerst deine E-Mail-Adresse ein',
    'Introduce primero tu correo'
  ],
  [
    'Vul een geldig e-mailadres in',
    'Enter a valid email address',
    'Gib eine gültige E-Mail-Adresse ein',
    'Introduce un correo válido'
  ],
  ['Inloggen is mislukt', 'Login failed', 'Anmeldung fehlgeschlagen', 'Error al iniciar sesión'],
  [
    'Account aangemaakt — controleer je e-mail om te bevestigen',
    'Account created — check your email to confirm',
    'Konto erstellt — prüfe deine E-Mails zur Bestätigung',
    'Cuenta creada: revisa tu correo para confirmarla'
  ],
  [
    'Er zijn tijdelijk te veel registratie-e-mails aangevraagd. Probeer het later opnieuw.',
    'Too many sign-up emails have been requested. Please try again later.',
    'Es wurden vorübergehend zu viele Registrierungs-E-Mails angefordert. Versuche es später erneut.',
    'Se han solicitado demasiados correos de registro. Inténtalo más tarde.'
  ],
  [
    'Controleer je e-mail voor een link om je wachtwoord opnieuw in te stellen',
    'Check your email for a link to reset your password',
    'Prüfe deine E-Mails auf einen Link zum Zurücksetzen deines Passworts',
    'Revisa tu correo para restablecer la contraseña'
  ],
  [
    'Wachtwoord herstellen is mislukt',
    'Password reset failed',
    'Zurücksetzen des Passworts fehlgeschlagen',
    'No se pudo restablecer la contraseña'
  ],
  [
    'Deze link is ongeldig of verlopen. Vraag een nieuwe aan.',
    'This link is invalid or has expired. Request a new one.',
    'Dieser Link ist ungültig oder abgelaufen. Fordere einen neuen an.',
    'Este enlace no es válido o ha caducado. Solicita uno nuevo.'
  ],
  [
    'Kies hieronder een nieuw wachtwoord',
    'Choose a new password below',
    'Wähle unten ein neues Passwort',
    'Elige abajo una nueva contraseña'
  ],
  ['ACCOUNT GEACTIVEERD', 'ACCOUNT ACTIVATED', 'KONTO AKTIVIERT', 'CUENTA ACTIVADA'],
  ['Welkom bij Savour.', 'Welcome to Savour.', 'Willkommen bei Savour.', 'Bienvenido a Savour.'],
  [
    'Je account is succesvol geactiveerd.',
    'Your account has been activated.',
    'Dein Konto wurde aktiviert.',
    'Tu cuenta se ha activado.'
  ],
  [
    'Je bent klaar om je recepten te organiseren, nieuwe recepturen toe te voegen en Savour in te richten zoals jouw keuken werkt.',
    'You are ready to organise your recipes, add new ones and set up Savour the way your kitchen works.',
    'Du kannst jetzt deine Rezepte organisieren, neue hinzufügen und Savour so einrichten, wie deine Küche arbeitet.',
    'Ya puedes organizar tus recetas, añadir nuevas y configurar Savour como trabaja tu cocina.'
  ],
  ['Naar Savour →', 'Go to Savour →', 'Zu Savour →', 'Ir a Savour →'],
  [
    'Van kladje naar een recept dat klopt.',
    'From scribbled note to a recipe that works.',
    'Vom Notizzettel zum Rezept, das stimmt.',
    'De la nota en sucio a una receta que funciona.'
  ],
  [
    'Voeg een foto toe en bepaal zelf welke uitsnede zichtbaar is.',
    'Add a photo and choose which part is visible.',
    'Füge ein Foto hinzu und wähle den sichtbaren Ausschnitt.',
    'Añade una foto y elige qué parte se ve.'
  ],
  ['Foto kiezen', 'Choose photo', 'Foto wählen', 'Elegir foto'],
  ['Foto uitsnijden', 'Crop photo', 'Foto zuschneiden', 'Recortar foto'],
  [
    'Sleep de foto met je muis om het mooiste deel binnen het kader te plaatsen.',
    'Drag the photo to place the best part inside the frame.',
    'Ziehe das Foto, um den schönsten Teil in den Rahmen zu setzen.',
    'Arrastra la foto para encuadrar la mejor parte.'
  ],
  ['Inzoomen', 'Zoom in', 'Vergrößern', 'Acercar'],
  ['Uitzoomen', 'Zoom out', 'Verkleinern', 'Alejar'],
  ['Uitsnede opslaan', 'Save crop', 'Ausschnitt speichern', 'Guardar recorte'],
  ['Profielfoto opgeslagen', 'Profile photo saved', 'Profilfoto gespeichert', 'Foto de perfil guardada'],
  [
    'Profielfoto kon niet worden opgeslagen',
    'Profile photo could not be saved',
    'Profilfoto konnte nicht gespeichert werden',
    'No se pudo guardar la foto de perfil'
  ],
  ['Bijv. Chef-kok', 'E.g. Head chef', 'Z. B. Küchenchef', 'P. ej. Jefe de cocina'],
  ['Wachtwoord veranderen', 'Change password', 'Passwort ändern', 'Cambiar contraseña'],
  ['Wachtwoord gewijzigd', 'Password changed', 'Passwort geändert', 'Contraseña cambiada'],
  [
    'Wachtwoord kon niet worden gewijzigd',
    'Password could not be changed',
    'Passwort konnte nicht geändert werden',
    'No se pudo cambiar la contraseña'
  ],
  [
    'Vul eerst een nieuw wachtwoord in',
    'Enter a new password first',
    'Gib zuerst ein neues Passwort ein',
    'Introduce primero una nueva contraseña'
  ],
  [
    'Een wachtwoord moet minimaal 6 tekens bevatten',
    'A password must contain at least 6 characters',
    'Ein Passwort muss mindestens 6 Zeichen haben',
    'La contraseña debe tener al menos 6 caracteres'
  ],
  ['Account opgeslagen', 'Account saved', 'Konto gespeichert', 'Cuenta guardada'],
  [
    'Account kon niet worden opgeslagen',
    'Account could not be saved',
    'Konto konnte nicht gespeichert werden',
    'No se pudo guardar la cuenta'
  ],
  [
    'E-mailadres kon niet worden gewijzigd',
    'Email address could not be changed',
    'E-Mail-Adresse konnte nicht geändert werden',
    'No se pudo cambiar el correo'
  ],
  [
    'Controleer je nieuwe e-mailadres om de wijziging te bevestigen',
    'Check your new email address to confirm the change',
    'Prüfe deine neue E-Mail-Adresse, um die Änderung zu bestätigen',
    'Revisa tu nuevo correo para confirmar el cambio'
  ],
  [
    'Kies wat in jouw keuken het prettigst leest. Je keuze wordt bewaard in je account.',
    'Choose what reads best in your kitchen. Your choice is saved in your account.',
    'Wähle, was in deiner Küche am besten lesbar ist. Deine Wahl wird in deinem Konto gespeichert.',
    'Elige lo que mejor se lee en tu cocina. Tu elección se guarda en tu cuenta.'
  ],
  [
    'Weergave kon niet worden bewaard',
    'Appearance could not be saved',
    'Darstellung konnte nicht gespeichert werden',
    'No se pudo guardar la apariencia'
  ],
  ['Account verwijderen', 'Delete account', 'Konto löschen', 'Eliminar cuenta'],
  [
    'Verwijder je account en je persoonlijke recepten, mappen, favorieten en profielgegevens. Deze actie kan niet ongedaan worden gemaakt.',
    'Delete your account and your personal recipes, folders, favourites and profile data. This cannot be undone.',
    'Lösche dein Konto und deine Rezepte, Ordner, Favoriten und Profildaten. Dies kann nicht rückgängig gemacht werden.',
    'Elimina tu cuenta y tus recetas, carpetas, favoritos y datos de perfil. No se puede deshacer.'
  ],
  [
    'Account definitief verwijderen',
    'Delete account permanently',
    'Konto endgültig löschen',
    'Eliminar cuenta definitivamente'
  ],
  [
    'Weet je zeker dat je je account definitief wilt verwijderen?',
    'Are you sure you want to delete your account permanently?',
    'Möchtest du dein Konto wirklich endgültig löschen?',
    '¿Seguro que quieres eliminar tu cuenta definitivamente?'
  ],
  [
    'Je persoonlijke recepten, mappen, favorieten en profielgegevens worden verwijderd. Deze actie kan niet ongedaan worden gemaakt.',
    'Your personal recipes, folders, favourites and profile data will be deleted. This cannot be undone.',
    'Deine Rezepte, Ordner, Favoriten und Profildaten werden gelöscht. Dies kann nicht rückgängig gemacht werden.',
    'Se eliminarán tus recetas, carpetas, favoritos y datos de perfil. No se puede deshacer.'
  ],
  ['Account verwijderd', 'Account deleted', 'Konto gelöscht', 'Cuenta eliminada'],
  [
    'Account kon niet worden verwijderd',
    'Account could not be deleted',
    'Konto konnte nicht gelöscht werden',
    'No se pudo eliminar la cuenta'
  ],

  // ---- Landingspagina ----
  [
    'Professioneel receptbeheer · gebouwd voor chefs',
    'Professional recipe management · built for chefs',
    'Professionelle Rezeptverwaltung · für Köche gemacht',
    'Gestión profesional de recetas · hecha para chefs'
  ],
  ['Van kladje naar', 'From scribbled note to', 'Vom Notizzettel zum', 'De la nota en sucio a'],
  ['een recept dat klopt.', 'a recipe that works.', 'Rezept, das stimmt.', 'una receta que funciona.'],
  [
    'Savour brengt al je recepturen samen, structureert handgeschreven notities met AI en helpt je je keuken te organiseren zoals jij werkt.',
    'Savour brings all your recipes together, structures handwritten notes with AI and helps you organise your kitchen the way you work.',
    'Savour bringt alle deine Rezepturen zusammen, strukturiert handschriftliche Notizen mit KI und hilft dir, deine Küche so zu organisieren, wie du arbeitest.',
    'Savour reúne todas tus recetas, estructura notas manuscritas con IA y te ayuda a organizar tu cocina a tu manera.'
  ],
  ['Direct bekijken', 'See it now', 'Direkt ansehen', 'Verlo ahora'],
  ['Bekijk de demo', 'View the demo', 'Demo ansehen', 'Ver la demo'],
  [
    '21 echte recepten · A–Z · mappen · categorieën',
    '21 real recipes · A–Z · folders · categories',
    '21 echte Rezepte · A–Z · Ordner · Kategorien',
    '21 recetas reales · A–Z · carpetas · categorías'
  ],
  [
    'Recepten zoals ze in een professionele keuken horen.',
    'Recipes the way a professional kitchen needs them.',
    'Rezepte, wie sie in eine Profiküche gehören.',
    'Recetas como las necesita una cocina profesional.'
  ],
  [
    'Een goed recept moet niet ergens in een map liggen, op een losse pagina staan of verstopt zitten in een WhatsApp-bericht.',
    'A good recipe should not be lying in a binder, on a loose page or hidden in a WhatsApp message.',
    'Ein gutes Rezept sollte nicht in einem Ordner liegen, auf einem losen Blatt stehen oder in einer WhatsApp-Nachricht versteckt sein.',
    'Una buena receta no debería estar en un archivador, en una hoja suelta o escondida en un mensaje de WhatsApp.'
  ],
  [
    'Savour brengt alles samen op één plek.',
    'Savour brings everything together in one place.',
    'Savour bringt alles an einem Ort zusammen.',
    'Savour lo reúne todo en un solo lugar.'
  ],
  [
    'Upload bestaande recepten, voeg nieuwe recepturen toe of maak een foto van een handgeschreven kladje. Savour helpt je om losse informatie om te zetten in een helder en professioneel recept dat je zelf kunt aanpassen en verder uitwerken.',
    'Upload existing recipes, add new ones or take a photo of a handwritten note. Savour helps you turn loose information into a clear, professional recipe that you can adjust and refine yourself.',
    'Lade bestehende Rezepte hoch, füge neue hinzu oder fotografiere einen handschriftlichen Zettel. Savour hilft dir, lose Informationen in ein klares, professionelles Rezept zu verwandeln, das du selbst anpassen und ausarbeiten kannst.',
    'Sube recetas existentes, añade nuevas o haz una foto de una nota manuscrita. Savour te ayuda a convertir información suelta en una receta clara y profesional que puedes ajustar y desarrollar.'
  ],
  [
    'Orden je eigen bibliotheek.',
    'Organise your own library.',
    'Ordne deine eigene Bibliothek.',
    'Ordena tu propia biblioteca.'
  ],
  [
    'Organiseer het zoals jouw keuken werkt',
    'Organise it the way your kitchen works',
    'Organisiere sie so, wie deine Küche arbeitet',
    'Organízala como trabaja tu cocina'
  ],
  [
    'Iedere keuken werkt anders. Daarom bepaalt niet Savour hoe jij je recepten moet organiseren —',
    'Every kitchen works differently. That is why Savour does not decide how you organise your recipes —',
    'Jede Küche arbeitet anders. Deshalb bestimmt nicht Savour, wie du deine Rezepte organisierst —',
    'Cada cocina trabaja de forma distinta. Por eso Savour no decide cómo organizas tus recetas:'
  ],
  ['dat doe jij zelf.', 'you do.', 'das machst du selbst.', 'lo decides tú.'],
  [
    'Maak je eigen mappen en categorieën. Van sauzen en garnituren tot patisserie, vis, vlees of complete menu’s. Alles overzichtelijk, logisch en direct terug te vinden.',
    'Create your own folders and categories. From sauces and garnishes to pastry, fish, meat or complete menus. Everything clear, logical and easy to find.',
    'Erstelle eigene Ordner und Kategorien. Von Saucen und Beilagen bis Patisserie, Fisch, Fleisch oder ganzen Menüs. Alles übersichtlich, logisch und sofort auffindbar.',
    'Crea tus propias carpetas y categorías. De salsas y guarniciones a pastelería, pescado, carne o menús completos. Todo claro, lógico y fácil de encontrar.'
  ],
  [
    'Werk samen met je team',
    'Work together with your team',
    'Arbeite mit deinem Team zusammen',
    'Trabaja con tu equipo'
  ],
  [
    'Deel recepten met je keukenteam.',
    'Share recipes with your kitchen team.',
    'Teile Rezepte mit deinem Küchenteam.',
    'Comparte recetas con tu equipo de cocina.'
  ],
  [
    'Deel recepten en mappen veilig met collega’s. Geef teamleden de juiste rechten en zorg dat iedereen met dezelfde recepturen werkt.',
    'Share recipes and folders securely with colleagues. Give team members the right permissions and make sure everyone works from the same recipes.',
    'Teile Rezepte und Ordner sicher mit Kollegen. Gib Teammitgliedern die richtigen Rechte und sorge dafür, dass alle mit denselben Rezepturen arbeiten.',
    'Comparte recetas y carpetas de forma segura con tus compañeros. Da a cada miembro los permisos adecuados y asegúrate de que todos trabajan con las mismas recetas.'
  ],
  ['Van digitaal naar papier', 'From digital to paper', 'Von digital zu Papier', 'Del digital al papel'],
  [
    'Soms werkt papier gewoon het beste.',
    'Sometimes paper simply works best.',
    'Manchmal ist Papier einfach am besten.',
    'A veces el papel funciona mejor.'
  ],
  [
    'Met Savour print je complete recepten of hele receptenmappen in een overzichtelijke, professionele opmaak. Klaar voor de keuken, de mise-en-place of je receptenklapper.',
    'With Savour you print complete recipes or entire recipe folders in a clear, professional layout. Ready for the kitchen, the mise en place or your recipe binder.',
    'Mit Savour druckst du komplette Rezepte oder ganze Rezeptordner in einem klaren, professionellen Layout. Bereit für die Küche, die Mise en Place oder deinen Rezeptordner.',
    'Con Savour imprimes recetas completas o carpetas enteras con un diseño claro y profesional. Listas para la cocina, la mise en place o tu archivador.'
  ],
  [
    'Minder zoeken. Minder uitwerken. Meer tijd voor koken.',
    'Less searching. Less writing up. More time for cooking.',
    'Weniger suchen. Weniger ausarbeiten. Mehr Zeit zum Kochen.',
    'Menos buscar. Menos redactar. Más tiempo para cocinar.'
  ],
  [
    'Savour is gemaakt voor chefs die hun kennis willen bewaren, hun keuken overzichtelijk willen houden en minder tijd kwijt willen zijn aan administratie.',
    'Savour is made for chefs who want to preserve their knowledge, keep their kitchen organised and spend less time on admin.',
    'Savour ist für Köche gemacht, die ihr Wissen bewahren, ihre Küche übersichtlich halten und weniger Zeit mit Verwaltung verbringen wollen.',
    'Savour está hecho para chefs que quieren conservar su conocimiento, mantener su cocina organizada y dedicar menos tiempo a la administración.'
  ],
  [
    'Jouw recepten. Jouw manier van werken. Eén professionele plek.',
    'Your recipes. Your way of working. One professional place.',
    'Deine Rezepte. Deine Arbeitsweise. Ein professioneller Ort.',
    'Tus recetas. Tu forma de trabajar. Un lugar profesional.'
  ],
  ['Overal beschikbaar', 'Available everywhere', 'Überall verfügbar', 'Disponible en todas partes'],
  [
    'Één platform. Computer, tablet en telefoon.',
    'One platform. Computer, tablet and phone.',
    'Eine Plattform. Computer, Tablet und Handy.',
    'Una plataforma. Ordenador, tableta y móvil.'
  ],
  [
    'Savour werkt op je computer, tablet en telefoon, gewoon in de browser. Je hoeft niets te installeren: overal dezelfde recepten, mappen, keukenteams en hetzelfde account. Je workflow blijft overal gesynchroniseerd.',
    'Savour works on your computer, tablet and phone, right in the browser. Nothing to install: the same recipes, folders, kitchen teams and account everywhere. Your workflow stays in sync everywhere.',
    'Savour funktioniert auf deinem Computer, Tablet und Handy, direkt im Browser. Nichts zu installieren: überall dieselben Rezepte, Ordner, Küchenteam und dasselbe Konto. Dein Arbeitsablauf bleibt überall synchron.',
    'Savour funciona en tu ordenador, tableta y móvil, directamente en el navegador. Sin instalar nada: las mismas recetas, carpetas, equipos de cocina y cuenta en todas partes. Tu trabajo se sincroniza en todas partes.'
  ],
  ['✓ Desktop browser', '✓ Desktop browser', '✓ Desktop-Browser', '✓ Navegador de escritorio'],
  ['✓ Mobiele browser', '✓ Mobile browser', '✓ Mobiler Browser', '✓ Navegador móvil'],
  ['✓ Tablet', '✓ Tablet', '✓ Tablet', '✓ Tableta'],
  [
    '✓ Eén account · één omgeving',
    '✓ One account · one workspace',
    '✓ Ein Konto · eine Umgebung',
    '✓ Una cuenta · un entorno'
  ],
  [
    'Je kunt dus op kantoor een recept organiseren, in de keuken op je telefoon werken en later op je tablet verdergaan.',
    'So you can organise a recipe in the office, work on your phone in the kitchen and continue later on your tablet.',
    'So kannst du im Büro ein Rezept organisieren, in der Küche am Handy arbeiten und später am Tablet weitermachen.',
    'Así puedes organizar una receta en la oficina, trabajar con el móvil en la cocina y seguir después en la tableta.'
  ],
  ['Voorbeeld receptfoto', 'Example recipe photo', 'Beispielfoto eines Rezepts', 'Foto de ejemplo de receta'],
  [
    'Het professionele receptplatform voor chefs en keukenteams.',
    'The professional recipe platform for chefs and kitchen teams.',
    'Die professionelle Rezeptplattform für Köche und Küchenteams.',
    'La plataforma profesional de recetas para chefs y equipos de cocina.'
  ],
  ['© 2026 Savour', '© 2026 Savour', '© 2026 Savour', '© 2026 Savour'],

  // ---- Footer en publieke pagina's ----
  ['Over Savour', 'About Savour', 'Über Savour', 'Acerca de Savour'],
  ['Veelgestelde vragen', 'Frequently asked questions', 'Häufige Fragen', 'Preguntas frecuentes'],
  ['Algemene voorwaarden', 'Terms and conditions', 'Allgemeine Geschäftsbedingungen', 'Términos y condiciones'],
  ['Privacybeleid', 'Privacy policy', 'Datenschutzerklärung', 'Política de privacidad'],
  ['Contact', 'Contact', 'Kontakt', 'Contacto'],
  ['Bug doorgeven', 'Report a bug', 'Fehler melden', 'Informar de un error'],
  ['Steun Savour', 'Support Savour', 'Savour unterstützen', 'Apoya a Savour'],
  ["Publieke pagina's", 'Public pages', 'Öffentliche Seiten', 'Páginas públicas'],
  [
    'Savour is een professionele omgeving voor het beheren, organiseren en delen van recepten.',
    'Savour is a professional environment for managing, organising and sharing recipes.',
    'Savour ist eine professionelle Umgebung zum Verwalten, Organisieren und Teilen von Rezepten.',
    'Savour es un entorno profesional para gestionar, organizar y compartir recetas.'
  ],
  [
    'Savour is ontwikkeld voor professionele keukens en keukenteams. Het doel is eenvoudig: recepten helder opslaan, terugvinden, organiseren en delen zonder onnodige informatie.',
    'Savour has been developed for professional kitchens and kitchen teams. The goal is simple: store, find, organise and share recipes clearly, without unnecessary information.',
    'Savour wurde für Profiküchen und Küchenteams entwickelt. Das Ziel ist einfach: Rezepte klar speichern, wiederfinden, organisieren und teilen, ohne unnötige Informationen.',
    'Savour se ha desarrollado para cocinas profesionales y equipos de cocina. El objetivo es sencillo: guardar, encontrar, organizar y compartir recetas con claridad, sin información innecesaria.'
  ],
  [
    'Een platform vanuit de keuken',
    'A platform from the kitchen',
    'Eine Plattform aus der Küche',
    'Una plataforma desde la cocina'
  ],
  [
    'Savour is ontworpen vanuit de dagelijkse praktijk van chefs en professionele keukens. De interface legt de nadruk op receptuur, organisatie en samenwerking.',
    'Savour is designed from the daily practice of chefs and professional kitchens. The interface focuses on recipes, organisation and collaboration.',
    'Savour wurde aus der täglichen Praxis von Köchen und Profiküchen entworfen. Die Oberfläche legt den Schwerpunkt auf Rezepturen, Organisation und Zusammenarbeit.',
    'Savour se ha diseñado a partir del día a día de chefs y cocinas profesionales. La interfaz se centra en las recetas, la organización y la colaboración.'
  ],
  [
    'Een centrale plek voor de keuken',
    'A central place for the kitchen',
    'Ein zentraler Ort für die Küche',
    'Un lugar central para la cocina'
  ],
  [
    'Van losse notities en oude documenten tot gecontroleerde recepturen: Savour brengt informatie samen in een overzichtelijke werkomgeving. Je bepaalt zelf hoe je categorieën en mappen indeelt, zodat de structuur aansluit op jouw keuken.',
    'From loose notes and old documents to verified recipes: Savour brings information together in a clear workspace. You decide how to arrange categories and folders, so the structure fits your kitchen.',
    'Von losen Notizen und alten Dokumenten bis zu geprüften Rezepturen: Savour bringt Informationen in einer übersichtlichen Arbeitsumgebung zusammen. Du bestimmst selbst, wie du Kategorien und Ordner einteilst, damit die Struktur zu deiner Küche passt.',
    'De notas sueltas y documentos antiguos a recetas revisadas: Savour reúne la información en un entorno claro. Tú decides cómo organizar categorías y carpetas para que la estructura encaje con tu cocina.'
  ],
  ['Samenwerken met een team', 'Working with a team', 'Zusammenarbeit im Team', 'Trabajar en equipo'],
  [
    'Keukenteams maken het mogelijk om recepten gecontroleerd beschikbaar te stellen aan collega’s. Gebruik persoonlijke bibliotheken voor eigen werk en keukenteams voor samenwerking, overdracht en vaste werkafspraken.',
    'Kitchen teams let you make recipes available to colleagues in a controlled way. Use your personal library for your own work and kitchen teams for collaboration, handovers and agreed ways of working.',
    'Küchenteams machen Rezepte kontrolliert für Kollegen verfügbar. Nutze die persönliche Bibliothek für eigene Arbeit und Küchenteams für Zusammenarbeit, Übergaben und feste Absprachen.',
    'Las equipos de cocina permiten poner recetas a disposición de tus compañeros de forma controlada. Usa tu biblioteca personal para tu trabajo y los equipos de cocina para colaborar, hacer traspasos y acordar formas de trabajo.'
  ],
  ['Wat is Savour?', 'What is Savour?', 'Was ist Savour?', '¿Qué es Savour?'],
  [
    'Hoe voeg ik een recept toe?',
    'How do I add a recipe?',
    'Wie füge ich ein Rezept hinzu?',
    '¿Cómo añado una receta?'
  ],
  [
    'Je kunt recepten zelf invoeren of bestaande recepten importeren. Je eigen receptenbibliotheek blijft centraal staan en recepten kunnen worden georganiseerd in persoonlijke mappen en keukenteams.',
    'You can enter recipes yourself or import existing ones. Your own recipe library stays central, and recipes can be organised in personal and kitchen teams.',
    'Du kannst Rezepte selbst eingeben oder bestehende importieren. Deine Rezeptbibliothek steht im Mittelpunkt, und Rezepte lassen sich in persönlichen und Küchenteams organisieren.',
    'Puedes introducir recetas tú mismo o importar las que ya tienes. Tu biblioteca sigue siendo el centro y las recetas se pueden organizar en carpetas personales y compartidas.'
  ],
  [
    'Hoe werkt importeren?',
    'How does importing work?',
    'Wie funktioniert der Import?',
    '¿Cómo funciona la importación?'
  ],
  [
    'Je kunt verschillende bronbestanden en tekst gebruiken. Geïmporteerde recepten moeten altijd vóór het opslaan worden gecontroleerd.',
    'You can use various source files and text. Imported recipes should always be checked before saving.',
    'Du kannst verschiedene Quelldateien und Text verwenden. Importierte Rezepte sollten vor dem Speichern immer geprüft werden.',
    'Puedes usar distintos archivos y texto. Las recetas importadas deben revisarse siempre antes de guardarlas.'
  ],
  [
    'Kan ik mijn mappen aanpassen?',
    'Can I change my folders?',
    'Kann ich meine Ordner anpassen?',
    '¿Puedo cambiar mis carpetas?'
  ],
  [
    'Ja. Je kunt persoonlijke recepten mappen aanmaken, hernoemen en verwijderen. In',
    'Yes. You can create, rename and delete personal recipe folders. In',
    'Ja. Du kannst persönliche Rezeptordner erstellen, umbenennen und löschen. Unter',
    'Sí. Puedes crear, renombrar y eliminar carpetas de recetas. En'
  ],
  [
    'bepaal je welke mappen in het menu verschijnen en in welke volgorde.',
    'you decide which folders appear in the menu and in which order.',
    'legst du fest, welche Ordner im Menü erscheinen und in welcher Reihenfolge.',
    'decides qué carpetas aparecen en el menú y en qué orden.'
  ],
  ['Kan ik recepten delen?', 'Can I share recipes?', 'Kann ich Rezepte teilen?', '¿Puedo compartir recetas?'],
  [
    'Ja. Met een keukenteam kun je recepten met andere gebruikers delen en, afhankelijk van de ingestelde rechten, samenwerken.',
    'Yes. With a kitchen team you can share recipes with other users and, depending on the permissions, work together.',
    'Ja. Mit einem Küchenteam kannst du Rezepte mit anderen teilen und je nach Rechten zusammenarbeiten.',
    'Sí. Con un equipo de cocina puedes compartir recetas con otros usuarios y, según los permisos, colaborar.'
  ],
  [
    'Waar worden mijn recepten opgeslagen?',
    'Where are my recipes stored?',
    'Wo werden meine Rezepte gespeichert?',
    '¿Dónde se guardan mis recetas?'
  ],
  [
    'Je persoonlijke recepten horen bij je eigen account. Een recept dat je uit een map verwijdert, wordt daarmee niet automatisch uit je persoonlijke bibliotheek verwijderd.',
    'Your personal recipes belong to your own account. A recipe you remove from a folder is not automatically deleted from your personal library.',
    'Deine Rezepte gehören zu deinem eigenen Konto. Ein Rezept, das du aus einem Ordner entfernst, wird nicht automatisch aus deiner Bibliothek gelöscht.',
    'Tus recetas pertenecen a tu cuenta. Quitar una receta de una carpeta no la elimina automáticamente de tu biblioteca.'
  ],
  [
    'Kan ik mijn eigen structuur bepalen?',
    'Can I decide my own structure?',
    'Kann ich meine eigene Struktur bestimmen?',
    '¿Puedo decidir mi propia estructura?'
  ],
  [
    'Ja. Categorieën, persoonlijke mappen en keukenteams zijn bedoeld om aan te sluiten op jouw manier van werken. Houd de bibliotheek compact en gebruik de detailpagina voor de volledige receptuur.',
    'Yes. Categories, personal folders and kitchen teams are meant to fit the way you work. Keep the library compact and use the detail page for the full recipe.',
    'Ja. Kategorien, persönliche und Küchenteams sollen zu deiner Arbeitsweise passen. Halte die Bibliothek kompakt und nutze die Detailseite für die vollständige Rezeptur.',
    'Sí. Las categorías, carpetas personales y compartidas están pensadas para adaptarse a tu forma de trabajar. Mantén la biblioteca compacta y usa la página de detalle para la receta completa.'
  ],
  [
    'Wat moet ik controleren bij AI-import?',
    'What should I check after an AI import?',
    'Was sollte ich beim KI-Import prüfen?',
    '¿Qué debo revisar tras una importación con IA?'
  ],
  [
    'Controleer altijd titel, hoeveelheden, eenheden, opbrengst en bereidingsstappen voordat je een geïmporteerd recept in de professionele praktijk gebruikt.',
    'Always check the title, quantities, units, yield and steps before using an imported recipe professionally.',
    'Prüfe immer Titel, Mengen, Einheiten, Ertrag und Zubereitungsschritte, bevor du ein importiertes Rezept professionell verwendest.',
    'Revisa siempre título, cantidades, unidades, rendimiento y pasos antes de usar una receta importada profesionalmente.'
  ],
  [
    'We helpen je graag verder met vragen over Savour, accounts en professioneel receptbeheer.',
    'We are happy to help with questions about Savour, accounts and professional recipe management.',
    'Wir helfen dir gern bei Fragen zu Savour, Konten und professioneller Rezeptverwaltung.',
    'Te ayudamos con gusto con preguntas sobre Savour, cuentas y gestión profesional de recetas.'
  ],
  [
    'Voor vragen, feedback of zakelijke aanvragen kun je contact opnemen via',
    'For questions, feedback or business enquiries you can contact us at',
    'Für Fragen, Feedback oder geschäftliche Anfragen erreichst du uns unter',
    'Para preguntas, comentarios o consultas comerciales, escríbenos a'
  ],
  ['Neem contact op met Savour.', 'Get in touch with Savour.', 'Kontaktiere Savour.', 'Ponte en contacto con Savour.'],
  [
    'Feedback en samenwerking',
    'Feedback and collaboration',
    'Feedback und Zusammenarbeit',
    'Comentarios y colaboración'
  ],
  [
    'Feedback over de interface, importkwaliteit, mappenstructuur en samenwerking helpt om Savour verder te ontwikkelen. Vermeld bij een melding bij voorkeur de pagina en de stappen waarmee het probleem ontstaat.',
    'Feedback on the interface, import quality, folder structure and collaboration helps us develop Savour further. When reporting, please mention the page and the steps that cause the problem.',
    'Feedback zur Oberfläche, Importqualität, Ordnerstruktur und Zusammenarbeit hilft uns, Savour weiterzuentwickeln. Nenne bei einer Meldung bitte die Seite und die Schritte, die zum Problem führen.',
    'Tus comentarios sobre la interfaz, la importación, la estructura de carpetas y la colaboración nos ayudan a mejorar Savour. Al informar, indica la página y los pasos que provocan el problema.'
  ],
  [
    'Zie je iets dat niet werkt zoals het hoort?',
    'Do you see something that does not work as it should?',
    'Funktioniert etwas nicht wie erwartet?',
    '¿Ves algo que no funciona como debería?'
  ],
  [
    'Gebruik dit formulier om een fout, vreemd gedrag of ander technisch probleem door te geven. Je melding wordt doorgestuurd naar',
    'Use this form to report an error, odd behaviour or another technical problem. Your report will be sent to',
    'Melde über dieses Formular einen Fehler, merkwürdiges Verhalten oder ein anderes technisches Problem. Deine Meldung wird weitergeleitet an',
    'Usa este formulario para informar de un error, un comportamiento extraño u otro problema técnico. Tu informe se enviará a'
  ],
  [
    'Beschrijf het probleem zo duidelijk mogelijk. Je kunt ook een screenshot meesturen.',
    'Describe the problem as clearly as possible. You can also attach a screenshot.',
    'Beschreibe das Problem so genau wie möglich. Du kannst auch einen Screenshot anhängen.',
    'Describe el problema con la mayor claridad posible. También puedes adjuntar una captura.'
  ],
  ['Wat gaat er mis?', 'What is going wrong?', 'Was läuft schief?', '¿Qué está fallando?'],
  [
    'Beschrijf wat je deed, wat je verwachtte en wat er gebeurde...',
    'Describe what you did, what you expected and what happened...',
    'Beschreibe, was du getan hast, was du erwartet hast und was passiert ist...',
    'Describe qué hiciste, qué esperabas y qué ocurrió...'
  ],
  ['Optioneel · maximaal 3 MB.', 'Optional · max. 3 MB.', 'Optional · max. 3 MB.', 'Opcional · máx. 3 MB.'],
  ['Bug versturen', 'Send bug report', 'Fehlermeldung senden', 'Enviar informe'],
  [
    'Bedankt. Je bugmelding is verstuurd.',
    'Thank you. Your bug report has been sent.',
    'Danke. Deine Fehlermeldung wurde gesendet.',
    'Gracias. Tu informe se ha enviado.'
  ],
  [
    'De bugmelding kon niet worden verzonden.',
    'The bug report could not be sent.',
    'Die Fehlermeldung konnte nicht gesendet werden.',
    'No se pudo enviar el informe.'
  ],
  [
    'De screenshot is te groot. Kies een kleinere afbeelding.',
    'The screenshot is too large. Choose a smaller image.',
    'Der Screenshot ist zu groß. Wähle ein kleineres Bild.',
    'La captura es demasiado grande. Elige una imagen más pequeña.'
  ],
  ['Versturen is mislukt.', 'Sending failed.', 'Senden fehlgeschlagen.', 'Error al enviar.'],
  [
    'Help Savour beter te maken',
    'Help make Savour better',
    'Hilf mit, Savour besser zu machen',
    'Ayuda a mejorar Savour'
  ],
  [
    'Help mee om Savour verder te bouwen.',
    'Help build Savour further.',
    'Hilf mit, Savour weiterzuentwickeln.',
    'Ayuda a seguir construyendo Savour.'
  ],
  [
    'Savour wordt ontwikkeld vanuit de praktijk van professionele keukens. Als je vindt dat dit platform waarde heeft, kun je vrijwillig bijdragen aan de verdere ontwikkeling.',
    'Savour is developed from the practice of professional kitchens. If you find this platform valuable, you can voluntarily contribute to its further development.',
    'Savour wird aus der Praxis von Profiküchen entwickelt. Wenn dir die Plattform etwas wert ist, kannst du freiwillig zur Weiterentwicklung beitragen.',
    'Savour se desarrolla desde la práctica de las cocinas profesionales. Si te parece valiosa, puedes contribuir voluntariamente a su desarrollo.'
  ],
  [
    'Een kleine bijdrage helpt bij hosting, AI-verwerking en verdere ontwikkeling van het platform.',
    'A small contribution helps with hosting, AI processing and further development of the platform.',
    'Ein kleiner Beitrag hilft bei Hosting, KI-Verarbeitung und Weiterentwicklung der Plattform.',
    'Una pequeña aportación ayuda con el alojamiento, el procesamiento con IA y el desarrollo de la plataforma.'
  ],
  [
    'Concepttekst voor de huidige prototypefase. Laat deze voorwaarden juridisch controleren voordat Savour commercieel wordt gelanceerd.',
    'Draft text for the current prototype phase. Have these terms legally reviewed before Savour launches commercially.',
    'Entwurf für die aktuelle Prototypphase. Lass diese Bedingungen vor dem kommerziellen Start von Savour rechtlich prüfen.',
    'Texto provisional para la fase de prototipo. Revisa estos términos legalmente antes del lanzamiento comercial de Savour.'
  ],
  [
    'Concepttekst voor de huidige prototypefase. Laat dit privacybeleid controleren en aanvullen met de definitieve bedrijfs- en verwerkingsgegevens vóór livegang.',
    'Draft text for the current prototype phase. Have this privacy policy reviewed and completed with the final company and processing details before going live.',
    'Entwurf für die aktuelle Prototypphase. Lass diese Datenschutzerklärung prüfen und vor dem Start mit den endgültigen Unternehmens- und Verarbeitungsdaten ergänzen.',
    'Texto provisional para la fase de prototipo. Revisa esta política y complétala con los datos definitivos de la empresa y del tratamiento antes del lanzamiento.'
  ],
  ['1. Gebruik van Savour', '1. Use of Savour', '1. Nutzung von Savour', '1. Uso de Savour'],
  [
    'Savour is een dienst voor het beheren, organiseren en delen van recepten. Je gebruikt de dienst op eigen verantwoordelijkheid en bent verantwoordelijk voor de inhoud die je toevoegt.',
    'Savour is a service for managing, organising and sharing recipes. You use the service at your own responsibility and are responsible for the content you add.',
    'Savour ist ein Dienst zum Verwalten, Organisieren und Teilen von Rezepten. Du nutzt den Dienst auf eigene Verantwortung und bist für die Inhalte verantwortlich, die du hinzufügst.',
    'Savour es un servicio para gestionar, organizar y compartir recetas. Lo usas bajo tu propia responsabilidad y eres responsable del contenido que añades.'
  ],
  ['2. Account', '2. Account', '2. Konto', '2. Cuenta'],
  [
    'Voor bepaalde functies is een account nodig. Je bent verantwoordelijk voor het vertrouwelijk houden van je inloggegevens en voor de activiteiten die via je account plaatsvinden.',
    'Certain features require an account. You are responsible for keeping your login details confidential and for activities that take place through your account.',
    'Für bestimmte Funktionen ist ein Konto nötig. Du bist dafür verantwortlich, deine Zugangsdaten vertraulich zu halten, und für Aktivitäten über dein Konto.',
    'Algunas funciones requieren una cuenta. Eres responsable de mantener la confidencialidad de tus datos de acceso y de la actividad realizada con tu cuenta.'
  ],
  ['3. Receptinhoud', '3. Recipe content', '3. Rezeptinhalte', '3. Contenido de las recetas'],
  [
    'Je behoudt de rechten op de recepten en andere inhoud die je zelf aan Savour toevoegt, voor zover die rechten bij jou liggen. Je geeft Savour alleen de toestemming die nodig is om de dienst te leveren.',
    'You keep the rights to the recipes and other content you add to Savour, insofar as those rights are yours. You only give Savour the permission needed to provide the service.',
    'Du behältst die Rechte an den Rezepten und anderen Inhalten, die du zu Savour hinzufügst, soweit diese Rechte bei dir liegen. Du erteilst Savour nur die Erlaubnis, die zur Erbringung des Dienstes nötig ist.',
    'Conservas los derechos sobre las recetas y demás contenido que añades a Savour, en la medida en que te pertenezcan. Solo das a Savour el permiso necesario para prestar el servicio.'
  ],
  [
    '4. Automatische verwerking',
    '4. Automated processing',
    '4. Automatische Verarbeitung',
    '4. Procesamiento automático'
  ],
  [
    'Automatische verwerking kan fouten bevatten. Controleer geïmporteerde of automatisch gestructureerde recepten voordat je ze professioneel gebruikt. Savour garandeert niet dat automatisch herkende inhoud volledig of foutloos is.',
    'Automated processing may contain errors. Check imported or automatically structured recipes before using them professionally. Savour does not guarantee that automatically recognised content is complete or error-free.',
    'Automatische Verarbeitung kann Fehler enthalten. Prüfe importierte oder automatisch strukturierte Rezepte, bevor du sie professionell nutzt. Savour garantiert nicht, dass automatisch erkannte Inhalte vollständig oder fehlerfrei sind.',
    'El procesamiento automático puede contener errores. Revisa las recetas importadas o estructuradas automáticamente antes de usarlas profesionalmente. Savour no garantiza que el contenido reconocido sea completo o correcto.'
  ],
  ['5. Beschikbaarheid', '5. Availability', '5. Verfügbarkeit', '5. Disponibilidad'],
  [
    'Savour kan worden gewijzigd, onderhouden of tijdelijk niet beschikbaar zijn. We streven naar een betrouwbare dienst, maar kunnen geen ononderbroken beschikbaarheid garanderen.',
    'Savour may be changed, maintained or temporarily unavailable. We aim for a reliable service but cannot guarantee uninterrupted availability.',
    'Savour kann geändert, gewartet oder vorübergehend nicht verfügbar sein. Wir streben einen zuverlässigen Dienst an, können aber keine ununterbrochene Verfügbarkeit garantieren.',
    'Savour puede cambiar, estar en mantenimiento o no estar disponible temporalmente. Buscamos un servicio fiable, pero no podemos garantizar una disponibilidad ininterrumpida.'
  ],
  ['6. Beëindiging', '6. Termination', '6. Beendigung', '6. Finalización'],
  [
    'Je kunt je account beëindigen via de beschikbare accountfunctie. Gegevens die volgens de wet moeten worden bewaard, vallen onder de toepasselijke bewaarplichten.',
    'You can end your account via the available account function. Data that must be retained by law is subject to the applicable retention obligations.',
    'Du kannst dein Konto über die Kontofunktion beenden. Daten, die gesetzlich aufbewahrt werden müssen, unterliegen den geltenden Aufbewahrungspflichten.',
    'Puedes cerrar tu cuenta mediante la función disponible. Los datos que deban conservarse por ley están sujetos a las obligaciones de conservación aplicables.'
  ],
  ['7. Wijzigingen', '7. Changes', '7. Änderungen', '7. Cambios'],
  [
    'Deze voorwaarden kunnen worden aangepast wanneer Savour of de toepasselijke regelgeving verandert.',
    'These terms may be updated when Savour or the applicable regulations change.',
    'Diese Bedingungen können angepasst werden, wenn sich Savour oder die geltenden Vorschriften ändern.',
    'Estos términos pueden actualizarse cuando cambien Savour o la normativa aplicable.'
  ],
  ['1. Welke gegevens', '1. What data', '1. Welche Daten', '1. Qué datos'],
  [
    'Voor het gebruik van Savour kunnen onder meer accountgegevens, profielgegevens, recepten, mappen, favorieten en gegevens over gedeelde samenwerking worden verwerkt.',
    'Using Savour may involve processing account data, profile data, recipes, folders, favourites and data about shared collaboration, among other things.',
    'Für die Nutzung von Savour können u. a. Konto- und Profildaten, Rezepte, Ordner, Favoriten und Daten zur geteilten Zusammenarbeit verarbeitet werden.',
    'El uso de Savour puede implicar el tratamiento de datos de cuenta y perfil, recetas, carpetas, favoritos y datos de colaboración compartida, entre otros.'
  ],
  [
    '2. Waarvoor gegevens worden gebruikt',
    '2. What data is used for',
    '2. Wofür Daten verwendet werden',
    '2. Para qué se usan los datos'
  ],
  [
    'Gegevens worden gebruikt om je account te laten werken, recepten op te slaan en te tonen, functies voor mappen en delen te leveren en de veiligheid en werking van Savour te ondersteunen.',
    'Data is used to make your account work, to store and display recipes, to provide folder and sharing features and to support the security and operation of Savour.',
    'Daten werden verwendet, um dein Konto zu betreiben, Rezepte zu speichern und anzuzeigen, Ordner- und Teilen-Funktionen bereitzustellen und die Sicherheit und den Betrieb von Savour zu unterstützen.',
    'Los datos se usan para que tu cuenta funcione, guardar y mostrar recetas, ofrecer carpetas y funciones de compartir y respaldar la seguridad y el funcionamiento de Savour.'
  ],
  [
    '3. Recepten en keukenteams',
    '3. Recipes and kitchen teams',
    '3. Rezepte und Küchenteams',
    '3. Recetas y equipos de cocina'
  ],
  [
    'Je persoonlijke recepten zijn bedoeld voor jouw account. Wanneer je een recept of map deelt, kunnen andere deelnemers de inhoud zien volgens de rechten en instellingen van die gedeelde functie.',
    'Your personal recipes are meant for your account. When you share a recipe or folder, other participants can see the content according to the permissions and settings of that shared feature.',
    'Deine Rezepte sind für dein Konto bestimmt. Wenn du ein Rezept oder einen Ordner teilst, können andere Teilnehmer den Inhalt gemäß den Rechten und Einstellungen sehen.',
    'Tus recetas personales son para tu cuenta. Cuando compartes una receta o carpeta, otros participantes pueden ver el contenido según los permisos y ajustes correspondientes.'
  ],
  ['4. Import en AI', '4. Import and AI', '4. Import und KI', '4. Importación e IA'],
  [
    'Wanneer je gebruikmaakt van import- of AI-functies, kan de aangeleverde inhoud worden verwerkt om er gestructureerde receptgegevens van te maken. Controleer de resultaten vóór gebruik.',
    'When you use import or AI features, the content you provide may be processed to turn it into structured recipe data. Check the results before use.',
    'Wenn du Import- oder KI-Funktionen nutzt, können die bereitgestellten Inhalte verarbeitet werden, um daraus strukturierte Rezeptdaten zu erstellen. Prüfe die Ergebnisse vor der Nutzung.',
    'Cuando usas funciones de importación o IA, el contenido aportado puede procesarse para convertirlo en datos de receta estructurados. Revisa los resultados antes de usarlos.'
  ],
  [
    '5. Bewaren en verwijderen',
    '5. Retention and deletion',
    '5. Aufbewahrung und Löschung',
    '5. Conservación y eliminación'
  ],
  [
    'Je kunt je account en beschikbare persoonlijke gegevens verwijderen via de accountfuncties. Bewaartermijnen kunnen afhangen van wettelijke verplichtingen en technische noodzaak.',
    'You can delete your account and available personal data via the account functions. Retention periods may depend on legal obligations and technical necessity.',
    'Du kannst dein Konto und verfügbare persönliche Daten über die Kontofunktionen löschen. Aufbewahrungsfristen können von gesetzlichen Pflichten und technischer Notwendigkeit abhängen.',
    'Puedes eliminar tu cuenta y los datos personales disponibles mediante las funciones de la cuenta. Los plazos de conservación pueden depender de obligaciones legales y necesidades técnicas.'
  ],
  ['6. Jouw rechten', '6. Your rights', '6. Deine Rechte', '6. Tus derechos'],
  [
    'Afhankelijk van de toepasselijke privacywetgeving kun je rechten hebben zoals inzage, correctie, verwijdering, beperking van verwerking en dataportabiliteit.',
    'Depending on the applicable privacy law, you may have rights such as access, correction, deletion, restriction of processing and data portability.',
    'Je nach geltendem Datenschutzrecht hast du möglicherweise Rechte wie Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit.',
    'Según la legislación de privacidad aplicable, puedes tener derechos como acceso, rectificación, supresión, limitación del tratamiento y portabilidad.'
  ],
  [
    '7. Definitieve bedrijfsgegevens',
    '7. Final company details',
    '7. Endgültige Unternehmensdaten',
    '7. Datos definitivos de la empresa'
  ],
  [
    'Voor de livegang van Savour moeten de verantwoordelijke rechtspersoon, contactgegevens, hosting- en verwerkingspartijen en eventuele internationale gegevensdoorgiften definitief worden ingevuld.',
    'Before Savour goes live, the responsible legal entity, contact details, hosting and processing parties and any international data transfers must be finalised.',
    'Vor dem Start von Savour müssen die verantwortliche juristische Person, Kontaktdaten, Hosting- und Verarbeitungspartner sowie etwaige internationale Datenübermittlungen endgültig festgelegt werden.',
    'Antes del lanzamiento de Savour deben fijarse la entidad responsable, los datos de contacto, los proveedores de alojamiento y tratamiento y las posibles transferencias internacionales de datos.'
  ],
  // ---- Inloggen met Google ----
  ['Doorgaan met Google', 'Continue with Google', 'Weiter mit Google', 'Continuar con Google'],
  [
    'of met je e-mailadres',
    'or with your email address',
    'oder mit deiner E-Mail-Adresse',
    'o con tu correo electrónico'
  ],
  [
    'Inloggen is mislukt. Probeer het opnieuw of gebruik je e-mailadres.',
    'Login failed. Try again or use your email address.',
    'Anmeldung fehlgeschlagen. Versuche es erneut oder nutze deine E-Mail-Adresse.',
    'No se pudo iniciar sesión. Inténtalo de nuevo o usa tu correo electrónico.'
  ],
  // ---- Logo op prints per keukenteam, menu General (2026-11-02) ----
  [
    'Bekijk of beheer je Savour Pro of Savour Zakelijk en nodig je team uit.',
    'View or manage your Savour Pro or Savour Business and invite your team.',
    'Sieh dir dein Savour Pro oder Savour Business an, verwalte es und lade dein Team ein.',
    'Consulta o gestiona tu Savour Pro o Savour Empresa e invita a tu equipo.'
  ],
  [
    'Zet het logo en de naam van je restaurant op je prints. Kies of het logo op je eigen prints staat; per keukenteam zet je het aan of uit in de instellingen van dat keukenteam.',
    'Put your restaurant’s logo and name on your prints. Choose whether the logo appears on your own prints; for each kitchen team you switch it on or off in that team’s settings.',
    'Setze Logo und Namen deines Restaurants auf deine Ausdrucke. Wähle, ob das Logo auf deinen eigenen Ausdrucken steht; pro Küchenteam schaltest du es in dessen Einstellungen ein oder aus.',
    'Pon el logo y el nombre de tu restaurante en tus impresiones. Elige si el logo aparece en tus propias impresiones; para cada equipo de cocina lo activas o desactivas en sus ajustes.'
  ],
  [
    'Logo op mijn eigen prints (recepten en mappen buiten een keukenteam)',
    'Logo on my own prints (recipes and folders outside a kitchen team)',
    'Logo auf meinen eigenen Ausdrucken (Rezepte und Ordner außerhalb eines Küchenteams)',
    'Logo en mis propias impresiones (recetas y carpetas fuera de un equipo de cocina)'
  ],
  [
    'Kies per keukenteam of het logo op de prints van dat team staat. Dit kan ook in de instellingen van het keukenteam.',
    'Choose for each kitchen team whether the logo appears on that team’s prints. You can also do this in the kitchen team’s settings.',
    'Wähle pro Küchenteam, ob das Logo auf dessen Ausdrucken steht. Das geht auch in den Einstellungen des Küchenteams.',
    'Elige para cada equipo de cocina si el logo aparece en sus impresiones. También puedes hacerlo en los ajustes del equipo.'
  ],
  [
    'Logo op de prints van dit keukenteam',
    'Logo on this kitchen team’s prints',
    'Logo auf den Ausdrucken dieses Küchenteams',
    'Logo en las impresiones de este equipo de cocina'
  ],
  [
    'Logo staat op de prints van dit keukenteam',
    'The logo is on this kitchen team’s prints',
    'Das Logo steht auf den Ausdrucken dieses Küchenteams',
    'El logo aparece en las impresiones de este equipo de cocina'
  ],
  [
    'Prints van dit keukenteam zonder logo',
    'This kitchen team’s prints without a logo',
    'Ausdrucke dieses Küchenteams ohne Logo',
    'Impresiones de este equipo de cocina sin logo'
  ],
  [
    'Opslaan lukte niet. Probeer het opnieuw.',
    'Saving didn’t work. Please try again.',
    'Speichern hat nicht geklappt. Versuch es noch einmal.',
    'No se pudo guardar. Inténtalo de nuevo.'
  ],
  [
    'In de demo wordt niets opgeslagen',
    'Nothing is saved in the demo',
    'In der Demo wird nichts gespeichert',
    'En la demo no se guarda nada'
  ],
  // ---- Ontbrekende vertalingen, gevonden met een controle in de demo (2026-11-02) ----
  [
    "Word, PDF en tekst lees je gratis in. Foto's, handgeschreven en gescande recepten leest de AI: alleen in Savour Pro.",
    'You import Word, PDF and text for free. Photos, handwritten and scanned recipes are read by AI: only in Savour Pro.',
    'Word, PDF und Text liest du kostenlos ein. Fotos, handschriftliche und gescannte Rezepte liest die KI: nur in Savour Pro.',
    'Importas Word, PDF y texto gratis. Las fotos y recetas manuscritas o escaneadas las lee la IA: solo en Savour Pro.'
  ],
  [
    'Foto-import gebruikt de Savour AI-laag. Tekst-, Word- en PDF-import worden eerst lokaal uitgelezen; controleer elk geïmporteerd recept vóór het opslaan.',
    'Photo import uses Savour’s AI layer. Text, Word and PDF imports are read locally first; check every imported recipe before saving.',
    'Der Foto-Import nutzt die KI von Savour. Text-, Word- und PDF-Importe werden zuerst lokal gelesen; prüfe jedes importierte Rezept vor dem Speichern.',
    'La importación de fotos usa la IA de Savour. Las importaciones de texto, Word y PDF se leen primero localmente; revisa cada receta importada antes de guardarla.'
  ],
  ['＋ Receptenmap toevoegen', '＋ Add recipe folder', '＋ Rezeptordner hinzufügen', '＋ Añadir carpeta de recetas'],
  ['＋ Recept toevoegen', '＋ Add recipe', '＋ Rezept hinzufügen', '＋ Añadir receta'],
  [
    'Zoek in de receptenbibliotheek',
    'Search the recipe library',
    'In der Rezeptbibliothek suchen',
    'Buscar en la biblioteca de recetas'
  ],
  [
    'https://www.voorbeeld.nl/recept/beurre-blanc',
    'https://www.example.com/recipe/beurre-blanc',
    'https://www.beispiel.de/rezept/beurre-blanc',
    'https://www.ejemplo.es/receta/beurre-blanc'
  ],
  ["Foto's", 'Photos', 'Fotos', 'Fotos'],
  // ---- Producten & allergenen (2026-11-03) ----
  ['Ander product', 'Other product', 'Anderes Produkt', 'Otro producto'],
  ['Overnemen', 'Accept', 'Übernehmen', 'Aceptar'],
  ['Naar bereiding', 'Move to method', 'Zur Zubereitung', 'Pasar a preparación'],
  ['Laten staan', 'Keep as is', 'So lassen', 'Dejar así'],
  ['1 regel om na te kijken', '1 line to check', '1 Zeile zu prüfen', '1 línea por revisar'],
  [
    'Alle voorstellen overnemen',
    'Accept all suggestions',
    'Alle Vorschläge übernehmen',
    'Aceptar todas las sugerencias'
  ],
  [
    'Geen ingrediënt, waarschijnlijk een tikfout',
    'Not an ingredient, probably a typo',
    'Keine Zutat, wahrscheinlich ein Tippfehler',
    'No es un ingrediente, probablemente una errata'
  ],
  [
    'Lijkt een omrekening of alternatief voor een andere regel',
    'Looks like a conversion or alternative for another line',
    'Sieht aus wie eine Umrechnung oder Alternative zu einer anderen Zeile',
    'Parece una conversión o alternativa de otra línea'
  ],
  [
    'Lijkt een stap van de bereiding',
    'Looks like a step of the method',
    'Sieht aus wie ein Zubereitungsschritt',
    'Parece un paso de la preparación'
  ],
  [
    'De hoeveelheid ontbreekt; vul die zelf in',
    'The amount is missing; fill it in yourself',
    'Die Menge fehlt; trage sie selbst ein',
    'Falta la cantidad; rellénala tú'
  ],
  ['Teken vooraan weggehaald', 'Sign at the start removed', 'Zeichen am Anfang entfernt', 'Signo inicial quitado'],
  [
    'Het aantal ontbreekt (x); vul dat zelf in',
    'The number is missing (x); fill it in yourself',
    'Die Anzahl fehlt (x); trage sie selbst ein',
    'Falta el número (x); rellénalo tú'
  ],
  [
    'Spatie tussen getal en naam',
    'Space between number and name',
    'Leerzeichen zwischen Zahl und Name',
    'Espacio entre número y nombre'
  ],
  [
    'Spatie tussen maat en naam',
    'Space between unit and name',
    'Leerzeichen zwischen Maßeinheit und Name',
    'Espacio entre unidad y nombre'
  ],
  ['Geen ingrediënt', 'Not an ingredient', 'Keine Zutat', 'No es un ingrediente'],
  [
    'Onzinregels en tikfouten in je recepten weghalen',
    'Remove nonsense lines and typos from your recipes',
    'Unsinnige Zeilen und Tippfehler aus deinen Rezepten entfernen',
    'Quitar líneas sin sentido y erratas de tus recetas'
  ],
  ['Receptregels nakijken', 'Check recipe lines', 'Rezeptzeilen prüfen', 'Revisar líneas de receta'],
  [
    'Regels in je recepten die geen ingrediënt lijken, of een tikfout bevatten. Klik op een groep om de regels te zien, en zet een vinkje uit als je iets wilt laten staan.',
    'Lines in your recipes that do not look like an ingredient, or contain a typo. Click a group to see the lines, and untick anything you want to keep.',
    'Zeilen in deinen Rezepten, die keine Zutat zu sein scheinen oder einen Tippfehler enthalten. Klicke auf eine Gruppe, um die Zeilen zu sehen, und entferne das Häkchen bei allem, was bleiben soll.',
    'Líneas de tus recetas que no parecen un ingrediente o contienen una errata. Haz clic en un grupo para ver las líneas y desmarca lo que quieras dejar.'
  ],
  ['regels weghalen', 'lines to remove', 'Zeilen entfernen', 'líneas a quitar'],
  ['regels naar de bereiding', 'lines to move to the method', 'Zeilen zur Zubereitung', 'líneas a la preparación'],
  ['regels aanpassen', 'lines to adjust', 'Zeilen anpassen', 'líneas a ajustar'],
  ['Aanpassen', 'Apply', 'Anpassen', 'Aplicar'],
  ['Bezig met aanpassen…', 'Applying…', 'Wird angepasst…', 'Aplicando…'],
  [
    'Geen rommelige regels gevonden',
    'No messy lines found',
    'Keine unordentlichen Zeilen gefunden',
    'No se encontraron líneas desordenadas'
  ],
  [
    'Regels aangepast in 1 recept',
    'Lines adjusted in 1 recipe',
    'Zeilen in 1 Rezept angepasst',
    'Líneas ajustadas en 1 receta'
  ],
  ['producten uit elkaar halen', 'products to split up', 'Produkte aufteilen', 'productos a separar'],
  [
    'Namen die bij een ander product horen, gaan naar dat product. Bestaat het nog niet, dan maakt Savour het.',
    'Names that belong to another product move to that product. If it does not exist yet, Savour creates it.',
    'Namen, die zu einem anderen Produkt gehören, gehen zu diesem Produkt. Gibt es das noch nicht, legt Savour es an.',
    'Los nombres que pertenecen a otro producto pasan a ese producto. Si aún no existe, Savour lo crea.'
  ],
  ['daarna weg', 'then removed', 'danach entfernt', 'después se quita'],
  ['Weggehaald uit 1 recept', 'Removed from 1 recipe', 'Aus 1 Rezept entfernt', 'Quitado de 1 receta'],
  ['Onderdeel van dit recept', 'Part of this recipe', 'Teil dieses Rezepts', 'Parte de esta receta'],
  [
    'Dubbele of foute producten samenvoegen en verbeteren',
    'Merge and correct duplicate or wrong products',
    'Doppelte oder falsche Produkte zusammenführen und verbessern',
    'Unir y corregir productos duplicados o erróneos'
  ],
  ['Producten opruimen', 'Tidy up products', 'Produkte aufräumen', 'Ordenar productos'],
  ['namen zijn te algemeen', 'names are too general', 'Namen sind zu allgemein', 'nombres son demasiado generales'],
  [
    'Bij "sap" of "coulis" weet Savour niet wat erin zit. Staat het in je recept als onderdeel, dan telt het al mee. Anders: koppel het aan een eigen recept of een product. Tot die tijd is dat recept nog niet compleet.',
    'With "juice" or "coulis" Savour does not know what is in it. If it is a part of your recipe, it already counts. Otherwise link it to one of your recipes or a product. Until then that recipe is not complete.',
    'Bei „Saft“ oder „Coulis“ weiß Savour nicht, was drin ist. Ist es ein Teil deines Rezepts, zählt es schon mit. Sonst verknüpfe es mit einem eigenen Rezept oder einem Produkt. Bis dahin ist das Rezept nicht vollständig.',
    'Con «zumo» o «coulis» Savour no sabe qué contiene. Si es una parte de tu receta, ya cuenta. Si no, vincúlalo a una receta propia o a un producto. Hasta entonces esa receta no está completa.'
  ],
  [
    'Dit gaat Savour doen. Klik op een regel om te zien wat het is, en zet een vinkje uit als je iets wilt laten staan.',
    'This is what Savour will do. Click a line to see the details, and untick anything you want to keep as it is.',
    'Das wird Savour tun. Klicke auf eine Zeile für die Details und entferne das Häkchen bei allem, was bleiben soll.',
    'Esto es lo que hará Savour. Haz clic en una línea para ver los detalles y desmarca lo que quieras dejar como está.'
  ],
  ['producten samenvoegen', 'products to merge', 'Produkte zusammenführen', 'productos a unir'],
  [
    'Varianten worden één product. De oude namen blijven als schrijfwijze bewaard en de allergenen tellen op.',
    'Variants become one product. The old names are kept as spellings and the allergens add up.',
    'Varianten werden ein Produkt. Die alten Namen bleiben als Schreibweise erhalten und die Allergene werden zusammengezählt.',
    'Las variantes pasan a ser un producto. Los nombres antiguos se guardan como escrituras y los alérgenos se suman.'
  ],
  [
    'producten worden een koppeling met je eigen recept',
    'products become a link to your own recipe',
    'Produkte werden eine Verknüpfung mit deinem eigenen Rezept',
    'productos pasan a ser un vínculo con tu propia receta'
  ],
  [
    'Dit zijn je eigen recepten. De allergenen van het recept tellen dan mee.',
    'These are your own recipes. The allergens of the recipe then count.',
    'Das sind deine eigenen Rezepte. Die Allergene des Rezepts zählen dann mit.',
    'Son tus propias recetas. Entonces cuentan los alérgenos de la receta.'
  ],
  ['allergenen verbeteren', 'allergens to correct', 'Allergene verbessern', 'alérgenos a corregir'],
  [
    'Op basis van de naam: wat erbij komt en wat eraf gaat.',
    'Based on the name: what is added and what is removed.',
    'Anhand des Namens: was dazukommt und was wegfällt.',
    'Según el nombre: lo que se añade y lo que se quita.'
  ],
  ['producten weghalen', 'products to remove', 'Produkte entfernen', 'productos a quitar'],
  [
    'Geen ingrediënt, of te algemeen om te weten wat erin zit (zoals "sap" of "olie"). De namen komen terug bij Nog te koppelen.',
    'Not an ingredient, or too general to know what is in it (such as "juice" or "oil"). The names go back to Still to link.',
    'Keine Zutat oder zu allgemein, um zu wissen, was drin ist (wie „Saft“ oder „Öl“). Die Namen kommen zurück zu Noch zu verknüpfen.',
    'No es un ingrediente, o es demasiado general para saber qué contiene (como «zumo» o «aceite»). Los nombres vuelven a Por vincular.'
  ],
  ['Bezig met opruimen…', 'Tidying up…', 'Wird aufgeräumt…', 'Ordenando…'],
  [
    'Je producten zijn al netjes',
    'Your products are already tidy',
    'Deine Produkte sind schon ordentlich',
    'Tus productos ya están ordenados'
  ],
  ['Nog niet overgenomen', 'Not adopted yet', 'Noch nicht übernommen', 'Aún no adoptado'],
  ['Voorstellen overnemen', 'Adopt suggestions', 'Vorschläge übernehmen', 'Adoptar sugerencias'],
  [
    'Dit zijn de allergenen die Savour bij deze producten voorstelt. Klopt iets niet bij jouw merk, open het product dan in de lijst en pas het aan.',
    'These are the allergens Savour suggests for these products. If something is different for your brand, open the product in the list and change it.',
    'Das sind die Allergene, die Savour für diese Produkte vorschlägt. Ist bei deiner Marke etwas anders, öffne das Produkt in der Liste und ändere es.',
    'Estos son los alérgenos que Savour sugiere para estos productos. Si algo es distinto en tu marca, abre el producto en la lista y cámbialo.'
  ],
  ['Alles overnemen', 'Adopt all', 'Alle übernehmen', 'Adoptar todo'],
  [
    'producten nog niet overgenomen',
    'products not adopted yet',
    'Produkte noch nicht übernommen',
    'productos aún no adoptados'
  ],
  ['Bekijken en overnemen', 'Review and adopt', 'Ansehen und übernehmen', 'Revisar y adoptar'],
  ['van', 'of', 'von', 'de'],
  [
    'recepten hebben complete allergenen',
    'recipes have complete allergens',
    'Rezepten haben vollständige Allergene',
    'recetas tienen alérgenos completos'
  ],
  ['namen nog te koppelen', 'names still to link', 'Namen noch zu verknüpfen', 'nombres por vincular'],
  [
    'schrijfwijzen worden een eigen product',
    'spellings become a product of their own',
    'Schreibweisen werden ein eigenes Produkt',
    'variantes pasan a ser un producto propio'
  ],
  [
    'Deze namen hebben een allergeen dat het hoofdproduct niet heeft, zoals FODMAP in amandelpasta of alcohol in likeur. Ze worden een eigen product; wat alleen die naam meebracht, gaat bij het hoofdproduct af.',
    'These names have an allergen the main product does not have, such as FODMAP in almond paste or alcohol in liqueur. They become a product of their own; anything only that name brought in is removed from the main product.',
    'Diese Namen haben ein Allergen, das das Hauptprodukt nicht hat, etwa FODMAP in Mandelpaste oder Alkohol in Likör. Sie werden ein eigenes Produkt; was nur dieser Name mitbrachte, entfällt beim Hauptprodukt.',
    'Estos nombres tienen un alérgeno que el producto principal no tiene, como FODMAP en la pasta de almendra o alcohol en un licor. Pasan a ser un producto propio; lo que solo aportaba ese nombre se quita del producto principal.'
  ],
  ['eigen product', 'own product', 'eigenes Produkt', 'producto propio'],
  ['uit', 'from', 'aus', 'de'],
  [
    'Niet alles kon gekoppeld worden; probeer het opnieuw',
    'Not everything could be linked; please try again',
    'Nicht alles konnte verknüpft werden; versuche es erneut',
    'No se pudo vincular todo; inténtalo de nuevo'
  ],
  [
    'Per recept welke allergenen erin zitten, ook via je basisrecepten.',
    'Which allergens are in each recipe, including through your base recipes.',
    'Welche Allergene in jedem Rezept stecken, auch über deine Grundrezepte.',
    'Qué alérgenos hay en cada receta, también a través de tus recetas base.'
  ],
  [
    'Savour koppelt de ingrediënten uit je recepten vanzelf. Jij bevestigt alleen wat Savour voorstelt.',
    'Savour links the ingredients in your recipes by itself. You only confirm what Savour suggests.',
    'Savour verknüpft die Zutaten deiner Rezepte von selbst. Du bestätigst nur, was Savour vorschlägt.',
    'Savour vincula solo los ingredientes de tus recetas. Tú solo confirmas lo que Savour propone.'
  ],
  ['Nakijken', 'To check', 'Prüfen', 'Revisar'],
  ['Mijn recepten', 'My recipes', 'Meine Rezepte', 'Mis recetas'],
  ['Klopt dit?', 'Is this right?', 'Stimmt das?', '¿Es correcto?'],
  [
    'Hier zit volgens Savour in:',
    'According to Savour this contains:',
    'Laut Savour ist hier drin:',
    'Según Savour contiene:'
  ],
  ['geen allergenen', 'no allergens', 'keine Allergene', 'ningún alérgeno'],
  ['nog in geen recept', 'not in any recipe yet', 'noch in keinem Rezept', 'aún en ninguna receta'],
  ['Klopt', 'Correct', 'Stimmt', 'Correcto'],
  ['Later', 'Later', 'Später', 'Más tarde'],
  [
    'Controleer het etiket als je twijfelt: elk merk is anders.',
    'Check the label if in doubt: every brand is different.',
    'Prüfe im Zweifel das Etikett: jede Marke ist anders.',
    'Si dudas, mira la etiqueta: cada marca es distinta.'
  ],
  ['Is dit je eigen recept?', 'Is this your own recipe?', 'Ist das dein eigenes Rezept?', '¿Es tu propia receta?'],
  ['lijkt op je recept', 'looks like your recipe', 'ähnelt deinem Rezept', 'se parece a tu receta'],
  ['Ja, dat recept', 'Yes, that recipe', 'Ja, dieses Rezept', 'Sí, esa receta'],
  [
    'Dan tellen de allergenen van dat recept mee.',
    'The allergens of that recipe then count too.',
    'Dann zählen die Allergene dieses Rezepts mit.',
    'Así cuentan también los alérgenos de esa receta.'
  ],
  ['Aanpassen?', 'Change it?', 'Ändern?', '¿Cambiarlo?'],
  ['Naar de bereiding?', 'Move to the method?', 'Zur Zubereitung?', '¿Pasar a la preparación?'],
  ['Weghalen?', 'Remove it?', 'Entfernen?', '¿Quitarlo?'],
  ['Ja, aanpassen', 'Yes, change', 'Ja, ändern', 'Sí, cambiar'],
  ['Ja, verplaatsen', 'Yes, move', 'Ja, verschieben', 'Sí, mover'],
  ['Ja, weghalen', 'Yes, remove', 'Ja, entfernen', 'Sí, quitar'],
  ['in je recept', 'in your recipe', 'in deinem Rezept', 'en tu receta'],
  ['Wordt:', 'Becomes:', 'Wird:', 'Queda:'],
  ['Wat is dit?', 'What is this?', 'Was ist das?', '¿Qué es esto?'],
  [
    'Savour weet niet welk ingrediënt dit is',
    'Savour does not know which ingredient this is',
    'Savour weiß nicht, welche Zutat das ist',
    'Savour no sabe qué ingrediente es'
  ],
  ['Kies ingrediënt', 'Choose ingredient', 'Zutat wählen', 'Elegir ingrediente'],
  ['Mijn eigen recept', 'My own recipe', 'Mein eigenes Rezept', 'Mi propia receta'],
  ['Alles is nagekeken', 'Everything is checked', 'Alles ist geprüft', 'Todo está revisado'],
  [
    'Nieuwe recepten koppelt Savour vanzelf. Komt er iets bij waar Savour twijfelt, dan zie je het hier.',
    'Savour links new recipes by itself. If something comes up that Savour is unsure about, you will see it here.',
    'Neue Rezepte verknüpft Savour von selbst. Ist Savour sich bei etwas unsicher, siehst du es hier.',
    'Savour vincula solo las recetas nuevas. Si hay algo de lo que Savour duda, lo verás aquí.'
  ],
  ['Je hebt alles bekeken', 'You have looked at everything', 'Du hast alles angesehen', 'Lo has revisado todo'],
  [
    'Eén vraag heb je voor later bewaard.',
    'You saved one question for later.',
    'Eine Frage hast du für später aufgehoben.',
    'Has guardado una pregunta para más tarde.'
  ],
  ['Opnieuw bekijken', 'Look again', 'Erneut ansehen', 'Volver a revisar'],
  ['Zoek een ingrediënt', 'Search an ingredient', 'Zutat suchen', 'Buscar un ingrediente'],
  ['＋ Ingrediënt', '＋ Ingredient', '＋ Zutat', '＋ Ingrediente'],
  ['Bevestigd', 'Confirmed', 'Bestätigt', 'Confirmado'],
  ['Voorstel', 'Suggestion', 'Vorschlag', 'Propuesta'],
  [
    'Geen ingrediënten gevonden.',
    'No ingredients found.',
    'Keine Zutaten gefunden.',
    'No se encontraron ingredientes.'
  ],
  [
    'Nog geen ingrediënten. Savour vult deze lijst vanzelf met de ingrediënten uit je recepten.',
    'No ingredients yet. Savour fills this list by itself with the ingredients from your recipes.',
    'Noch keine Zutaten. Savour füllt diese Liste von selbst mit den Zutaten deiner Rezepte.',
    'Aún no hay ingredientes. Savour llena esta lista solo con los ingredientes de tus recetas.'
  ],
  ['Altijd aan', 'Always on', 'Immer an', 'Siempre activos'],
  [
    'De 14 allergenen die je volgens de wet moet kunnen noemen.',
    'The 14 allergens you are required by law to be able to name.',
    'Die 14 Allergene, die du laut Gesetz nennen können musst.',
    'Los 14 alérgenos que la ley te obliga a poder indicar.'
  ],
  ['Zelf aanzetten', 'Turn on yourself', 'Selbst einschalten', 'Activar tú mismo'],
  [
    'Waar gasten vaak naar vragen, voor hun geloof, dieet of een intolerantie. Wat je uitzet, blijft bewaard; je ziet het alleen niet meer.',
    'What guests often ask about, for their faith, diet or an intolerance. Anything you turn off is kept; you just no longer see it.',
    'Wonach Gäste oft fragen, wegen Glauben, Ernährung oder einer Unverträglichkeit. Was du ausschaltest, bleibt gespeichert; du siehst es nur nicht mehr.',
    'Lo que los clientes suelen preguntar por su religión, dieta o una intolerancia. Lo que desactives se guarda; simplemente ya no lo ves.'
  ],
  [
    'Savour zoekt bij elk ingrediënt in je recepten de allergenen op en telt ze per recept op, ook via basisrecepten. Jij bevestigt wat Savour voorstelt. De allergenen komen ook op je prints.',
    'Savour looks up the allergens for every ingredient in your recipes and adds them up per recipe, including through base recipes. You confirm what Savour suggests. The allergens also appear on your prints.',
    'Savour sucht zu jeder Zutat in deinen Rezepten die Allergene heraus und zählt sie pro Rezept zusammen, auch über Grundrezepte. Du bestätigst, was Savour vorschlägt. Die Allergene stehen auch auf deinen Ausdrucken.',
    'Savour busca los alérgenos de cada ingrediente de tus recetas y los suma por receta, también a través de recetas base. Tú confirmas lo que Savour propone. Los alérgenos también aparecen en tus impresiones.'
  ],
  [
    'Allergenen werken zodra de database is bijgewerkt.',
    'Allergens work once the database has been updated.',
    'Allergene funktionieren, sobald die Datenbank aktualisiert ist.',
    'Los alérgenos funcionan cuando se actualice la base de datos.'
  ],
  [
    'Dit heb je eerder weggehaald als geen ingrediënt.',
    'You removed this before as not an ingredient.',
    'Das hast du schon einmal als keine Zutat entfernt.',
    'Ya lo quitaste antes porque no es un ingrediente.'
  ],
  [
    'Dit lijkt geen ingrediënt, maar een stukje uitleg of bereiding.',
    'This does not look like an ingredient, but like a note or part of the method.',
    'Das sieht nicht nach einer Zutat aus, sondern nach einer Notiz oder einem Teil der Zubereitung.',
    'No parece un ingrediente, sino una nota o parte de la preparación.'
  ],
  ['Is wel een ingrediënt', 'It is an ingredient', 'Ist doch eine Zutat', 'Sí es un ingrediente'],
  ['nog niet compleet', 'not complete yet', 'noch nicht vollständig', 'aún no completo'],
  ['1 allergeen', '1 allergen', '1 Allergen', '1 alérgeno'],
  ['geen van de 14', 'none of the 14', 'keines der 14', 'ninguno de los 14'],
  ['Allergenenkaart', 'Allergen chart', 'Allergenkarte', 'Carta de alérgenos'],
  ['basisrecept', 'base recipe', 'Grundrezept', 'receta base'],
  ['nog onbekend', 'not known yet', 'noch unbekannt', 'aún desconocido'],
  ['nog onbekend:', 'not known yet:', 'noch unbekannt:', 'aún desconocido:'],
  ['voorstel', 'suggestion', 'Vorschlag', 'propuesta'],
  ['Hele recept', 'Whole recipe', 'Ganzes Rezept', 'Receta completa'],
  [
    'Nog niet compleet. Bij een vraagteken weet Savour nog niet wat erin zit.',
    'Not complete yet. A question mark means Savour does not know yet what is in it.',
    'Noch nicht vollständig. Bei einem Fragezeichen weiß Savour noch nicht, was drin ist.',
    'Aún no completo. Un signo de interrogación significa que Savour aún no sabe qué contiene.'
  ],
  [
    'Compleet: alle ingrediënten zijn nagekeken.',
    'Complete: all ingredients have been checked.',
    'Vollständig: alle Zutaten sind geprüft.',
    'Completo: todos los ingredientes están revisados.'
  ],
  ['bevat', 'contains', 'enthält', 'contiene'],
  ['nog niet zeker', 'not sure yet', 'noch nicht sicher', 'aún no seguro'],
  ['Met allergenen', 'With allergens', 'Mit Allergenen', 'Con alérgenos'],
  ['Verschilt per merk', 'Differs by brand', 'Unterscheidet sich je Marke', 'Cambia según la marca'],
  ['Volgens de Savour-lijst:', 'According to the Savour list:', 'Laut der Savour-Liste:', 'Según la lista de Savour:'],
  [
    'Klopt dat ook voor het merk dat jij gebruikt? Kijk op het etiket.',
    'Is that also right for the brand you use? Check the label.',
    'Stimmt das auch für die Marke, die du verwendest? Sieh aufs Etikett.',
    '¿También es así para la marca que usas? Mira la etiqueta.'
  ],
  ['Klopt voor mijn merk', 'Right for my brand', 'Stimmt für meine Marke', 'Correcto para mi marca'],
  [
    'Staat een ingrediënt in de Savour-lijst, dan telt het meteen mee. Is het bij jouw merk anders? Open het en maak je eigen versie; die gaat dan voor.',
    'If an ingredient is in the Savour list, it counts straight away. Is it different for your brand? Open it and make your own version; that one then takes priority.',
    'Steht eine Zutat in der Savour-Liste, zählt sie sofort mit. Ist es bei deiner Marke anders? Öffne sie und erstelle deine eigene Version; die hat dann Vorrang.',
    'Si un ingrediente está en la lista de Savour, cuenta enseguida. ¿Es distinto en tu marca? Ábrelo y crea tu propia versión; esa tendrá prioridad.'
  ],
  ['Per merk nakijken', 'Check per brand', 'Je Marke prüfen', 'Revisar por marca'],
  ['Savour-lijst', 'Savour list', 'Savour-Liste', 'Lista de Savour'],
  [
    'Let op: allergenen verschillen per merk.',
    'Note: allergens differ by brand.',
    'Achtung: Allergene unterscheiden sich je Marke.',
    'Atención: los alérgenos cambian según la marca.'
  ],
  [
    'Denk aan gelatine (varken, rund of vis), sojasaus (met of zonder gluten), chocolade (melk, soja, noten), bouillon en fond (selderij, gluten), worst en vleeswaren, pesto (noten), mayonaise (ei, mosterd) en paneermeel. Controleer het etiket van jouw merk en pas het ingrediënt zo nodig aan.',
    'Think of gelatine (pork, beef or fish), soy sauce (with or without gluten), chocolate (milk, soy, nuts), stock (celery, gluten), sausage and cold cuts, pesto (nuts), mayonnaise (egg, mustard) and breadcrumbs. Check the label of your brand and adjust the ingredient where needed.',
    'Denk an Gelatine (Schwein, Rind oder Fisch), Sojasauce (mit oder ohne Gluten), Schokolade (Milch, Soja, Nüsse), Brühe und Fond (Sellerie, Gluten), Wurst und Aufschnitt, Pesto (Nüsse), Mayonnaise (Ei, Senf) und Paniermehl. Prüfe das Etikett deiner Marke und passe die Zutat bei Bedarf an.',
    'Piensa en la gelatina (cerdo, vaca o pescado), la salsa de soja (con o sin gluten), el chocolate (leche, soja, frutos secos), el caldo y el fondo (apio, gluten), los embutidos, el pesto (frutos secos), la mayonesa (huevo, mostaza) y el pan rallado. Revisa la etiqueta de tu marca y ajusta el ingrediente si hace falta.'
  ],
  [
    'Volgens de Savour-lijst en je eigen ingrediënten. Controleer bij twijfel het etiket van jouw merk.',
    'According to the Savour list and your own ingredients. If in doubt, check the label of your brand.',
    'Laut der Savour-Liste und deinen eigenen Zutaten. Prüfe im Zweifel das Etikett deiner Marke.',
    'Según la lista de Savour y tus propios ingredientes. Si dudas, revisa la etiqueta de tu marca.'
  ],
  [
    'Alles automatisch koppelen',
    'Link everything automatically',
    'Alles automatisch verknüpfen',
    'Vincular todo automáticamente'
  ],
  [
    'Savour koppelt elke naam aan het product of eigen recept dat erbij hoort en maakt nieuwe producten met hun allergenen. Je ziet eerst wat er gebeurt.',
    'Savour links each name to the matching product or your own recipe and creates new products with their allergens. You first see what will happen.',
    'Savour verknüpft jeden Namen mit dem passenden Produkt oder eigenen Rezept und legt neue Produkte mit ihren Allergenen an. Du siehst zuerst, was passiert.',
    'Savour vincula cada nombre con el producto o la receta propia que corresponde y crea productos nuevos con sus alérgenos. Primero ves lo que va a pasar.'
  ],
  [
    'Namen uit je recepten zonder product, de meest gebruikte bovenaan. Eén keer koppelen geldt voor al je recepten.',
    'Names from your recipes without a product, most used first. Linking once applies to all your recipes.',
    'Namen aus deinen Rezepten ohne Produkt, die meistgenutzten oben. Einmal verknüpfen gilt für alle Rezepte.',
    'Nombres de tus recetas sin producto, los más usados primero. Vincular una vez vale para todas tus recetas.'
  ],
  [
    'Dit gaat Savour doen. Klik op een regel om te zien welke namen het zijn. Elk product kun je daarna nog aanpassen.',
    'This is what Savour will do. Click a line to see which names. You can still change each product afterwards.',
    'Das wird Savour tun. Klicke auf eine Zeile, um die Namen zu sehen. Jedes Produkt kannst du danach noch ändern.',
    'Esto es lo que hará Savour. Haz clic en una línea para ver los nombres. Después puedes cambiar cada producto.'
  ],
  [
    'namen koppelen aan je eigen recept',
    'names to link to your own recipe',
    'Namen mit deinem eigenen Rezept verknüpfen',
    'nombres a vincular con tu propia receta'
  ],
  [
    'namen koppelen aan een bestaand product',
    'names to link to an existing product',
    'Namen mit einem vorhandenen Produkt verknüpfen',
    'nombres a vincular con un producto existente'
  ],
  ['nieuwe producten maken', 'new products to create', 'neue Produkte anlegen', 'productos nuevos a crear'],
  ['Alles koppelen', 'Link everything', 'Alles verknüpfen', 'Vincular todo'],
  ['Bezig met koppelen…', 'Linking…', 'Wird verknüpft…', 'Vinculando…'],
  [
    'Savour vond geen namen meer om automatisch te koppelen',
    'Savour found no more names to link automatically',
    'Savour hat keine Namen mehr zum automatischen Verknüpfen gefunden',
    'Savour no encontró más nombres para vincular automáticamente'
  ],
  ['Allergenen kloppen', 'Allergens are correct', 'Allergene stimmen', 'Los alérgenos son correctos'],
  [
    'Zet dit uit als je het nog wilt nakijken; dan telt het product nog niet mee.',
    'Switch this off if you still want to check it; the product then does not count yet.',
    'Schalte das aus, wenn du es noch prüfen willst; dann zählt das Produkt noch nicht.',
    'Desactívalo si aún quieres revisarlo; así el producto todavía no cuenta.'
  ],
  [
    'Product nog niet laten meetellen?',
    'Not count the product yet?',
    'Produkt noch nicht mitzählen?',
    '¿No contar el producto todavía?'
  ],
  [
    'De aangevinkte allergenen worden bewaard. Het product telt pas mee als je "Allergenen kloppen" aanzet.',
    'The ticked allergens are saved. The product only counts once you switch on "Allergens are correct".',
    'Die angekreuzten Allergene werden gespeichert. Das Produkt zählt erst, wenn du „Allergene stimmen“ einschaltest.',
    'Los alérgenos marcados se guardan. El producto solo cuenta cuando activas «Los alérgenos son correctos».'
  ],
  [
    'Voorstel van Savour op basis van de naam. Pas het aan als het bij jouw merk anders is.',
    'Savour’s suggestion based on the name. Change it if it is different for your brand.',
    'Vorschlag von Savour anhand des Namens. Ändere ihn, wenn es bei deiner Marke anders ist.',
    'Sugerencia de Savour según el nombre. Cámbiala si en tu marca es distinto.'
  ],
  [
    'Savour kent hier geen allergenen bij. Weet je dat er wel iets in zit, vink het dan aan.',
    'Savour knows no allergens for this. If you know it contains something, tick it.',
    'Savour kennt hierzu keine Allergene. Weißt du, dass etwas drin ist, kreuze es an.',
    'Savour no conoce alérgenos para esto. Si sabes que contiene algo, márcalo.'
  ],
  [
    'Savour zet ruim 200 veelgebruikte keukenproducten voor je klaar, zoals bloem, slagroom, eidooier en zout, met hun allergenen en de schrijfwijzen uit recepten. Je beantwoordt eerst drie korte vragen. Elk product kun je later aanpassen.',
    'Savour prepares over 200 common kitchen products for you, such as flour, cream, egg yolk and salt, with their allergens and the spellings used in recipes. First you answer three short questions. You can change each product later.',
    'Savour legt über 200 gängige Küchenprodukte für dich an, etwa Mehl, Sahne, Eigelb und Salz, mit ihren Allergenen und den Schreibweisen aus Rezepten. Zuerst beantwortest du drei kurze Fragen. Jedes Produkt kannst du später ändern.',
    'Savour te prepara más de 200 productos de cocina habituales, como harina, nata, yema y sal, con sus alérgenos y las formas de escribirlos en recetas. Primero respondes tres preguntas breves. Puedes cambiar cada producto más adelante.'
  ],
  [
    'Welke allergenen wil je bijhouden?',
    'Which allergens do you want to track?',
    'Welche Allergene möchtest du erfassen?',
    '¿Qué alérgenos quieres registrar?'
  ],
  [
    'Wettelijk verplicht zijn de 14 allergenen van de EU. Je kunt aanvullen met kenmerken waar gasten vaak naar vragen, zoals lactose, ui, gevogelte of histamine. Je kunt dit later altijd aanpassen.',
    'The 14 EU allergens are required by law. You can add characteristics guests often ask about, such as lactose, onion, poultry or histamine. You can always change this later.',
    'Gesetzlich vorgeschrieben sind die 14 Allergene der EU. Du kannst Merkmale ergänzen, nach denen Gäste oft fragen, etwa Laktose, Zwiebel, Geflügel oder Histamin. Das kannst du später jederzeit ändern.',
    'Por ley son obligatorios los 14 alérgenos de la UE. Puedes añadir características por las que los clientes preguntan a menudo, como lactosa, cebolla, aves o histamina. Puedes cambiarlo más adelante.'
  ],
  ['Alleen de 14 wettelijke', 'Only the 14 required by law', 'Nur die 14 gesetzlichen', 'Solo los 14 obligatorios'],
  ['Aanvullen', 'Add more', 'Ergänzen', 'Añadir más'],
  ['Welke allergenen?', 'Which allergens?', 'Welche Allergene?', '¿Qué alérgenos?'],
  [
    'De 14 wettelijke allergenen houdt Savour altijd bij. Vink aan wat je daarnaast wilt zien. Wat je uitzet, blijft bewaard maar zie je niet meer.',
    'Savour always tracks the 14 allergens required by law. Tick what else you want to see. What you switch off is kept but no longer shown.',
    'Die 14 gesetzlichen Allergene erfasst Savour immer. Kreuze an, was du zusätzlich sehen willst. Was du ausschaltest, bleibt gespeichert, wird aber nicht mehr angezeigt.',
    'Savour siempre registra los 14 alérgenos obligatorios. Marca qué más quieres ver. Lo que desactives se guarda, pero ya no se muestra.'
  ],
  ['Vlees', 'Meat', 'Fleisch', 'Carne'],
  ['Groente, fruit en zaden', 'Vegetables, fruit and seeds', 'Gemüse, Obst und Samen', 'Verduras, fruta y semillas'],
  ['Intoleranties en overig', 'Intolerances and other', 'Unverträglichkeiten und Sonstiges', 'Intolerancias y otros'],
  ['Alles aanvinken', 'Tick all', 'Alle ankreuzen', 'Marcar todo'],
  ['Alles uitvinken', 'Untick all', 'Alle abwählen', 'Desmarcar todo'],
  ['Startlijst', 'Starter list', 'Startliste', 'Lista inicial'],
  [
    'Savour zet ruim 200 veelgebruikte keukenproducten voor je klaar, zoals bloem, slagroom, eidooier en zout, met hun allergenen en de schrijfwijzen uit recepten. Je beantwoordt eerst drie korte vragen. Daarna bevestig je de producten zelf.',
    'Savour prepares over 200 common kitchen products for you, such as flour, cream, egg yolk and salt, with their allergens and the spellings used in recipes. First you answer three short questions. Then you confirm the products yourself.',
    'Savour legt über 200 gängige Küchenprodukte für dich an, etwa Mehl, Sahne, Eigelb und Salz, mit ihren Allergenen und den Schreibweisen aus Rezepten. Zuerst beantwortest du drei kurze Fragen. Danach bestätigst du die Produkte selbst.',
    'Savour te prepara más de 200 productos de cocina habituales, como harina, nata, yema y sal, con sus alérgenos y las formas de escribirlos en recetas. Primero respondes tres preguntas breves. Después confirmas tú los productos.'
  ],
  ['Startlijst maken', 'Create starter list', 'Startliste anlegen', 'Crear lista inicial'],
  ['Startlijst controleren', 'Check starter list', 'Startliste prüfen', 'Revisar lista inicial'],
  [
    'basisproducten met vaste allergenen',
    'basic products with fixed allergens',
    'Grundprodukte mit festen Allergenen',
    'productos básicos con alérgenos fijos'
  ],
  ['Bekijken en bevestigen', 'Review and confirm', 'Ansehen und bestätigen', 'Revisar y confirmar'],
  [
    'producten: kijk het etiket na',
    'products: check the label',
    'Produkte: Etikett prüfen',
    'productos: revisa la etiqueta'
  ],
  ['Tonen', 'Show', 'Anzeigen', 'Mostrar'],
  ['Startlijst ongedaan maken', 'Undo starter list', 'Startliste rückgängig machen', 'Deshacer lista inicial'],
  ['Startlijst ongedaan maken?', 'Undo starter list?', 'Startliste rückgängig machen?', '¿Deshacer la lista inicial?'],
  ['Welke gelatine gebruik je?', 'Which gelatine do you use?', 'Welche Gelatine verwendest du?', '¿Qué gelatina usas?'],
  ['Varkensgelatine', 'Pork gelatine', 'Schweinegelatine', 'Gelatina de cerdo'],
  ['Rundergelatine', 'Beef gelatine', 'Rindergelatine', 'Gelatina de ternera'],
  ['Visgelatine', 'Fish gelatine', 'Fischgelatine', 'Gelatina de pescado'],
  ['Weet ik niet', 'I don’t know', 'Weiß ich nicht', 'No lo sé'],
  [
    'Dan kijk je het etiket na',
    'Then you check the label',
    'Dann prüfst du das Etikett',
    'Entonces revisas la etiqueta'
  ],
  [
    'Maak je fonds en bouillon zelf, of koop je ze in?',
    'Do you make stocks and broth yourself, or buy them?',
    'Machst du Fonds und Brühe selbst oder kaufst du sie?',
    '¿Haces tú los fondos y caldos o los compras?'
  ],
  [
    'Zelf, als recept in Savour',
    'Myself, as a recipe in Savour',
    'Selbst, als Rezept in Savour',
    'Yo mismo, como receta en Savour'
  ],
  [
    'Koppel ze aan je eigen recept',
    'Link them to your own recipe',
    'Verknüpfe sie mit deinem eigenen Rezept',
    'Vincúlalos a tu propia receta'
  ],
  ['Ingekocht', 'Bought in', 'Gekauft', 'Comprados'],
  [
    'Welk merk chocolade gebruik je meestal?',
    'Which brand of chocolate do you usually use?',
    'Welche Schokoladenmarke verwendest du meistens?',
    '¿Qué marca de chocolate usas normalmente?'
  ],
  ['Ander merk', 'Other brand', 'Andere Marke', 'Otra marca'],
  [
    'Alle producten van de startlijst staan er al',
    'All products from the starter list are already there',
    'Alle Produkte der Startliste sind schon da',
    'Todos los productos de la lista inicial ya están'
  ],
  ['Basisproducten bevestigen', 'Confirm basic products', 'Grundprodukte bestätigen', 'Confirmar productos básicos'],
  [
    'Loop de lijst na. Klopt een product niet, open het dan via de lijst en pas het aan. Na bevestigen tellen deze producten als gecontroleerd.',
    'Go through the list. If a product is not right, open it from the list and change it. After confirming, these products count as checked.',
    'Geh die Liste durch. Stimmt ein Produkt nicht, öffne es über die Liste und ändere es. Nach dem Bestätigen gelten diese Produkte als geprüft.',
    'Revisa la lista. Si un producto no es correcto, ábrelo desde la lista y cámbialo. Tras confirmar, estos productos cuentan como comprobados.'
  ],
  ['Klopt, alles bevestigen', 'Correct, confirm all', 'Stimmt, alle bestätigen', 'Correcto, confirmar todo'],
  ['Etiket nakijken', 'Check label', 'Etikett prüfen', 'Revisar etiqueta'],
  ['Alle producten tonen', 'Show all products', 'Alle Produkte anzeigen', 'Mostrar todos los productos'],
  ['Lactose', 'Lactose', 'Laktose', 'Lactosa'],
  ['Varkensvlees', 'Pork', 'Schweinefleisch', 'Cerdo'],
  ['Rundvlees', 'Beef', 'Rindfleisch', 'Ternera'],
  ['Alcohol', 'Alcohol', 'Alkohol', 'Alcohol'],
  ['Ui', 'Onion', 'Zwiebel', 'Cebolla'],
  ['Uiachtigen', 'Onion family', 'Zwiebelgewächse', 'Familia de la cebolla'],
  ['Knoflook', 'Garlic', 'Knoblauch', 'Ajo'],
  ['Peulvruchten', 'Legumes', 'Hülsenfrüchte', 'Legumbres'],
  ['Maïs', 'Corn', 'Mais', 'Maíz'],
  ['Glutamaat (E621)', 'Glutamate (E621)', 'Glutamat (E621)', 'Glutamato (E621)'],
  ['Nachtschade', 'Nightshades', 'Nachtschattengewächse', 'Solanáceas'],
  ['Steenfruit', 'Stone fruit', 'Steinobst', 'Fruta de hueso'],
  ['Koriander', 'Coriander', 'Koriander', 'Cilantro'],
  ['Lam en schaap', 'Lamb and mutton', 'Lamm und Schaf', 'Cordero y oveja'],
  ['Wild', 'Game', 'Wild', 'Caza'],
  ['Gevogelte', 'Poultry', 'Geflügel', 'Aves'],
  ['Paddenstoelen', 'Mushrooms', 'Pilze', 'Setas'],
  ['Pijnboompitten', 'Pine nuts', 'Pinienkerne', 'Piñones'],
  ['Kokos', 'Coconut', 'Kokos', 'Coco'],
  ['Maanzaad', 'Poppy seed', 'Mohn', 'Semillas de amapola'],
  ['Histamine', 'Histamine', 'Histamin', 'Histamina'],
  ['Fructose', 'Fructose', 'Fruktose', 'Fructosa'],
  ['FODMAP', 'FODMAP', 'FODMAP', 'FODMAP'],
  ['Bevat ook', 'Also contains', 'Enthält auch', 'Contiene también'],
  [
    'Extra, niet wettelijk verplicht',
    'Extra, not required by law',
    'Zusätzlich, nicht gesetzlich vorgeschrieben',
    'Extra, no obligatorio por ley'
  ],
  [
    'Opslaan is geweigerd. Controleer of je Savour Pro hebt of sous-chef bent in dit keukenteam.',
    'Saving was refused. Check that you have Savour Pro or are a sous-chef in this kitchen team.',
    'Speichern wurde abgelehnt. Prüfe, ob du Savour Pro hast oder Sous-Chef in diesem Küchenteam bist.',
    'Se rechazó el guardado. Comprueba que tienes Savour Pro o eres sous-chef en este equipo de cocina.'
  ],
  ['Gevonden in de basislijst', 'Found in the base list', 'In der Basisliste gefunden', 'Encontrado en la lista base'],
  [
    'Voorstel op basis van de naam. Controleer het etiket of de productspecificatie.',
    'Suggestion based on the name. Check the label or the product specification.',
    'Vorschlag anhand des Namens. Prüfe das Etikett oder die Produktspezifikation.',
    'Propuesta según el nombre. Comprueba la etiqueta o la ficha técnica.'
  ],
  [
    'In de basislijst staan hier geen allergenen bij. Dat is geen garantie: controleer het etiket.',
    'The base list shows no allergens for this. That is no guarantee: check the label.',
    'In der Basisliste stehen hierzu keine Allergene. Das ist keine Garantie: Prüfe das Etikett.',
    'La lista base no indica alérgenos para esto. No es una garantía: comprueba la etiqueta.'
  ],
  ['Basislijst: ©', 'Base list: ©', 'Basisliste: ©', 'Lista base: ©'],
  ['Keuken', 'Kitchen', 'Küche', 'Cocina'],
  ['Producten & allergenen', 'Products & allergens', 'Produkte & Allergene', 'Productos y alérgenos'],
  [
    'Leg per product de allergenen vast. Savour koppelt de ingrediënten uit je recepten op naam en telt de allergenen per recept op, ook via basisrecepten.',
    'Record the allergens for each product. Savour links the ingredients in your recipes by name and adds up the allergens per recipe, including through base recipes.',
    'Lege die Allergene pro Produkt fest. Savour verknüpft die Zutaten deiner Rezepte über den Namen und zählt die Allergene pro Rezept zusammen, auch über Grundrezepte.',
    'Registra los alérgenos de cada producto. Savour vincula los ingredientes de tus recetas por nombre y suma los alérgenos por receta, también a través de recetas base.'
  ],
  ['＋ Product', '＋ Product', '＋ Produkt', '＋ Producto'],
  ['Gluten', 'Gluten', 'Gluten', 'Gluten'],
  ['Schaaldieren', 'Crustaceans', 'Krebstiere', 'Crustáceos'],
  ['Eieren', 'Eggs', 'Eier', 'Huevos'],
  ['Vis', 'Fish', 'Fisch', 'Pescado'],
  ["Pinda's", 'Peanuts', 'Erdnüsse', 'Cacahuetes'],
  ['Soja', 'Soy', 'Soja', 'Soja'],
  ['Melk', 'Milk', 'Milch', 'Leche'],
  ['Noten', 'Nuts', 'Schalenfrüchte', 'Frutos de cáscara'],
  ['Selderij', 'Celery', 'Sellerie', 'Apio'],
  ['Mosterd', 'Mustard', 'Senf', 'Mostaza'],
  ['Sesamzaad', 'Sesame', 'Sesam', 'Sésamo'],
  ['Sulfiet', 'Sulphites', 'Sulfite', 'Sulfitos'],
  ['Lupine', 'Lupin', 'Lupinen', 'Altramuces'],
  ['Weekdieren', 'Molluscs', 'Weichtiere', 'Moluscos'],
  ['Allergenen', 'Allergens', 'Allergene', 'Alérgenos'],
  ['＋ Allergenen bepalen', '＋ Determine allergens', '＋ Allergene bestimmen', '＋ Determinar alérgenos'],
  ['Details', 'Details', 'Details', 'Detalles'],
  [
    'Bevat geen van de 14 allergenen.',
    'Contains none of the 14 allergens.',
    'Enthält keines der 14 Allergene.',
    'No contiene ninguno de los 14 alérgenos.'
  ],
  ['Geen allergenen', 'No allergens', 'Keine Allergene', 'Sin alérgenos'],
  ['Invullen', 'Fill in', 'Ausfüllen', 'Rellenar'],
  ['Product kiezen', 'Choose product', 'Produkt wählen', 'Elegir producto'],
  ['Nog geen product', 'No product yet', 'Noch kein Produkt', 'Aún sin producto'],
  [
    'Allergenen nog niet gecontroleerd',
    'Allergens not checked yet',
    'Allergene noch nicht geprüft',
    'Alérgenos aún sin comprobar'
  ],
  [
    'Een product geldt voor alle recepten met dezelfde ingrediëntnaam. Gebruikt een regel een eigen recept, zoals een fond? Koppel het via ⋯ Ingrediënt koppelen aan recept; dan tellen de allergenen van dat recept mee.',
    'A product applies to every recipe with the same ingredient name. Does a line use a recipe of your own, such as a stock? Link it via ⋯ Link ingredient to recipe; the allergens of that recipe then count too.',
    'Ein Produkt gilt für alle Rezepte mit demselben Zutatennamen. Nutzt eine Zeile ein eigenes Rezept, etwa einen Fond? Verknüpfe es über ⋯ Zutat mit Rezept verknüpfen; dann zählen die Allergene dieses Rezepts mit.',
    'Un producto se aplica a todas las recetas con el mismo nombre de ingrediente. ¿Una línea usa una receta propia, como un fondo? Vincúlala con ⋯ Vincular ingrediente a receta; así cuentan también los alérgenos de esa receta.'
  ],
  [
    'Kies het product dat bij dit ingrediënt hoort, of maak een nieuw product.',
    'Choose the product that belongs to this ingredient, or create a new product.',
    'Wähle das Produkt zu dieser Zutat oder lege ein neues Produkt an.',
    'Elige el producto de este ingrediente o crea un producto nuevo.'
  ],
  ['Zoek een product', 'Search for a product', 'Produkt suchen', 'Buscar un producto'],
  ['＋ Nieuw product', '＋ New product', '＋ Neues Produkt', '＋ Producto nuevo'],
  ['Product', 'Product', 'Produkt', 'Producto'],
  ['Nieuw product', 'New product', 'Neues Produkt', 'Producto nuevo'],
  ['Ook in recepten als', 'Also in recipes as', 'Auch in Rezepten als', 'También en recetas como'],
  [
    'Bijv. koude roomboter, boter',
    'E.g. cold butter, butter',
    'Z. B. kalte Butter, Butter',
    'P. ej. mantequilla fría, mantequilla'
  ],
  [
    'Gescheiden door komma’s. Elke naam koppelt de ingrediëntregels met die naam aan dit product.',
    'Separated by commas. Each name links the ingredient lines with that name to this product.',
    'Durch Kommas getrennt. Jeder Name verknüpft die Zutatenzeilen mit diesem Namen mit diesem Produkt.',
    'Separados por comas. Cada nombre vincula a este producto las líneas de ingredientes con ese nombre.'
  ],
  [
    'Voorstel van Savour op basis van de naam. Controleer het etiket of de productspecificatie.',
    'Suggested by Savour based on the name. Check the label or the product specification.',
    'Vorschlag von Savour anhand des Namens. Prüfe das Etikett oder die Produktspezifikation.',
    'Propuesta de Savour según el nombre. Comprueba la etiqueta o la ficha técnica.'
  ],
  ['Opmerking', 'Note', 'Anmerkung', 'Observación'],
  [
    'Bijv. kan sporen van noten bevatten',
    'E.g. may contain traces of nuts',
    'Z. B. kann Spuren von Nüssen enthalten',
    'P. ej. puede contener trazas de frutos de cáscara'
  ],
  [
    'Allergenen gecontroleerd op het etiket of de productspecificatie',
    'Allergens checked on the label or product specification',
    'Allergene auf dem Etikett oder in der Produktspezifikation geprüft',
    'Alérgenos comprobados en la etiqueta o la ficha técnica'
  ],
  [
    'Pas na deze controle telt het product mee als compleet, ook als er geen allergenen in zitten.',
    'Only after this check does the product count as complete, even if it contains no allergens.',
    'Erst nach dieser Prüfung gilt das Produkt als vollständig, auch wenn es keine Allergene enthält.',
    'Solo tras esta comprobación el producto cuenta como completo, aunque no contenga alérgenos.'
  ],
  ['Vul een naam in', 'Enter a name', 'Gib einen Namen ein', 'Introduce un nombre'],
  [
    'Allergenen nog niet gecontroleerd?',
    'Allergens not checked yet?',
    'Allergene noch nicht geprüft?',
    '¿Alérgenos aún sin comprobar?'
  ],
  [
    'De aangevinkte allergenen worden bewaard, maar het product telt pas als compleet als je het etiket hebt gecontroleerd en het vinkje zet.',
    'The ticked allergens are saved, but the product only counts as complete once you have checked the label and tick the box.',
    'Die angehakten Allergene werden gespeichert, aber das Produkt gilt erst als vollständig, wenn du das Etikett geprüft und das Häkchen gesetzt hast.',
    'Los alérgenos marcados se guardan, pero el producto solo cuenta como completo cuando hayas comprobado la etiqueta y marques la casilla.'
  ],
  ['Zo bewaren', 'Save like this', 'So speichern', 'Guardar así'],
  [
    'De recepten blijven zoals ze zijn; de ingrediënten met deze naam hebben dan geen product meer.',
    'The recipes stay as they are; the ingredients with this name then no longer have a product.',
    'Die Rezepte bleiben, wie sie sind; die Zutaten mit diesem Namen haben dann kein Produkt mehr.',
    'Las recetas quedan igual; los ingredientes con este nombre ya no tendrán producto.'
  ],
  ['Naam verplaatsen?', 'Move name?', 'Namen verschieben?', '¿Mover el nombre?'],
  ['Verplaatsen', 'Move', 'Verschieben', 'Mover'],
  ['Mijn producten', 'My products', 'Meine Produkte', 'Mis productos'],
  ['Productlijst', 'Product list', 'Produktliste', 'Lista de productos'],
  [
    'Producten en allergenen werken zodra de database is bijgewerkt.',
    'Products and allergens will work once the database has been updated.',
    'Produkte und Allergene funktionieren, sobald die Datenbank aktualisiert ist.',
    'Productos y alérgenos funcionarán cuando se actualice la base de datos.'
  ],
  ['Allergenen per recept', 'Allergens per recipe', 'Allergene pro Rezept', 'Alérgenos por receta'],
  [
    'Leg per product de allergenen vast. Savour telt ze op per recept, ook via basisrecepten, en zet ze op je prints. Je ziet altijd welke ingrediënten nog niet gecontroleerd zijn.',
    'Record the allergens for each product. Savour adds them up per recipe, including through base recipes, and puts them on your prints. You always see which ingredients have not been checked yet.',
    'Lege die Allergene pro Produkt fest. Savour zählt sie pro Rezept zusammen, auch über Grundrezepte, und setzt sie auf deine Ausdrucke. Du siehst immer, welche Zutaten noch nicht geprüft sind.',
    'Registra los alérgenos de cada producto. Savour los suma por receta, también a través de recetas base, y los pone en tus impresiones. Siempre ves qué ingredientes faltan por comprobar.'
  ],
  ['Savour Pro bekijken', 'View Savour Pro', 'Savour Pro ansehen', 'Ver Savour Pro'],
  ['producten', 'products', 'Produkte', 'productos'],
  [
    'ingrediënten nog te koppelen',
    'ingredients still to link',
    'Zutaten noch zu verknüpfen',
    'ingredientes por vincular'
  ],
  ['nog te controleren', 'still to check', 'noch zu prüfen', 'por comprobar'],
  ['Nog te koppelen', 'Still to link', 'Noch zu verknüpfen', 'Por vincular'],
  [
    'Ingrediënten uit je recepten zonder product. Koppel ze aan een bestaand product of maak een nieuw product; dat geldt meteen voor alle recepten.',
    'Ingredients from your recipes without a product. Link them to an existing product or create a new one; this applies to all recipes at once.',
    'Zutaten aus deinen Rezepten ohne Produkt. Verknüpfe sie mit einem bestehenden Produkt oder lege ein neues an; das gilt sofort für alle Rezepte.',
    'Ingredientes de tus recetas sin producto. Vincúlalos a un producto existente o crea uno nuevo; se aplica al instante a todas las recetas.'
  ],
  ['Koppelen', 'Link', 'Verknüpfen', 'Vincular'],
  ['in 1 recept', 'in 1 recipe', 'in 1 Rezept', 'en 1 receta'],
  ['Minder tonen', 'Show less', 'Weniger anzeigen', 'Mostrar menos'],
  ['Nog te controleren', 'Still to check', 'Noch zu prüfen', 'Por comprobar'],
  ['Geen producten gevonden.', 'No products found.', 'Keine Produkte gefunden.', 'No se encontraron productos.'],
  [
    'Nog geen producten. Koppel hierboven ingrediënten, of voeg een product toe.',
    'No products yet. Link ingredients above, or add a product.',
    'Noch keine Produkte. Verknüpfe oben Zutaten oder füge ein Produkt hinzu.',
    'Aún no hay productos. Vincula ingredientes arriba o añade un producto.'
  ],
  [
    'Nog niet volledig gecontroleerd.',
    'Not fully checked yet.',
    'Noch nicht vollständig geprüft.',
    'Aún no comprobado del todo.'
  ],
  [
    'Verwijderen lukte niet; probeer het opnieuw',
    'Deleting failed; please try again',
    'Löschen hat nicht geklappt; versuche es erneut',
    'No se pudo eliminar; inténtalo de nuevo'
  ],
  // ---- Omrekenen en lege import (2026-11-08) ----
  [
    'Meer omrekenen: op opbrengst of op wat je hebt',
    'More scaling: by yield or by what you have',
    'Mehr umrechnen: nach Ausbeute oder nach dem, was du hast',
    'Más conversiones: por rendimiento o por lo que tienes'
  ],
  [
    'Vul een factor in tussen 0,01 en 1000, bijvoorbeeld 25.',
    'Enter a factor between 0.01 and 1000, for example 25.',
    'Gib einen Faktor zwischen 0,01 und 1000 ein, zum Beispiel 25.',
    'Introduce un factor entre 0,01 y 1000, por ejemplo 25.'
  ],
  ['1 ingrediënt', '1 ingredient', '1 Zutat', '1 ingrediente'],
  ['1 stap', '1 step', '1 Schritt', '1 paso'],
  [
    '1 recept heeft geen ingrediënten',
    '1 recipe has no ingredients',
    '1 Rezept hat keine Zutaten',
    '1 receta no tiene ingredientes'
  ],
  [
    'Dat is meestal geen recept, bijvoorbeeld een webpagina zonder recept. Savour slaat dat recept niet op. De rest opslaan?',
    'That is usually not a recipe, for example a web page without a recipe. Savour will not save that recipe. Save the rest?',
    'Das ist meist kein Rezept, zum Beispiel eine Webseite ohne Rezept. Savour speichert dieses Rezept nicht. Den Rest speichern?',
    'Normalmente no es una receta, por ejemplo una página web sin receta. Savour no guardará esa receta. ¿Guardar el resto?'
  ],
  [
    'Dat is meestal geen recept, bijvoorbeeld een webpagina zonder recept. Savour slaat die recepten niet op. De rest opslaan?',
    'That is usually not a recipe, for example a web page without a recipe. Savour will not save those recipes. Save the rest?',
    'Das ist meist kein Rezept, zum Beispiel eine Webseite ohne Rezept. Savour speichert diese Rezepte nicht. Den Rest speichern?',
    'Normalmente no es una receta, por ejemplo una página web sin receta. Savour no guardará esas recetas. ¿Guardar el resto?'
  ],
  ['De rest opslaan', 'Save the rest', 'Den Rest speichern', 'Guardar el resto'],
  // ---- Categorieën vertalen (2026-11-08) ----
  [
    'Standaardcategorieën in je eigen taal',
    'Default categories in your own language',
    'Standardkategorien in deiner Sprache',
    'Categorías predeterminadas en tu idioma'
  ],
  ['Vertalen', 'Translate', 'Übersetzen', 'Traducir'],
  [
    'Standaardcategorieën in je eigen taal?',
    'Default categories in your own language?',
    'Standardkategorien in deiner Sprache?',
    '¿Categorías predeterminadas en tu idioma?'
  ],
  [
    'Een deel van je categorieën heeft de standaardnaam in een andere taal. Savour kan ze in de taal zetten die je nu gebruikt. Je recepten blijven in dezelfde categorie en je eigen trefwoorden blijven staan.',
    'Some of your categories have the default name in another language. Savour can put them in the language you are using now. Your recipes stay in the same category and your own keywords are kept.',
    'Einige deiner Kategorien haben den Standardnamen in einer anderen Sprache. Savour kann sie in die Sprache setzen, die du gerade nutzt. Deine Rezepte bleiben in derselben Kategorie und deine eigenen Stichwörter bleiben erhalten.',
    'Algunas de tus categorías tienen el nombre predeterminado en otro idioma. Savour puede ponerlas en el idioma que usas ahora. Tus recetas siguen en la misma categoría y tus propias palabras clave se mantienen.'
  ],
  ['1 categorie vertaald', '1 category translated', '1 Kategorie übersetzt', '1 categoría traducida'],
  [
    'Categorieën konden niet worden vertaald',
    'Categories could not be translated',
    'Kategorien konnten nicht übersetzt werden',
    'No se pudieron traducir las categorías'
  ],
  // ---- Allergenen: uitleg en eigen lijst naar het keukenteam (2026-11-08) ----
  [
    'Hoe werkt de ingrediëntenlijst?',
    'How does the ingredient list work?',
    'Wie funktioniert die Zutatenliste?',
    '¿Cómo funciona la lista de ingredientes?'
  ],
  ['De Savour-lijst', 'The Savour list', 'Die Savour-Liste', 'La lista de Savour'],
  [
    'Savour kent duizenden ingrediënten met hun allergenen. Die tellen meteen mee in elk recept, ook voor nieuwe gebruikers. Je hoeft ze niet zelf in te voeren.',
    'Savour knows thousands of ingredients and their allergens. They count straight away in every recipe, for new users too. You do not have to enter them yourself.',
    'Savour kennt Tausende Zutaten mit ihren Allergenen. Sie zählen sofort in jedem Rezept, auch für neue Nutzer. Du musst sie nicht selbst eingeben.',
    'Savour conoce miles de ingredientes con sus alérgenos. Cuentan enseguida en cada receta, también para usuarios nuevos. No tienes que introducirlos tú.'
  ],
  ['Je eigen ingrediënten', 'Your own ingredients', 'Deine eigenen Zutaten', 'Tus propios ingredientes'],
  [
    'Is het bij jouw merk anders, of kent Savour een ingrediënt niet? Dan maak je een eigen versie. Die gaat altijd voor de Savour-lijst.',
    'Is your brand different, or does Savour not know an ingredient? Then make your own version. It always takes priority over the Savour list.',
    'Ist es bei deiner Marke anders, oder kennt Savour eine Zutat nicht? Dann legst du eine eigene Version an. Die geht der Savour-Liste immer vor.',
    '¿Tu marca es distinta o Savour no conoce un ingrediente? Entonces creas tu propia versión. Siempre va antes que la lista de Savour.'
  ],
  ['Het keukenteam', 'The kitchen team', 'Das Küchenteam', 'El equipo de cocina'],
  [
    'Een keukenteam heeft een eigen ingrediëntenlijst, los van je persoonlijke lijst. Als eigenaar neem je je eigen lijst in één keer mee naar het team.',
    'A kitchen team has its own ingredient list, separate from your personal list. As the owner you take your own list to the team in one go.',
    'Ein Küchenteam hat eine eigene Zutatenliste, getrennt von deiner persönlichen Liste. Als Eigentümer nimmst du deine eigene Liste in einem Schritt ins Team mit.',
    'Un equipo de cocina tiene su propia lista de ingredientes, aparte de tu lista personal. Como propietario llevas tu propia lista al equipo de una vez.'
  ],
  [
    'Wat Savour niet zeker weet, vraagt Savour één keer, onder Nakijken. Er verandert nooit iets in een recept zonder jouw ja.',
    'Whatever Savour is not sure about, it asks once, under To check. Nothing in a recipe changes without your yes.',
    'Was Savour nicht sicher weiß, fragt Savour einmal unter Prüfen. In einem Rezept ändert sich nie etwas ohne dein Ja.',
    'Lo que Savour no sabe con seguridad lo pregunta una vez, en Revisar. Nada cambia en una receta sin tu sí.'
  ],
  [
    'Je eigen ingrediëntenlijst meenemen',
    'Bring your own ingredient list',
    'Deine eigene Zutatenliste mitnehmen',
    'Llevar tu propia lista de ingredientes'
  ],
  [
    'Je eigen lijst heeft 1 ingrediënt dat dit keukenteam nog niet heeft.',
    'Your own list has 1 ingredient this kitchen team does not have yet.',
    'Deine eigene Liste hat 1 Zutat, die dieses Küchenteam noch nicht hat.',
    'Tu lista tiene 1 ingrediente que este equipo aún no tiene.'
  ],
  [
    'Neem ze mee, dan gelden jouw merken en allergenen ook in het team. Je eigen lijst blijft staan.',
    'Bring them along and your brands and allergens apply in the team too. Your own list stays as it is.',
    'Nimm sie mit, dann gelten deine Marken und Allergene auch im Team. Deine eigene Liste bleibt bestehen.',
    'Llévalos y tus marcas y alérgenos también valdrán en el equipo. Tu propia lista se mantiene.'
  ],
  ['Kopiëren naar het keukenteam', 'Copy to the kitchen team', 'Ins Küchenteam kopieren', 'Copiar al equipo de cocina'],
  [
    'Het team krijgt een eigen kopie. Wat je daarna in je eigen lijst verandert, verandert niet in het team.',
    'The team gets its own copy. What you change in your own list afterwards does not change in the team.',
    'Das Team bekommt eine eigene Kopie. Was du danach in deiner eigenen Liste änderst, ändert sich im Team nicht.',
    'El equipo recibe su propia copia. Lo que cambies después en tu lista no cambia en el equipo.'
  ],
  ['Kopiëren', 'Copy', 'Kopieren', 'Copiar'],
  [
    '1 ingrediënt naar het keukenteam kopiëren?',
    'Copy 1 ingredient to the kitchen team?',
    '1 Zutat ins Küchenteam kopieren?',
    '¿Copiar 1 ingrediente al equipo de cocina?'
  ],
  ['1 ingrediënt gekopieerd', '1 ingredient copied', '1 Zutat kopiert', '1 ingrediente copiado'],
  [
    'Kopiëren lukte niet; probeer het opnieuw',
    'Copying failed; please try again',
    'Kopieren hat nicht geklappt; versuch es noch einmal',
    'No se pudo copiar; inténtalo de nuevo'
  ],
  // ---- Help de Savour-lezer verbeteren (2026-11-10) ----
  [
    'Help de Savour-lezer verbeteren',
    'Help improve the Savour reader',
    'Hilf, den Savour-Leser zu verbessern',
    'Ayuda a mejorar el lector de Savour'
  ],
  [
    "Twijfelt de Savour-lezer, of verbeter jij een gelezen recept? Dan deelt Savour dat voorbeeld met het Savour-team: de tekst uit je bestand en het recept zoals jij het opsloeg. Daarmee wordt de lezer slimmer, zodat er minder AI nodig is. Alleen tekstbestanden, nooit foto's. Je voorbeelden worden met niemand anders gedeeld en niet gebruikt om AI te trainen.",
    'If the Savour reader is unsure, or you correct a recipe it read, Savour shares that example with the Savour team: the text from your file and the recipe as you saved it. This makes the reader smarter, so less AI is needed. Text files only, never photos. Your examples are not shared with anyone else and are not used to train AI.',
    'Ist sich der Savour-Leser unsicher oder verbesserst du ein gelesenes Rezept, teilt Savour dieses Beispiel mit dem Savour-Team: den Text aus deiner Datei und das Rezept, wie du es gespeichert hast. So wird der Leser klüger und es braucht weniger KI. Nur Textdateien, nie Fotos. Deine Beispiele werden mit niemandem sonst geteilt und nicht zum Trainieren von KI verwendet.',
    'Si el lector de Savour duda, o corriges una receta que ha leído, Savour comparte ese ejemplo con el equipo de Savour: el texto de tu archivo y la receta tal como la guardaste. Así el lector se vuelve más listo y hace falta menos IA. Solo archivos de texto, nunca fotos. Tus ejemplos no se comparten con nadie más ni se usan para entrenar IA.'
  ],
  [
    'Voorbeelden delen om de lezer te verbeteren',
    'Share examples to improve the reader',
    'Beispiele teilen, um den Leser zu verbessern',
    'Compartir ejemplos para mejorar el lector'
  ],
  [
    'Daarnaast telt Savour anoniem hoe vaak de lezer twijfelt en hoeveel regels er worden verbeterd, zonder receptinhoud.',
    'Savour also counts anonymously how often the reader is unsure and how many lines get corrected, without any recipe content.',
    'Außerdem zählt Savour anonym, wie oft der Leser unsicher ist und wie viele Zeilen verbessert werden, ohne Rezeptinhalt.',
    'Además, Savour cuenta de forma anónima cuántas veces duda el lector y cuántas líneas se corrigen, sin contenido de recetas.'
  ],
  [
    'Instelling kon niet worden bewaard',
    'Setting could not be saved',
    'Einstellung konnte nicht gespeichert werden',
    'No se pudo guardar el ajuste'
  ],
  [
    'Bedankt: je helpt de Savour-lezer verbeteren',
    'Thank you: you are helping improve the Savour reader',
    'Danke: Du hilfst, den Savour-Leser zu verbessern',
    'Gracias: ayudas a mejorar el lector de Savour'
  ],
  [
    'Je deelt geen voorbeelden meer',
    'You no longer share examples',
    'Du teilst keine Beispiele mehr',
    'Ya no compartes ejemplos'
  ],
  [
    'Eerder gedeelde voorbeelden ook weghalen?',
    'Also remove examples you shared earlier?',
    'Auch früher geteilte Beispiele entfernen?',
    '¿Quitar también los ejemplos que compartiste antes?'
  ],
  [
    'Savour haalt dan de recepten weg die je eerder hebt gedeeld om de lezer te verbeteren. Je eigen recepten blijven gewoon staan.',
    'Savour will then remove the recipes you shared earlier to improve the reader. Your own recipes stay as they are.',
    'Savour entfernt dann die Rezepte, die du früher geteilt hast, um den Leser zu verbessern. Deine eigenen Rezepte bleiben erhalten.',
    'Savour quitará entonces las recetas que compartiste antes para mejorar el lector. Tus propias recetas se quedan como están.'
  ],
  ['Weghalen lukte niet', 'Removing failed', 'Entfernen hat nicht geklappt', 'No se pudo quitar'],
  [
    'Gedeelde voorbeelden weggehaald',
    'Shared examples removed',
    'Geteilte Beispiele entfernt',
    'Ejemplos compartidos quitados'
  ],
  [
    'Om de Savour-lezer te verbeteren, telt Savour bij elke import anoniem hoe het lezen ging: de soort bron, of de lezer twijfelde, of de AI nodig was en hoeveel regels je daarna verbeterde. Daarbij bewaren we geen receptinhoud en geen gegevens van je account.',
    'To improve the Savour reader, Savour anonymously counts how each import went: the type of source, whether the reader was unsure, whether AI was needed and how many lines you corrected afterwards. We store no recipe content and no account details with this.',
    'Um den Savour-Leser zu verbessern, zählt Savour bei jedem Import anonym, wie das Lesen lief: die Art der Quelle, ob der Leser unsicher war, ob KI nötig war und wie viele Zeilen du danach verbessert hast. Dabei speichern wir keinen Rezeptinhalt und keine Kontodaten.',
    'Para mejorar el lector de Savour, Savour cuenta de forma anónima cómo fue cada importación: el tipo de fuente, si el lector dudó, si hizo falta la IA y cuántas líneas corregiste después. No guardamos contenido de recetas ni datos de tu cuenta.'
  ],
  [
    'Staat “Help de Savour-lezer verbeteren” aan (Mijn account → Account; standaard aan), dan deelt Savour bij twijfel of na een verbetering ook het voorbeeld zelf: de tekst uit je bestand, wat de lezer en de AI ervan maakten en het recept zoals je het opsloeg. Alleen tekstbestanden, nooit foto’s. Alleen het Savour-team ziet deze voorbeelden; ze worden met niemand anders gedeeld en niet gebruikt om AI te trainen. Zet je het uit, dan kun je je eerder gedeelde voorbeelden meteen laten weghalen. Verwijder je je account, dan gaan ze mee.',
    'If “Help improve the Savour reader” is on (My account → Account; on by default), Savour also shares the example itself when the reader is unsure or after you correct something: the text from your file, what the reader and the AI made of it and the recipe as you saved it. Text files only, never photos. Only the Savour team sees these examples; they are not shared with anyone else and are not used to train AI. If you turn it off, you can have your earlier examples removed straight away. If you delete your account, they are deleted too.',
    'Ist „Hilf, den Savour-Leser zu verbessern“ an (Mein Konto → Konto; standardmäßig an), teilt Savour bei Unsicherheit oder nach einer Verbesserung auch das Beispiel selbst: den Text aus deiner Datei, was Leser und KI daraus gemacht haben, und das Rezept, wie du es gespeichert hast. Nur Textdateien, nie Fotos. Nur das Savour-Team sieht diese Beispiele; sie werden mit niemandem sonst geteilt und nicht zum Trainieren von KI verwendet. Schaltest du es aus, kannst du früher geteilte Beispiele sofort entfernen lassen. Löschst du dein Konto, werden sie mitgelöscht.',
    'Si «Ayuda a mejorar el lector de Savour» está activado (Mi cuenta → Cuenta; activado por defecto), Savour también comparte el ejemplo cuando el lector duda o después de una corrección: el texto de tu archivo, lo que hicieron el lector y la IA, y la receta tal como la guardaste. Solo archivos de texto, nunca fotos. Solo el equipo de Savour ve estos ejemplos; no se comparten con nadie más ni se usan para entrenar IA. Si lo desactivas, puedes hacer que se quiten enseguida los ejemplos compartidos. Si eliminas tu cuenta, se eliminan también.'
  ],
  // ---- Nieuwe gebruiker: demo, aanmelden en recept toevoegen (2026-11-15) ----
  ['Gratis account maken', 'Create a free account', 'Kostenloses Konto erstellen', 'Crear una cuenta gratis'],
  [
    'Demo geladen · open een recept en probeer omrekenen of de kookmodus',
    'Demo loaded · open a recipe and try scaling or cooking mode',
    'Demo geladen · öffne ein Rezept und probiere Umrechnen oder den Kochmodus',
    'Demo cargada · abre una receta y prueba a escalar o el modo cocina'
  ],
  [
    'Veilig inloggen met je Savour-account.',
    'Log in securely with your Savour account.',
    'Sicher mit deinem Savour-Konto anmelden.',
    'Inicia sesión de forma segura con tu cuenta de Savour.'
  ],
  [
    'Gratis tot 100 recepten, en 7 dagen Savour Pro zonder betaalgegevens.',
    'Free up to 100 recipes, plus 7 days of Savour Pro without payment details.',
    'Kostenlos bis 100 Rezepte, dazu 7 Tage Savour Pro ohne Zahlungsdaten.',
    'Gratis hasta 100 recetas, y 7 días de Savour Pro sin datos de pago.'
  ],
  [
    'Kies hoe je een recept wilt toevoegen: importeren uit een bestand of foto, of zelf invoeren.',
    'Choose how to add a recipe: import it from a file or photo, or enter it yourself.',
    'Wähle, wie du ein Rezept hinzufügst: aus einer Datei oder einem Foto importieren oder selbst eingeben.',
    'Elige cómo añadir una receta: importarla de un archivo o una foto, o escribirla tú.'
  ],
  // ---- Prijzen: keukenteam en abonnement Savour Zakelijk, allergenen (2026-11-15) ----
  ['Savour Zakelijk', 'Savour Business', 'Savour Business', 'Savour Empresa'],
  [
    'Een gedeeld receptenboek voor je brigade. De eigenaar heeft Savour Pro. Leden kijken gratis mee, printen en rekenen om; wie recepten toevoegt of bewerkt, heeft zelf Pro nodig.',
    'A shared recipe book for your brigade. The owner has Savour Pro. Members view, print and scale for free; anyone who adds or edits recipes needs Pro themselves.',
    'Ein gemeinsames Rezeptbuch für deine Brigade. Der Inhaber hat Savour Pro. Mitglieder sehen kostenlos mit, drucken und rechnen um; wer Rezepte hinzufügt oder bearbeitet, braucht selbst Pro.',
    'Un recetario compartido para tu brigada. El propietario tiene Savour Pro. Los miembros consultan, imprimen y escalan gratis; quien añade o edita recetas necesita Pro.'
  ],
  [
    'Savour Pro voor iedereen in je keuken, zodat iedereen recepten kan toevoegen en bewerken. Voor 5, 10 of 25 personen.',
    'Savour Pro for everyone in your kitchen, so everyone can add and edit recipes. For 5, 10 or 25 people.',
    'Savour Pro für alle in deiner Küche, damit alle Rezepte hinzufügen und bearbeiten können. Für 5, 10 oder 25 Personen.',
    'Savour Pro para todos en tu cocina, para que todos puedan añadir y editar recetas. Para 5, 10 o 25 personas.'
  ],
  [
    'De 14 allergenen bij je eigen recepten',
    'The 14 allergens on your own recipes',
    'Die 14 Allergene bei deinen eigenen Rezepten',
    'Los 14 alérgenos en tus propias recetas'
  ],
  [
    'Allergenen zien in een keukenteam van een eigenaar met Pro',
    'See allergens in a kitchen team whose owner has Pro',
    'Allergene sehen in einem Küchenteam, dessen Inhaber Pro hat',
    'Ver alérgenos en un equipo cuyo propietario tiene Pro'
  ],
  [
    'Je recepten openen zonder internet',
    'Open your recipes without internet',
    'Rezepte ohne Internet öffnen',
    'Abrir tus recetas sin internet'
  ],
  [
    'Werkt Savour zonder internet?',
    'Does Savour work without internet?',
    'Funktioniert Savour ohne Internet?',
    '¿Funciona Savour sin internet?'
  ],
  [
    'Ja, en dat is gratis. Recepten die je eenmaal hebt geopend, lees je ook in de koelcel of op locatie. Zet Savour op je beginscherm, dan opent het als een app. Wat je zonder verbinding afvinkt op een mep-lijst, gaat mee zodra je weer online bent.',
    'Yes, and it is free. Recipes you have opened once can also be read in the cold room or on location. Add Savour to your home screen and it opens like an app. What you tick off on a prep list without a connection is sent as soon as you are back online.',
    'Ja, und das ist kostenlos. Rezepte, die du einmal geöffnet hast, liest du auch im Kühlraum oder vor Ort. Leg Savour auf deinen Startbildschirm, dann öffnet es sich wie eine App. Was du ohne Verbindung auf einer MEP-Liste abhakst, geht mit, sobald du wieder online bist.',
    'Sí, y es gratis. Las recetas que has abierto una vez se leen también en la cámara frigorífica o en un evento. Pon Savour en tu pantalla de inicio y se abre como una app. Lo que marcas sin conexión en una lista MEP se envía en cuanto vuelves a estar en línea.'
  ],
  ['Voor wie is Savour?', 'Who is Savour for?', 'Für wen ist Savour?', '¿Para quién es Savour?'],
  [
    'Voor de professionele keuken, met dezelfde prijzen voor iedereen:',
    'For the professional kitchen, with the same prices for everyone:',
    'Für die Profiküche, mit denselben Preisen für alle:',
    'Para la cocina profesional, con los mismos precios para todos:'
  ],
  ['Koks', 'Chefs', 'Köche', 'Cocineros'],
  ['Patissiers en banketbakkers', 'Pastry chefs and bakers', 'Patissiers und Konditoren', 'Pasteleros y reposteros'],
  ['Keukenbrigades', 'Kitchen brigades', 'Küchenbrigaden', 'Brigadas de cocina'],
  ['Cateraars en events', 'Caterers and events', 'Caterer und Events', 'Catering y eventos'],
  ['Bartenders en barista’s', 'Bartenders and baristas', 'Bartender und Baristas', 'Bartenders y baristas'],
  // ---- Voorwaarden en privacy: prijzen, transactiekosten, werkvloer en inlognaam (2026-12-05) ----
  [
    'De actuele prijzen staan op de pagina Savour Pro. Bij betaling per maand en per 3 maanden komt er per betaling €0,29 transactiekosten bij, als aparte regel op de factuur; bij betaling per jaar niet. Veranderen de prijzen, dan houdt een lopend abonnement zijn oude prijs.',
    'The current prices are on the Savour Pro page. Monthly and 3-monthly payments add a €0.29 transaction fee per payment, as a separate line on the invoice; yearly payments do not. If prices change, a running subscription keeps its old price.',
    'Die aktuellen Preise stehen auf der Seite Savour Pro. Bei monatlicher Zahlung und Zahlung alle 3 Monate kommen pro Zahlung 0,29 € Transaktionskosten hinzu, als eigene Zeile auf der Rechnung; bei jährlicher Zahlung nicht. Ändern sich die Preise, behält ein laufendes Abo seinen alten Preis.',
    'Los precios actuales están en la página Savour Pro. En los pagos mensuales y trimestrales se suman 0,29 € de gastos de transacción por pago, en una línea aparte de la factura; en el pago anual no. Si cambian los precios, una suscripción en curso mantiene su precio antiguo.'
  ],
  [
    'De eigenaar van een keukenteam bepaalt wie erin zit en wat elk lid mag: sous-chef, kok of werkvloer. Een lid op de werkvloer kan de recepten van het keukenteam bekijken, omrekenen, printen en binnen Savour delen, maar niet bewerken. De eigenaar kan voor een medewerker zelf een account aanmaken, ook met alleen een inlognaam en een wachtwoord dat hij kiest. Hij is er dan verantwoordelijk voor dat alleen die medewerker deze inlog gebruikt, en wijzigt of beëindigt de toegang als dat nodig is.',
    'The owner of a kitchen team decides who is in it and what each member may do: sous-chef, cook or shop floor. A shop-floor member can view, scale, print and share the kitchen team’s recipes within Savour, but cannot edit them. The owner can create an account for a staff member, also with just a login name and a password the owner chooses. The owner is then responsible for making sure only that staff member uses this login, and changes or ends the access when needed.',
    'Der Inhaber eines Küchenteams bestimmt, wer dazugehört und was jedes Mitglied darf: Sous-Chef, Koch oder Arbeitsplatz. Ein Mitglied mit der Rolle Arbeitsplatz kann die Rezepte des Küchenteams ansehen, umrechnen, drucken und innerhalb von Savour teilen, aber nicht bearbeiten. Der Inhaber kann für einen Mitarbeiter selbst ein Konto anlegen, auch nur mit einem Anmeldenamen und einem Passwort, das er wählt. Er ist dann dafür verantwortlich, dass nur dieser Mitarbeiter die Anmeldung nutzt, und ändert oder beendet den Zugang, wenn nötig.',
    'El propietario de un equipo de cocina decide quién forma parte y qué puede hacer cada miembro: segundo de cocina, cocinero o planta. Un miembro con el papel planta puede consultar, convertir, imprimir y compartir dentro de Savour las recetas del equipo, pero no editarlas. El propietario puede crear él mismo una cuenta para un empleado, también solo con un nombre de usuario y una contraseña que él elige. Entonces es responsable de que solo ese empleado use ese acceso, y lo cambia o lo cancela cuando haga falta.'
  ],
  [
    'Maakt de eigenaar van een keukenteam een account voor een medewerker met alleen een inlognaam, dan bewaren we die inlognaam, het wachtwoord (alleen versleuteld) en bij welk keukenteam het account hoort. Er hoort geen e-mailadres bij en we sturen zo’n account nooit mail. De eigenaar kan de inlognaam en het wachtwoord wijzigen, maar het wachtwoord nooit inzien.',
    'If the owner of a kitchen team creates an account for a staff member with just a login name, we keep that login name, the password (encrypted only) and which kitchen team the account belongs to. No email address belongs to it and we never send such an account any email. The owner can change the login name and password, but can never see the password.',
    'Legt der Inhaber eines Küchenteams für einen Mitarbeiter ein Konto nur mit einem Anmeldenamen an, speichern wir diesen Anmeldenamen, das Passwort (nur verschlüsselt) und zu welchem Küchenteam das Konto gehört. Es gehört keine E-Mail-Adresse dazu und wir schicken einem solchen Konto nie eine E-Mail. Der Inhaber kann Anmeldenamen und Passwort ändern, das Passwort aber nie einsehen.',
    'Si el propietario de un equipo de cocina crea una cuenta para un empleado solo con un nombre de usuario, guardamos ese nombre, la contraseña (solo cifrada) y a qué equipo pertenece la cuenta. No lleva correo electrónico y nunca enviamos correos a esa cuenta. El propietario puede cambiar el nombre de usuario y la contraseña, pero nunca ver la contraseña.'
  ],
  [
    'Laatst bijgewerkt: 5 december 2026.',
    'Last updated: 5 December 2026.',
    'Zuletzt aktualisiert: 5. Dezember 2026.',
    'Última actualización: 5 de diciembre de 2026.'
  ],
  [
    'Laatst bijgewerkt: 13 december 2026.',
    'Last updated: 13 December 2026.',
    'Zuletzt aktualisiert: 13. Dezember 2026.',
    'Última actualización: 13 de diciembre de 2026.'
  ],
  // Werkvloer-menu, gegevens van medewerkers en categorieën in een keukenteam (2026-12-06)
  ['Gegevens wijzigen', 'Change details', 'Daten ändern', 'Cambiar datos'],
  ['Gegevens bewaard', 'Details saved', 'Daten gespeichert', 'Datos guardados'],
  ['Geen categorie', 'No category', 'Keine Kategorie', 'Sin categoría'],
  // Een teamrecept in meer categorieën (2026-12-07)
  ['Ook in', 'Also in', 'Auch in', 'También en'],
  ['Recepten verwijderen', 'Delete recipes', 'Rezepte löschen', 'Eliminar recetas'],
  ['Categorieën aanpassen', 'Edit categories', 'Kategorien bearbeiten', 'Editar categorías'],
  ['Alle categorieën', 'All categories', 'Alle Kategorien', 'Todas las categorías'],
  ['Categorie toevoegen', 'Add category', 'Kategorie hinzufügen', 'Añadir categoría'],
  ['Categorie verwijderen?', 'Delete category?', 'Kategorie löschen?', '¿Eliminar categoría?'],
  [
    'De recepten blijven staan, alleen zonder categorie.',
    'The recipes stay, just without a category.',
    'Die Rezepte bleiben, nur ohne Kategorie.',
    'Las recetas se quedan, solo sin categoría.'
  ],
  [
    'Nog geen categorieën in dit keukenteam.',
    'No categories in this kitchen team yet.',
    'Noch keine Kategorien in diesem Küchenteam.',
    'Aún no hay categorías en este equipo de cocina.'
  ],
  ['Alle mappen', 'All folders', 'Alle Ordner', 'Todas las carpetas'],
  [
    'De categorieën van dit keukenteam. Wie recepten bewerkt, kiest er een in de editor; iedereen kan erop filteren.',
    'The categories of this kitchen team. Whoever edits recipes picks one in the editor; everyone can filter by them.',
    'Die Kategorien dieses Küchenteams. Wer Rezepte bearbeitet, wählt eine im Editor; alle können danach filtern.',
    'Las categorías de este equipo de cocina. Quien edita recetas elige una en el editor; todos pueden filtrar por ellas.'
  ],
  ['Nu beginnen', 'Start now', 'Jetzt starten', 'Empieza ahora'],
  // ---- Werkvloer en Savour Zakelijk (2026-12-08) ----
  ['Bekijk als medewerker', 'View as staff member', 'Als Mitarbeiter ansehen', 'Ver como empleado'],
  ['Als medewerker', 'As staff', 'Als Mitarbeiter', 'Como empleado'],
  [
    'Zo ziet een werkvloer-account Savour: alleen bekijken, omrekenen en printen.',
    'This is how a shop floor account sees Savour: view, scale and print only.',
    'So sieht ein Mitarbeiterkonto Savour: nur ansehen, umrechnen und drucken.',
    'Así ve Savour una cuenta de personal: solo ver, escalar e imprimir.'
  ],
  ['Terug naar mijn Savour', 'Back to my Savour', 'Zurück zu meinem Savour', 'Volver a mi Savour'],
  [
    'Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25.',
    'Shop floor accounts come with a yearly Savour Business 5, 10 or 25 plan.',
    'Mitarbeiterkonten gehören zu einem Jahres-Abo Savour Business 5, 10 oder 25.',
    'Las cuentas de personal van con un plan anual Savour Empresa 5, 10 o 25.'
  ],
  ['Bekijk Savour Zakelijk', 'See Savour Business', 'Savour Business ansehen', 'Ver Savour Empresa'],
  [
    'Klik op Doorgaan om in te loggen met deze eenmalige link.',
    'Click Continue to log in with this one-time link.',
    'Klicke auf Weiter, um dich mit diesem einmaligen Link anzumelden.',
    'Haz clic en Continuar para entrar con este enlace de un solo uso.'
  ],
  [
    'Werkvloer-accounts voor je medewerkers (bij een jaarabonnement)',
    'Shop floor accounts for your staff (with a yearly plan)',
    'Mitarbeiterkonten für dein Personal (mit Jahres-Abo)',
    'Cuentas de personal para tu equipo (con plan anual)'
  ],
  ['Werkvloer-accounts', 'Shop floor accounts', 'Mitarbeiterkonten', 'Cuentas de personal'],
  [
    'Bij een jaarabonnement Savour Zakelijk maak je zelf accounts voor je medewerkers, ook zonder e-mailadres. Ze zien alleen de recepten die jij in het keukenteam zet en kunnen omrekenen en printen, maar niets veranderen. De omrekenknoppen stel je in op de maten van je zaak.',
    'With a yearly Savour Business plan you create accounts for your staff yourself, even without an email address. They only see the recipes you put in the kitchen team and can scale and print, but not change anything. You set the scaling buttons to the sizes of your business.',
    'Mit einem Jahres-Abo Savour Business legst du selbst Konten für dein Personal an, auch ohne E-Mail-Adresse. Sie sehen nur die Rezepte, die du ins Küchenteam legst, und können umrechnen und drucken, aber nichts ändern. Die Umrechnungstasten stellst du auf die Größen deines Betriebs ein.',
    'Con un plan anual Savour Empresa creas tú mismo cuentas para tu personal, también sin correo. Solo ven las recetas que pones en el equipo de cocina y pueden escalar e imprimir, pero no cambiar nada. Los botones de escalado los ajustas a los tamaños de tu negocio.'
  ],
  [
    'Meer over werkvloer-accounts',
    'More about shop floor accounts',
    'Mehr über Mitarbeiterkonten',
    'Más sobre las cuentas de personal'
  ],
  [
    'Wat zijn werkvloer-accounts?',
    'What are shop floor accounts?',
    'Was sind Mitarbeiterkonten?',
    '¿Qué son las cuentas de personal?'
  ],
  [
    'Accounts die je als eigenaar zelf aanmaakt voor je medewerkers, met een inlognaam of een e-mailadres. Een medewerker ziet alleen de recepten van je keukenteam en kan ze omrekenen, printen en in de kookmodus lezen, maar niets veranderen. Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25.',
    'Accounts you create yourself as the owner for your staff, with a username or an email address. A staff member only sees your kitchen team’s recipes and can scale, print and read them in cook mode, but not change anything. Shop floor accounts come with a yearly Savour Business 5, 10 or 25 plan.',
    'Konten, die du als Inhaber selbst für dein Personal anlegst, mit Benutzername oder E-Mail-Adresse. Ein Mitarbeiter sieht nur die Rezepte deines Küchenteams und kann sie umrechnen, drucken und im Kochmodus lesen, aber nichts ändern. Mitarbeiterkonten gehören zu einem Jahres-Abo Savour Business 5, 10 oder 25.',
    'Cuentas que creas tú mismo como propietario para tu personal, con nombre de usuario o correo. Un empleado solo ve las recetas de tu equipo de cocina y puede escalarlas, imprimirlas y leerlas en modo cocina, pero no cambiar nada. Las cuentas de personal van con un plan anual Savour Empresa 5, 10 o 25.'
  ],
  [
    'Wil je dat wij alles voor je inrichten? Dat hoort bij de import service.',
    'Want us to set everything up for you? That is part of the import service.',
    'Sollen wir alles für dich einrichten? Das gehört zum Import-Service.',
    '¿Quieres que lo configuremos todo por ti? Forma parte del servicio de importación.'
  ],
  // ---- Kijk in je e-mail: blijvend scherm na aanmelden en wachtwoord vergeten (2026-12-14) ----
  ['Kijk in je e-mail', 'Check your email', 'Schau in deine E-Mails', 'Mira tu correo'],
  [
    'Bijna klaar: open je mail',
    'Almost done: open your email',
    'Fast fertig: Öffne deine E-Mail',
    'Casi listo: abre tu correo'
  ],
  [
    'Heb je een account met dit adres, dan krijg je een mail op:',
    'If you have an account with this address, you will get an email at:',
    'Wenn du ein Konto mit dieser Adresse hast, bekommst du eine E-Mail an:',
    'Si tienes una cuenta con esta dirección, recibirás un correo en:'
  ],
  [
    'We hebben een mail gestuurd naar:',
    'We sent an email to:',
    'Wir haben eine E-Mail geschickt an:',
    'Hemos enviado un correo a:'
  ],
  [
    'Klik in die mail op de link en kies een nieuw wachtwoord. De link werkt één keer en maar een uur.',
    'Click the link in that email and choose a new password. The link works once and only for an hour.',
    'Klicke in dieser E-Mail auf den Link und wähle ein neues Passwort. Der Link funktioniert einmal und nur eine Stunde lang.',
    'Haz clic en el enlace de ese correo y elige una nueva contraseña. El enlace funciona una sola vez y solo durante una hora.'
  ],
  [
    'Klik in die mail op de link. Daarna kun je meteen beginnen; tot die tijd kun je nog niet inloggen.',
    'Click the link in that email. Then you can start right away; until then you cannot log in yet.',
    'Klicke in dieser E-Mail auf den Link. Danach kannst du sofort loslegen; bis dahin kannst du dich noch nicht anmelden.',
    'Haz clic en el enlace de ese correo. Después puedes empezar enseguida; hasta entonces no podrás iniciar sesión.'
  ],
  [
    'Geen mail gezien? Kijk ook in je spam of ongewenste mail. Kreeg je er meer dan één, gebruik dan de nieuwste.',
    'No email? Check your spam or junk folder too. If you got more than one, use the newest.',
    'Keine E-Mail gesehen? Schau auch im Spam-Ordner nach. Hast du mehrere bekommen, nimm die neueste.',
    '¿No ves el correo? Mira también en spam o correo no deseado. Si has recibido varios, usa el más reciente.'
  ],
  ['Mail opnieuw sturen', 'Send email again', 'E-Mail erneut senden', 'Volver a enviar el correo'],
  ['Adres aanpassen', 'Change address', 'Adresse ändern', 'Cambiar la dirección'],
  [
    'Al geklikt op de link?',
    'Already clicked the link?',
    'Schon auf den Link geklickt?',
    '¿Ya has hecho clic en el enlace?'
  ],
  [
    'Nieuwe mail verstuurd. Gebruik de nieuwste; oudere links werken niet meer.',
    'New email sent. Use the newest one; older links no longer work.',
    'Neue E-Mail gesendet. Nimm die neueste; ältere Links funktionieren nicht mehr.',
    'Nuevo correo enviado. Usa el más reciente; los enlaces anteriores ya no funcionan.'
  ],
  [
    'De mail kon niet worden verstuurd. Probeer het later opnieuw.',
    'The email could not be sent. Please try again later.',
    'Die E-Mail konnte nicht gesendet werden. Versuche es später erneut.',
    'No se ha podido enviar el correo. Inténtalo de nuevo más tarde.'
  ]
];

// Teksten met een variabel deel. [regex (Nederlands), Engels, Duits, Spaans]; $1, $2 = het variabele deel.
export const patterns = [
  // ---- Nederlands dat bleef staan in de andere talen (meldingen van de server, 2026-12-28) ----
  // ---- Nederlands dat bleef staan in de andere talen (meldingen van de server, 2026-12-28) ----
  ["^Een Savour-gebruiker wil “je recept” graag overnemen\\.$", "A Savour user would like to copy your recipe.", "Jemand bei Savour möchte dein Rezept übernehmen.", "Una persona de Savour quiere copiar tu receta."],
  ["^… en nog (\\d+)$", "… and $1 more", "… und $1 weitere", "… y $1 más"],
  // ---- Nederlands dat bleef staan in de andere talen (meldingen van de server, 2026-12-28) ----
  ["^Inlognaam: (\\S+)$", "Username: $1", "Benutzername: $1", "Nombre de usuario: $1"],
  ["^(.+) wil “je recept” graag overnemen\\.$", "$1 would like to copy your recipe.", "$1 möchte dein Rezept übernehmen.", "$1 quiere copiar tu receta."],
  ["^(.+) zit nu in het team als sous-chef, met Pro$", "$1 is now in the team as sous-chef, with Pro", "$1 ist jetzt als Sous-Chef im Team, mit Pro", "$1 está ahora en el equipo como segundo de cocina, con Pro"],
  ["^(.+) zit nu in het team als kok, met Pro$", "$1 is now in the team as cook, with Pro", "$1 ist jetzt als Koch im Team, mit Pro", "$1 está ahora en el equipo como cocinero, con Pro"],
  ["^Afrekenen kon niet worden gestart \\((.+)\\)\\.$", "Checkout could not be started ($1).", "Die Zahlung konnte nicht gestartet werden ($1).", "No se pudo iniciar el pago ($1)."],
  ["^Abonnement beheren kon niet worden geopend \\((.+)\\)\\.$", "Subscription management could not be opened ($1).", "Die Abo-Verwaltung konnte nicht geöffnet werden ($1).", "No se pudo abrir la gestión de la suscripción ($1)."],
  // ---- Nederlands dat bleef staan in de andere talen (melding van een gebruiker, 2026-12-28) ----
  ["^(\\d+) dubbele recepten verwijderd, (\\d+) niet gelukt\\. Probeer het opnieuw\\.$", "$1 duplicate recipes deleted, $2 failed. Please try again.", "$1 doppelte Rezepte gelöscht, $2 fehlgeschlagen. Versuche es noch einmal.", "$1 recetas duplicadas eliminadas, $2 no se pudieron eliminar. Inténtalo de nuevo."],
  ["^(\\d+) recepten uit Savour$", "$1 recipes from Savour", "$1 Rezepte aus Savour", "$1 recetas de Savour"],
  ["^gewicht per (.+)\\?$", "weight per $1?", "Gewicht pro $1?", "¿peso por $1?"],
  ["^1 ingrediënt gekoppeld$", "1 ingredient linked", "1 Zutat verknüpft", "1 ingrediente vinculado"],
  ["^(\\d+) ingrediënten gekoppeld$", "$1 ingredients linked", "$1 Zutaten verknüpft", "$1 ingredientes vinculados"],
  ["^met (.+) btw \\(Savour haalt die eraf\\)$", "with $1 VAT (Savour takes it off)", "mit $1 MwSt. (Savour zieht sie ab)", "con $1 de IVA (Savour lo descuenta)"],
  ["^1 prijs opgeslagen$", "1 price saved", "1 Preis gespeichert", "1 precio guardado"],
  ["^(\\d+) prijzen opgeslagen$", "$1 prices saved", "$1 Preise gespeichert", "$1 precios guardados"],
  ["^1 gerecht duurder$", "1 dish more expensive", "1 Gericht teurer", "1 plato más caro"],
  ["^(\\d+) gerechten duurder$", "$1 dishes more expensive", "$1 Gerichte teurer", "$1 platos más caros"],
  ["^(\\d+) boven doel$", "$1 above target", "$1 über dem Ziel", "$1 por encima del objetivo"],
  ["^1 bestand overgeslagen: hoort niet bij \"(.+)\"\\. Kies \"Bestanden kiezen\" om alles mee te nemen\\.$", "1 file skipped: it does not belong to \"$1\". Choose \"Choose files\" to include everything.", "1 Datei übersprungen: gehört nicht zu \"$1\". Wähle \"Dateien wählen\", um alles mitzunehmen.", "1 archivo omitido: no corresponde a \"$1\". Elige \"Elegir archivos\" para incluirlo todo."],
  ["^(\\d+) bestanden overgeslagen: hoort niet bij \"(.+)\"\\. Kies \"Bestanden kiezen\" om alles mee te nemen\\.$", "$1 files skipped: they do not belong to \"$2\". Choose \"Choose files\" to include everything.", "$1 Dateien übersprungen: gehören nicht zu \"$2\". Wähle \"Dateien wählen\", um alles mitzunehmen.", "$1 archivos omitidos: no corresponden a \"$2\". Elige \"Elegir archivos\" para incluirlo todo."],
  ["^1 bestand klaar om te verwerken\\.$", "1 file ready to process.", "1 Datei bereit zum Verarbeiten.", "1 archivo listo para procesar."],
  ["^(\\d+) bestanden klaar om te verwerken\\.$", "$1 files ready to process.", "$1 Dateien bereit zum Verarbeiten.", "$1 archivos listos para procesar."],
  ["^(\\d+) recepten die de AI al voor je heeft gelezen, zijn nog niet opgeslagen( \\(.+\\))?\\. Ze tellen al als AI-import: je hoeft ze niet opnieuw te laten lezen\\.$", "Recipes the AI has already read for you but that are not saved yet: $1$2. They already count as AI imports: you do not need to have them read again.", "Rezepte, die die KI schon für dich gelesen hat, die aber noch nicht gespeichert sind: $1$2. Sie zählen bereits als KI-Import: Du musst sie nicht noch einmal lesen lassen.", "Recetas que la IA ya ha leído para ti y que aún no están guardadas: $1$2. Ya cuentan como importación con IA: no hace falta volver a leerlas."],
  ["^1 bestand overgeslagen: type wordt niet ondersteund\\.$", "1 file skipped: this type is not supported.", "1 Datei übersprungen: Dieser Typ wird nicht unterstützt.", "1 archivo omitido: este tipo no es compatible."],
  ["^(\\d+) bestanden overgeslagen: type wordt niet ondersteund\\.$", "$1 files skipped: this type is not supported.", "$1 Dateien übersprungen: Dieser Typ wird nicht unterstützt.", "$1 archivos omitidos: este tipo no es compatible."],
  ["^1 recept overgeslagen: stond er al$", "1 recipe skipped: it was already there", "1 Rezept übersprungen: war schon vorhanden", "1 receta omitida: ya estaba"],
  ["^(\\d+) recepten overgeslagen: stonden er al$", "$1 recipes skipped: they were already there", "$1 Rezepte übersprungen: waren schon vorhanden", "$1 recetas omitidas: ya estaban"],
  ["^(\\d+) recepten opgeschoond$", "$1 recipes tidied up", "$1 Rezepte aufgeräumt", "$1 recetas ordenadas"],
  ["^(\\d+) niet gelukt$", "$1 failed", "$1 fehlgeschlagen", "$1 fallidas"],
  ["^Verwijderen… (\\d+) / (\\d+)$", "Deleting… $1 / $2", "Löschen… $1 / $2", "Eliminando… $1 / $2"],
  ["^(\\d+) niet; probeer het opnieuw$", "$1 not; please try again", "$1 nicht; versuche es noch einmal", "$1 no; inténtalo de nuevo"],
  ["^Mep-lijsten klaar: (.+)\\. 1 onderdeel toegevoegd; wat er al stond, bleef staan\\.$", "Prep lists ready: $1. 1 item added; everything that was already there stayed.", "MEP-Listen fertig: $1. 1 Punkt hinzugefügt; was schon da war, blieb stehen.", "Listas MEP terminadas: $1. 1 elemento añadido; lo que ya estaba se ha conservado."],
  ["^Mep-lijsten klaar: (.+)\\. (\\d+) onderdelen toegevoegd; wat er al stond, bleef staan\\.$", "Prep lists ready: $1. $2 items added; everything that was already there stayed.", "MEP-Listen fertig: $1. $2 Punkte hinzugefügt; was schon da war, blieb stehen.", "Listas MEP terminadas: $1. $2 elementos añadidos; lo que ya estaba se ha conservado."],
  ["^Openen: (.+)$", "Open: $1", "Öffnen: $1", "Abrir: $1"],
  ["^Mep-lijst opgeslagen: (\\d+) onderdelen$", "Prep list saved: $1 items", "MEP-Liste gespeichert: $1 Punkte", "Lista MEP guardada: $1 elementos"],
  ["^Een Savour-gebruiker wil “(.+)” graag overnemen\\.$", "A Savour user would like to copy “$1”.", "Jemand bei Savour möchte „$1“ übernehmen.", "Una persona de Savour quiere copiar «$1»."],
  ["^Betaal binnen (\\d+) dagen, anders gaat Savour Pro op pauze tot de betaling rond is\\.$", "Pay within $1 days, otherwise Savour Pro will be paused until the payment has gone through.", "Bezahle innerhalb von $1 Tagen, sonst wird Savour Pro pausiert, bis die Zahlung eingegangen ist.", "Paga en un plazo de $1 días; si no, Savour Pro quedará en pausa hasta que se complete el pago."],
  ["^“(.+)” staat in je recepten\\.$", "“$1” is in your recipes.", "„$1“ steht in deinen Rezepten.", "«$1» está en tus recetas."],
  ["^(.+): (\\d+) recepten\\. De recepten blijven staan, alleen zonder categorie\\.$", "$1: $2 recipes. The recipes stay, just without a category.", "$1: $2 Rezepte. Die Rezepte bleiben erhalten, nur ohne Kategorie.", "$1: $2 recetas. Las recetas se conservan, solo que sin categoría."],
  ["^(\\d+) van (\\d+) plekken met Pro \\(jij en de werkvloer tellen mee\\)$", "$1 of $2 seats with Pro (you and the shop floor count too)", "$1 von $2 Plätzen mit Pro (du und die Küchenkonten zählen mit)", "$1 de $2 plazas con Pro (tú y las cuentas de cocina también cuentan)"],
  ["^Pro-plek van (.+) vrijgeven\\?$", "Free up the Pro seat of $1?", "Pro-Platz von $1 freigeben?", "¿Liberar la plaza Pro de $1?"],
  ["^“(.+)” verwijderen uit (.+)\\?$", "Delete “$1” from $2?", "„$1“ aus $2 löschen?", "¿Eliminar «$1» de $2?"],
  ["^Dit lid verwijderen uit het team van “(.+)”\\?$", "Remove this member from the team of “$1”?", "Dieses Mitglied aus dem Team von „$1“ entfernen?", "¿Quitar a esta persona del equipo de «$1»?"],
  ["^(.+) verwijderen uit het team van “(.+)”\\?$", "Remove $1 from the team of “$2”?", "$1 aus dem Team von „$2“ entfernen?", "¿Quitar a $1 del equipo de «$2»?"],
  ["^Je bent uitgenodigd voor het keukenteam (.+) in Savour\\.$", "You have been invited to the kitchen team $1 in Savour.", "Du wurdest in das Küchenteam $1 in Savour eingeladen.", "Te han invitado al equipo de cocina $1 en Savour."],
  ["^Wachtwoord: (\\S+)$", "Password: $1", "Passwort: $1", "Contraseña: $1"],
  ["^Deel (\\d+)$", "Part $1", "Teil $1", "Parte $1"],
  ["^Uitnodiging voor (.+) in Savour$", "Invitation to $1 in Savour", "Einladung zu $1 in Savour", "Invitación a $1 en Savour"],
  ["^Via je team: (.+)\\. De eigenaar van het team beheert de plekken; je hoeft niets te betalen\\.$", "Through your team: $1. The organisation owner manages the seats; you do not have to pay anything.", "Über dein Team: $1. Der Inhaber dem Team verwaltet die Plätze; du musst nichts bezahlen.", "A través de tu equipo: $1. El propietario de el equipo gestiona las plazas; no tienes que pagar nada."],
  ["^Welkom bij het team van (.+)$", "Welcome to the team $1", "Willkommen in der Team $1", "Te damos la bienvenida a el equipo $1"],
  ["^Tot (.+), met maximaal (\\d+) recepten\\. Daarna ga je vanzelf terug naar gratis; je betaalt niets zonder dat je zelf kiest\\.$", "Until $1, with up to $2 recipes. After that you automatically go back to free; you never pay unless you choose to.", "Bis $1, mit höchstens $2 Rezepten. Danach wechselst du automatisch zurück zu kostenlos; du zahlst nichts, ohne es selbst zu wählen.", "Hasta el $1, con un máximo de $2 recetas. Después vuelves automáticamente al plan gratuito; nunca pagas sin elegirlo tú."],
  ["^Tot (.+)\\. (\\d+) van (\\d+) recepten; onbeperkt bewaren kan met Savour Pro\\. Daarna ga je vanzelf terug naar gratis, tenzij je zelf Pro kiest\\.$", "Until $1. $2 of $3 recipes; unlimited storage comes with Savour Pro. After that you automatically go back to free, unless you choose Pro.", "Bis $1. $2 von $3 Rezepten; unbegrenzt speichern geht mit Savour Pro. Danach wechselst du automatisch zurück zu kostenlos, außer du wählst Pro.", "Hasta el $1. $2 de $3 recetas; guardar sin límite es con Savour Pro. Después vuelves automáticamente al plan gratuito, salvo que elijas Pro."],
  // ---- Concept-recepten en meldingen (2026-11-30) ----
  [
    '^(\\d+) recepten uit een eerdere import staan nu bij je concepten$',
    '$1 recipes from an earlier import are now in your drafts',
    '$1 Rezepte aus einem früheren Import stehen jetzt bei deinen Entwürfen',
    '$1 recetas de una importación anterior están ahora en tus borradores'
  ],
  ['^Je (\\d+) recepten staan klaar$', 'Your $1 recipes are ready', 'Deine $1 Rezepte sind bereit', 'Tus $1 recetas están listas'],
  [
    '^(\\d+) recepten in concept: nog nakijken en goedkeuren\\.$',
    '$1 draft recipes: still to check and approve.',
    '$1 Rezepte als Entwurf: noch prüfen und freigeben.',
    '$1 recetas en borrador: falta revisarlas y aprobarlas.'
  ],
  ['^(\\d+) recepten goedkeuren\\?$', 'Approve $1 recipes?', '$1 Rezepte freigeben?', '¿Aprobar $1 recetas?'],
  ['^(\\d+) recepten goedgekeurd$', '$1 recipes approved', '$1 Rezepte freigegeben', '$1 recetas aprobadas'],
  [
    '^(\\d+) recepten in concept niet meegeprint: keur ze eerst goed\\.$',
    '$1 draft recipes not printed: approve them first.',
    '$1 Rezepte als Entwurf nicht gedruckt: gib sie zuerst frei.',
    '$1 recetas en borrador no impresas: apruébalas primero.'
  ],
  [
    '^(\\d+) recepten in concept niet meegenomen: keur ze eerst goed\\.$',
    '$1 draft recipes not included: approve them first.',
    '$1 Rezepte als Entwurf nicht mitgenommen: gib sie zuerst frei.',
    '$1 recetas en borrador no incluidas: apruébalas primero.'
  ],
  [
    '^Nog (\\d+) recepten in concept\\. Bekijk en keur goed\\.$',
    '$1 draft recipes left. View and approve.',
    'Noch $1 Rezepte als Entwurf. Ansehen und freigeben.',
    'Quedan $1 recetas en borrador. Revísalas y apruébalas.'
  ],
  [
    '^(\\d+) recepten van een AI-import wachten nog op je\\.$',
    '$1 recipes from an AI import are still waiting for you.',
    '$1 Rezepte aus einem KI-Import warten noch auf dich.',
    '$1 recetas de una importación con IA todavía te esperan.'
  ],
  [
    '^Je bent toegevoegd aan keukenteam (.+)\\.$',
    'You have been added to kitchen team $1.',
    'Du wurdest zum Küchenteam $1 hinzugefügt.',
    'Te han añadido al equipo de cocina $1.'
  ],
  [
    '^Je proefperiode Pro loopt over (\\d+) dagen af\\.$',
    'Your Pro trial ends in $1 days.',
    'Deine Pro-Testphase endet in $1 Tagen.',
    'Tu prueba de Pro termina en $1 días.'
  ],
  ['^Meldingen \\((\\d+)\\)$', 'Notifications ($1)', 'Benachrichtigungen ($1)', 'Avisos ($1)'],
  // ---- Fase 3 (2026-11-19) ----
  [
    '^In de proefperiode bewaar je tot (\\d+) recepten \\(nog (\\d+)\\)\\.$',
    'During the trial you can keep up to $1 recipes ($2 left).',
    'In der Testphase speicherst du bis zu $1 Rezepte (noch $2).',
    'Durante la prueba guardas hasta $1 recetas (quedan $2).'
  ],
  // ---- Fase 1 (2026-11-18) ----
  [
    '^(\\d+) recepten staan al in je receptenboek$',
    '$1 recipes are already in your recipe book',
    '$1 Rezepte sind schon in deinem Rezeptbuch',
    '$1 recetas ya están en tu recetario'
  ],
  [
    '^(\\d+) recepten opgeslagen · (\\d+) overgeslagen \\(stond(?:en)? er al\\)$',
    '$1 recipes saved · $2 skipped (already there)',
    '$1 Rezepte gespeichert · $2 übersprungen (schon vorhanden)',
    '$1 recetas guardadas · $2 omitidas (ya estaban)'
  ],
  [
    '^Savour kent (\\d+) ingrediënten nog niet\\.$',
    "Savour doesn't know $1 ingredients yet.",
    'Savour kennt $1 Zutaten noch nicht.',
    'Savour aún no conoce $1 ingredientes.'
  ],
  [
    '^(\\d+) ingrediënten hebben een naam in een andere taal$',
    '$1 ingredients have a name in another language',
    '$1 Zutaten haben einen Namen in einer anderen Sprache',
    '$1 ingredientes tienen un nombre en otro idioma'
  ],
  ['^(\\d+) namen omgezet$', '$1 names converted', '$1 Namen umgewandelt', '$1 nombres convertidos'],
  [
    "^(\\d+) bestand(?:en)? overgeslagen: dit soort bestand( \\(.+\\))? kan Savour niet lezen\\. Recepten lezen gaat uit PDF, Word, tekst, foto's, webpagina's en exports van recepten-apps\\.$",
    "$1 file(s) skipped: Savour can't read this kind of file$2. Recipes can be read from PDF, Word, text, photos, web pages and exports from recipe apps.",
    '$1 Datei(en) übersprungen: Diese Art Datei$2 kann Savour nicht lesen. Rezepte liest Savour aus PDF, Word, Text, Fotos, Webseiten und Exporten von Rezept-Apps.',
    '$1 archivo(s) omitido(s): Savour no puede leer este tipo de archivo$2. Las recetas se leen desde PDF, Word, texto, fotos, páginas web y exportaciones de apps de recetas.'
  ],
  // ---- mep-lijsten (2026-11-17) ----
  ['^Opgeslagen (\\d{1,2}:\\d{2})$', 'Saved $1', 'Gespeichert $1', 'Guardado $1'],
  ['^(\\d+) kaarten · (\\d+) onderdelen$', '$1 menus · $2 items', '$1 Karten · $2 Posten', '$1 cartas · $2 elementos'],
  ['^1 kaart · (\\d+) onderdelen$', '1 menu · $1 items', '1 Karte · $1 Posten', '1 carta · $1 elementos'],
  ['^(\\d+) kaarten · 1 onderdeel$', '$1 menus · 1 item', '$1 Karten · 1 Posten', '$1 cartas · 1 elemento'],
  ['^1 kaart · 1 onderdeel$', '1 menu · 1 item', '1 Karte · 1 Posten', '1 carta · 1 elemento'],
  ['^Gearchiveerd \\((\\d+)\\)$', 'Archived ($1)', 'Archiviert ($1)', 'Archivado ($1)'],
  [
    '^Welk recept hoort bij (.+)\\?$',
    'Which recipe goes with $1?',
    'Welches Rezept gehört zu $1?',
    '¿Qué receta va con $1?'
  ],
  [
    '^Geen recept gevonden dat lijkt op (.+)\\.$',
    'No recipe found that looks like $1.',
    'Kein Rezept gefunden, das $1 ähnelt.',
    'No se encontró ninguna receta parecida a $1.'
  ],
  [
    '^Geen recept gevonden met “(.+)”\\.$',
    'No recipe found with “$1”.',
    'Kein Rezept gefunden mit „$1“.',
    'No se encontró ninguna receta con «$1».'
  ],
  ['^(\\d+) couverts$', '$1 covers', '$1 Gedecke', '$1 cubiertos'],
  [
    '^Met couverts en hoeveelheden: (.+)$',
    'With covers and quantities: $1',
    'Mit Gedecken und Mengen: $1',
    'Con cubiertos y cantidades: $1'
  ],
  ['^(\\d+) van (\\d+) klaar · vandaag$', '$1 of $2 done · today', '$1 von $2 fertig · heute', '$1 de $2 listos · hoy'],
  ['^(\\d+) van (\\d+) klaar$', '$1 of $2 done', '$1 von $2 fertig', '$1 de $2 listos'],
  ['^(\\d+) op voorraad$', '$1 in stock', '$1 auf Vorrat', '$1 en stock'],
  ['^(\\d+) bezig$', '$1 in progress', '$1 in Arbeit', '$1 en curso'],
  ['^(\\d+) nog te doen$', '$1 still to do', '$1 noch zu tun', '$1 por hacer'],
  ['^Voorraad overnemen van (.+)$', 'Take over stock from $1', 'Vorrat übernehmen von $1', 'Pasar el stock de $1'],
  ['^Wat staat er nog van (.+)\\?$', 'What is left from $1?', 'Was ist von $1 noch übrig?', '¿Qué queda de $1?'],
  [
    '^Wat op voorraad stond \\((\\d+)\\)$',
    'What was in stock ($1)',
    'Was auf Vorrat war ($1)',
    'Lo que estaba en stock ($1)'
  ],
  [
    '^Ook wat klaar was \\((\\d+)\\)$',
    'Also what was done ($1)',
    'Auch was fertig war ($1)',
    'También lo que estaba listo ($1)'
  ],
  [
    '^(\\d+) onderdelen op voorraad gezet$',
    '$1 items put in stock',
    '$1 Posten auf Vorrat gesetzt',
    '$1 elementos puestos en stock'
  ],
  ['^([\\d.,]+(?: \\S+)?) p\\.p\\.$', '$1 per cover', '$1 p. P.', '$1 p. p.'],
  [
    '^(\\d+) regels zijn nog niet nagekeken$',
    '$1 lines have not been checked yet',
    '$1 Zeilen sind noch nicht geprüft',
    '$1 líneas aún no se han revisado'
  ],
  [
    '^mep-lijst opgeslagen: (\\d+) onderdelen$',
    'Prep list saved: $1 items',
    'MEP-Liste gespeichert: $1 Posten',
    'Lista MEP guardada: $1 elementos'
  ],
  // ---- mep-lijsten (2026-11-17) ----
  ['^(\\d+) kaarten$', '$1 menus', '$1 Karten', '$1 cartas'],
  ['^(\\d+) kopjes$', '$1 headings', '$1 Überschriften', '$1 títulos'],
  ['^(\\d+) onderdelen$', '$1 items', '$1 Posten', '$1 elementos'],
  [
    '^Hele Savour-lijst \\((\\d+)\\)$',
    'Full Savour list ($1)',
    'Ganze Savour-Liste ($1)',
    'Lista completa de Savour ($1)'
  ],
  [
    '^(\\d+) van (\\d+) ingrediënten\\. Zoek om de rest te vinden\\.$',
    '$1 of $2 ingredients. Search to find the rest.',
    '$1 von $2 Zutaten. Suche, um den Rest zu finden.',
    '$1 de $2 ingredientes. Busca para encontrar el resto.'
  ],
  [
    '^(\\d+)% goedkoper dan maandelijks: je bespaart (€[\\d,]+) per jaar\\.$',
    '$1% cheaper than monthly: you save $2 a year.',
    '$1 % günstiger als monatlich: Du sparst $2 pro Jahr.',
    'Un $1 % más barato que mensual: ahorras $2 al año.'
  ],
  ['^(\\d+)% goedkoper$', '$1% cheaper', '$1 % günstiger', '$1 % más barato'],
  ['^\\((\\d+)% goedkoper\\)$', '($1% cheaper)', '($1 % günstiger)', '($1 % más barato)'],
  ['^Savour-lijst \\((\\d+)\\)$', 'Savour list ($1)', 'Savour-Liste ($1)', 'Lista de Savour ($1)'],
  [
    '^(.+): de AI moet (\\d+) delen lezen\\. Elk deel telt als één AI-import; je hebt er nog (\\d+)\\. Je keuze geldt voor alle bestanden van deze import\\.$',
    '$1: the AI needs to read $2 parts. Each part counts as one AI import; you have $3 left. Your choice applies to all files in this import.',
    '$1: Die KI muss $2 Teile lesen. Jeder Teil zählt als ein KI-Import; du hast noch $3. Deine Wahl gilt für alle Dateien dieses Imports.',
    '$1: la IA tiene que leer $2 partes. Cada parte cuenta como una importación con IA; te quedan $3. Tu elección vale para todos los archivos de esta importación.'
  ],
  ['^(\\d+) reacties$', '$1 replies', '$1 Antworten', '$1 respuestas'],
  ['^(\\d+) allergenen$', '$1 allergens', '$1 Allergene', '$1 alérgenos'],
  ['^Ja, weghalen uit alle (\\d+)$', 'Yes, remove from all $1', 'Ja, aus allen $1 entfernen', 'Sí, quitar de las $1'],
  [
    '^(\\d+) vragen heb je voor later bewaard\\.$',
    'You saved $1 questions for later.',
    'Du hast $1 Fragen für später aufgehoben.',
    'Has guardado $1 preguntas para más tarde.'
  ],
  [
    '^Alle (\\d+) voorstellen tegelijk bekijken$',
    'View all $1 suggestions at once',
    'Alle $1 Vorschläge auf einmal ansehen',
    'Ver las $1 propuestas a la vez'
  ],
  ['^Vraag (\\d+) van (\\d+)$', 'Question $1 of $2', 'Frage $1 von $2', 'Pregunta $1 de $2'],
  ['^Hoort bij (.+)$', 'Belongs to $1', 'Gehört zu $1', 'Es $1'],
  ['^Alle \\((\\d+)\\)$', 'All ($1)', 'Alle ($1)', 'Todos ($1)'],
  ['^Voorstel \\((\\d+)\\)$', 'Suggestion ($1)', 'Vorschlag ($1)', 'Propuesta ($1)'],
  ['^Bevestigd \\((\\d+)\\)$', 'Confirmed ($1)', 'Bestätigt ($1)', 'Confirmado ($1)'],
  ['^(\\d+) recepten gevonden$', '$1 recipes found', '$1 Rezepte gefunden', '$1 recetas encontradas'],
  ['^(\\d+) om na te kijken$', '$1 to check', '$1 zu prüfen', '$1 por revisar'],
  ['^(\\d+) van (\\d+) gedaan$', '$1 of $2 done', '$1 von $2 erledigt', '$1 de $2 hechos'],
  ['^(€[\\d,.]+) per maand$', '$1 per month', '$1 pro Monat', '$1 al mes'],
  ['^(€[\\d,.]+) per persoon$', '$1 per person', '$1 pro Person', '$1 por persona'],
  [
    '^Zakelijk (\\d+): (\\d+) van (\\d+) plekken met Pro\\.$',
    'Business $1: $2 of $3 seats with Pro.',
    'Business $1: $2 von $3 Plätzen mit Pro.',
    'Empresa $1: $2 de $3 plazas con Pro.'
  ],
  [
    '^Je Zakelijk (\\d+) hoort bij (.+)\\.$',
    'Your Business $1 belongs to $2.',
    'Dein Business $1 gehört zu $2.',
    'Tu Empresa $1 pertenece a $2.'
  ],
  ['^Je hebt Zakelijk (\\d+)\\.$', 'You have Business $1.', 'Du hast Business $1.', 'Tienes Empresa $1.'],
  [
    '^Jij telt zelf als eerste plek mee\\. Een plek geef je altijd door aan iemand anders\\. Jaarlijks betalen kan ook: (.+) per jaar\\.$',
    'You count as the first seat yourself. You can always pass a seat on to someone else. You can also pay yearly: $1 per year.',
    'Du selbst zählst als erster Platz. Einen Platz kannst du jederzeit an jemand anderen weitergeben. Auch jährliche Zahlung ist möglich: $1 pro Jahr.',
    'Tú cuentas como la primera plaza. Siempre puedes pasar una plaza a otra persona. También puedes pagar al año: $1 al año.'
  ],
  ['^(\\d+) in de brigade$', '$1 in the brigade', '$1 in der Brigade', '$1 en la brigada'],
  [
    '^Zakelijk (\\d+) · nog (\\d+) Pro-plekken vrij$',
    'Business $1 · $2 Pro seats left',
    'Business $1 · noch $2 Pro-Plätze frei',
    'Empresa $1 · quedan $2 plazas Pro'
  ],
  [
    '^Voor (.+) · nog (\\d+) Pro-plekken vrij$',
    'For $1 · $2 Pro seats left',
    'Für $1 · noch $2 Pro-Plätze frei',
    'Para $1 · quedan $2 plazas Pro'
  ],
  ['^Voor (.+)$', 'For $1', 'Für $1', 'Para $1'],
  ['^Zoek in (\\d+) recepten$', 'Search in $1 recipes', 'In $1 Rezepten suchen', 'Buscar en $1 recetas'],
  ['^(\\d+) van (\\d+) recepten$', '$1 of $2 recipes', '$1 von $2 Rezepten', '$1 de $2 recetas'],
  ['^Instellingen van (.+) ›$', '$1 settings ›', 'Einstellungen von $1 ›', 'Ajustes de $1 ›'],
  ['^Keukenteam · (.+)$', 'Kitchen team · $1', 'Küchenteam · $1', 'Equipo de cocina · $1'],
  ['^(.+) · (\\d+) min geleden$', '$1 · $2 min ago', '$1 · vor $2 Min.', '$1 · hace $2 min'],
  ['^(.+) · (\\d+) u geleden$', '$1 · $2 h ago', '$1 · vor $2 Std.', '$1 · hace $2 h'],
  ['^(.+) · (\\d+) dagen geleden$', '$1 · $2 days ago', '$1 · vor $2 Tagen', '$1 · hace $2 días'],
  [
    '^Je Zakelijk (\\d+) is gestopt\\. Je team heeft geen Pro meer via dit abonnement; je eigen Pro en je keukenteams blijven gewoon staan\\.$',
    'Your Business $1 has stopped. Your team no longer has Pro through this plan; your own Pro and your kitchen teams stay as they are.',
    'Dein Business $1 ist beendet. Dein Team hat über dieses Abo kein Pro mehr; dein eigenes Pro und deine Küchenteams bleiben bestehen.',
    'Tu Empresa $1 ha terminado. Tu equipo ya no tiene Pro con este plan; tu Pro y tus equipos de cocina se mantienen.'
  ],
  [
    '^Je Zakelijk (\\d+) is gestopt$',
    'Your Business $1 has stopped',
    'Dein Business $1 ist beendet',
    'Tu Empresa $1 ha terminado'
  ],
  [
    '^Je Zakelijk (\\d+) hoort bij (.+)$',
    'Your Business $1 belongs to $2',
    'Dein Business $1 gehört zu $2',
    'Tu Empresa $1 pertenece a $2'
  ],
  ['^Naar (.+)$', 'Go to $1', 'Zu $1', 'Ir a $1'],
  ['^Recepten (\\d+)$', 'Recipes $1', 'Rezepte $1', 'Recetas $1'],
  ['^Mappen (\\d+)$', 'Folders $1', 'Ordner $1', 'Carpetas $1'],
  [
    '^(\\d+) recepten · (\\d+) in het team$',
    '$1 recipes · $2 in the team',
    '$1 Rezepte · $2 im Team',
    '$1 recetas · $2 en el equipo'
  ],
  [
    '^(\\d+) van (\\d+) plekken met Pro \\(jij telt mee\\)$',
    '$1 of $2 seats with Pro (you count too)',
    '$1 von $2 Plätzen mit Pro (du zählst mit)',
    '$1 de $2 plazas con Pro (tú cuentas)'
  ],
  ['^Je hebt Zakelijk (\\d+)$', 'You have Business $1', 'Du hast Business $1', 'Tienes Empresa $1'],
  ['^Koppelen aan (.+)$', 'Link to $1', 'Mit $1 verknüpfen', 'Vincular a $1'],
  [
    '^(\\d+) van (\\d+) plekken met Pro, in keukenteam (.+)\\. Mensen toevoegen en Pro geven doe je in het keukenteam, op het tabblad Team\\.$',
    '$1 of $2 seats with Pro, in kitchen team $3. You add people and give Pro in the kitchen team, on the Team tab.',
    '$1 von $2 Plätzen mit Pro, im Küchenteam $3. Leute hinzufügen und Pro vergeben machst du im Küchenteam, im Tab Team.',
    '$1 de $2 plazas con Pro, en el equipo de cocina $3. Añades personas y das Pro en el equipo de cocina, en la pestaña Equipo.'
  ],
  [
    '^(.+) zit nu in het team als sous-chef(, met Pro)?$',
    '$1 is now in the team as sous-chef$2',
    '$1 ist jetzt als Sous-Chef im Team$2',
    '$1 está ahora en el equipo como segundo de cocina$2'
  ],
  [
    '^(.+) zit nu in het team als kok(, met Pro)?$',
    '$1 is now in the team as cook$2',
    '$1 ist jetzt als Koch im Team$2',
    '$1 está ahora en el equipo como cocinero$2'
  ],
  [
    '^(\\d+) recept(?:en)? toegevoegd aan het keukenteam$',
    '$1 recipe(s) added to the kitchen team',
    '$1 Rezept(e) zum Küchenteam hinzugefügt',
    '$1 receta(s) añadida(s) al equipo de cocina'
  ],
  [
    '^(.+) heeft nu Pro via het team$',
    '$1 now has Pro through the team',
    '$1 hat jetzt Pro über das Team',
    '$1 ya tiene Pro a través de el equipo'
  ],
  ['^(\\d+) recepten gedownload$', '$1 recipes downloaded', '$1 Rezepte heruntergeladen', '$1 recetas descargadas'],
  ['^(\\d+) van (\\d+) recepten$', '$1 of $2 recipes', '$1 von $2 Rezepten', '$1 de $2 recetas'],
  ['^(\\d+) recepten printen$', 'Print $1 recipes', '$1 Rezepte drucken', 'Imprimir $1 recetas'],
  ['^Geprint op (.+)$', 'Printed on $1', 'Gedruckt am $1', 'Impreso el $1'],
  [
    '^Je print met het logo van je team \\((.+)\\)\\. Dat logo stelt de eigenaar van het team in\\.$',
    "You print with your team's logo ($1). The organisation owner sets that logo.",
    'Du druckst mit dem Logo deinem Team ($1). Dieses Logo legt der Inhaber dem Team fest.',
    'Imprimes con el logo de tu equipo ($1). El propietario de el equipo configura ese logo.'
  ],
  ['^(\\d+) recepten$', '$1 recipes', '$1 Rezepte', '$1 recetas'],
  ['^(\\d+) recept$', '$1 recipe', '$1 Rezept', '$1 receta'],
  ['^(\\d+) favorieten$', '$1 favourites', '$1 Favoriten', '$1 favoritos'],
  // Specifieker eerst: anders vangt de regel hieronder "· 3 leden" en blijft "leden" Nederlands.
  [
    '^(\\d+) recepten · (\\d+) leden$',
    '$1 recipes · $2 members',
    '$1 Rezepte · $2 Mitglieder',
    '$1 recetas · $2 miembros'
  ],
  ['^(\\d+) recepten · (.+)$', '$1 recipes · $2', '$1 Rezepte · $2', '$1 recetas · $2'],
  ['^(\\d+) ingrediënten$', '$1 ingredients', '$1 Zutaten', '$1 ingredientes'],
  ['^(\\d+) stappen$', '$1 steps', '$1 Schritte', '$1 pasos'],
  [
    '^(\\d+) ingrediënten · (\\d+) stappen$',
    '$1 ingredients · $2 steps',
    '$1 Zutaten · $2 Schritte',
    '$1 ingredientes · $2 pasos'
  ],
  [
    '^(\\d+) ingrediënten · (\\d+) bereidingsstappen$',
    '$1 ingredients · $2 steps',
    '$1 Zutaten · $2 Schritte',
    '$1 ingredientes · $2 pasos'
  ],
  ['^Opbrengst · (.+)$', 'Yield · $1', 'Ergibt · $1', 'Rendimiento · $1'],
  ['^Opbrengst (.+)$', 'Yield $1', 'Ergibt $1', 'Rendimiento $1'],
  ['^Basis: (.+)$', 'Base: $1', 'Basis: $1', 'Base: $1'],
  [
    '^(\\d+) leden · (\\d+) recepten$',
    '$1 members · $2 recipes',
    '$1 Mitglieder · $2 Rezepte',
    '$1 miembros · $2 recetas'
  ],
  [
    '^(\\d+) recepten · (\\d+) mappen$',
    '$1 recipes · $2 folders',
    '$1 Rezepte · $2 Ordner',
    '$1 recetas · $2 carpetas'
  ],
  ['^Gedeeld door (.+)$', 'Shared by $1', 'Geteilt von $1', 'Compartido por $1'],
  ['^Keukenteam · (.+)$', 'Kitchen team · $1', 'Küchenteam · $1', 'Equipo de cocina · $1'],
  ['^Recepten aan (.+) toevoegen$', 'Add recipes to $1', 'Rezepte zu $1 hinzufügen', 'Añadir recetas a $1'],
  ['^(\\d+) recepten verwijderen\\?$', 'Delete $1 recipes?', '$1 Rezepte löschen?', '¿Eliminar $1 recetas?'],
  ['^(\\d+) recepten verwijderd$', '$1 recipes deleted', '$1 Rezepte gelöscht', '$1 recetas eliminadas'],
  [
    '^Weet je zeker dat je de map “(.+)” wilt verwijderen\\?$',
    'Are you sure you want to delete the folder “$1”?',
    'Möchtest du den Ordner „$1“ wirklich löschen?',
    '¿Seguro que quieres eliminar la carpeta «$1»?'
  ],
  [
    '^Weet je zeker dat je het keukenteam “(.+)” wilt verwijderen\\?$',
    'Are you sure you want to delete the kitchen team “$1”?',
    'Möchtest du das Küchenteam „$1“ wirklich löschen?',
    '¿Seguro que quieres eliminar el equipo de cocina «$1»?'
  ],
  [
    '^Weet je zeker dat je de categorie “(.+)” wilt verwijderen\\?$',
    'Are you sure you want to delete the category “$1”?',
    'Möchtest du die Kategorie „$1“ wirklich löschen?',
    '¿Seguro que quieres eliminar la categoría «$1»?'
  ],
  [
    '^Weet je zeker dat je ‘(.+)’ uit je receptenbibliotheek wilt verwijderen\\?$',
    'Are you sure you want to delete “$1” from your recipe library?',
    'Möchtest du „$1“ wirklich aus deiner Rezeptbibliothek löschen?',
    '¿Seguro que quieres eliminar «$1» de tu biblioteca de recetas?'
  ],
  [
    '^Weet je zeker dat je “(.+)” uit de demo wilt verwijderen\\?$',
    'Are you sure you want to delete “$1” from the demo?',
    'Möchtest du „$1“ wirklich aus der Demo löschen?',
    '¿Seguro que quieres eliminar «$1» de la demo?'
  ],
  [
    '^Weet je zeker dat je “(.+)” wilt verlaten\\?$',
    'Are you sure you want to leave “$1”?',
    'Möchtest du „$1“ wirklich verlassen?',
    '¿Seguro que quieres abandonar «$1»?'
  ],
  ['^(.+) verwijderen uit “(.+)”\\?$', 'Remove $1 from “$2”?', '$1 aus „$2“ entfernen?', '¿Quitar a $1 de «$2»?'],
  [
    '^Dit recept bestaat al: “(.+)”$',
    'This recipe already exists: “$1”',
    'Dieses Rezept gibt es bereits: „$1“',
    'Esta receta ya existe: «$1»'
  ],
  [
    '^Je bent lid van (.+)\\. De eigenaar bepaalt of je ook recepten mag toevoegen\\.$',
    'You are now a member of $1. The owner decides whether you may add recipes too.',
    'Du bist jetzt Mitglied von $1. Der Eigentümer entscheidet, ob du auch Rezepte hinzufügen darfst.',
    'Ya eres miembro de $1. El propietario decide si también puedes añadir recetas.'
  ],
  ['^Welkom bij Savour, (.+)\\.$', 'Welcome to Savour, $1.', 'Willkommen bei Savour, $1.', 'Bienvenido a Savour, $1.'],
  ['^Welkom (.+)$', 'Welcome $1', 'Willkommen $1', 'Bienvenido $1'],
  ['^Uitnodiging voor (.+)$', 'Invitation to $1', 'Einladung zu $1', 'Invitación a $1'],
  ['^Foto van (.+)$', 'Photo of $1', 'Foto von $1', 'Foto de $1'],
  ['^Bestand: (.+)$', 'File: $1', 'Datei: $1', 'Archivo: $1'],
  ['^(.+): exportbestand kiezen$', '$1: choose export file', '$1: Exportdatei wählen', '$1: elegir archivo de exportación'],
  ['^(\\d+) bestanden geselecteerd$', '$1 files selected', '$1 Dateien ausgewählt', '$1 archivos seleccionados'],
  [
    '^(\\d+) / (\\d+) bestanden verwerkt(.*)$',
    '$1 / $2 files processed$3',
    '$1 / $2 Dateien verarbeitet$3',
    '$1 / $2 archivos procesados$3'
  ],
  [
    '^(.+): deel (\\d+) van (\\d+) wordt verwerkt…$',
    '$1: processing part $2 of $3…',
    '$1: Teil $2 von $3 wird verarbeitet…',
    '$1: procesando parte $2 de $3…'
  ],
  ['^(\\d+) recepten herkend$', '$1 recipes recognised', '$1 Rezepte erkannt', '$1 recetas reconocidas'],
  [
    '^(\\d+) losse recepten herkend uit de ingevoerde tekst\\.$',
    '$1 separate recipes recognised in the text.',
    '$1 einzelne Rezepte im Text erkannt.',
    'Se reconocieron $1 recetas en el texto.'
  ],
  [
    '^(\\d+) recepten over om te controleren\\.$',
    '$1 recipes left to review.',
    '$1 Rezepte noch zu prüfen.',
    'Quedan $1 recetas por revisar.'
  ],
  ['^(\\d+) recepten opgeslagen\\.?$', '$1 recipes saved', '$1 Rezepte gespeichert', '$1 recetas guardadas'],
  [
    '^(\\d+) recepten opgeslagen · (\\d+) niet opgeslagen$',
    '$1 recipes saved · $2 not saved',
    '$1 Rezepte gespeichert · $2 nicht gespeichert',
    '$1 recetas guardadas · $2 sin guardar'
  ],
  [
    '^Klaar · (\\d+) recept(?:en)? controleerbaar\\.?$',
    'Done · $1 recipes ready to review',
    'Fertig · $1 Rezepte zur Prüfung',
    'Listo · $1 recetas para revisar'
  ],
  [
    '^(\\d+) dubbele? recept(en)? overgeslagen$',
    '$1 duplicate recipe(s) skipped',
    '$1 doppelte Rezepte übersprungen',
    '$1 recetas duplicadas omitidas'
  ],
  ['^Niet verwerkt: (.+)$', 'Not processed: $1', 'Nicht verarbeitet: $1', 'No procesado: $1'],
  [
    '^(\\d+) van (\\d+) AI-imports gebruikt in de proefweek.$',
    '$1 of $2 AI imports used in your trial week.',
    '$1 von $2 KI-Importen in der Testwoche genutzt.',
    '$1 de $2 importaciones con IA usadas en la semana de prueba.'
  ],
  [
    '^(\\d+) van (\\d+) AI-imports gebruikt in de proefweek. Eerst leest de Savour-lezer alles, gratis. Alleen waar die twijfelt, leest de AI automatisch na: alleen dat telt mee. In de proefperiode bewaar je tot (\\d+) recepten (nog (\\d+)).$',
    '$1 of $2 AI imports used in your trial week. The Savour reader reads everything first, for free. Only where it is unsure does the AI check automatically: only that counts. During the trial you store up to $3 recipes ($4 left).',
    '$1 von $2 KI-Importen in der Testwoche genutzt. Zuerst liest der Savour-Leser alles, kostenlos. Nur wo er unsicher ist, liest die KI automatisch nach: nur das zählt. In der Testphase speicherst du bis zu $3 Rezepte (noch $4).',
    '$1 de $2 importaciones con IA usadas en la semana de prueba. Primero el lector de Savour lo lee todo, gratis. Solo donde duda, la IA revisa automáticamente: solo eso cuenta. Durante la prueba guardas hasta $3 recetas (quedan $4).'
  ],
  [
    '^In de proefweek kun je (\\d+) AI-imports doen. Met Savour Pro heb je er (\\d+) per maand; de Savour-lezer blijft gratis werken.$',
    'During the trial week you can do $1 AI imports. With Savour Pro you get $2 per month; the Savour reader keeps working for free.',
    'In der Testwoche kannst du $1 KI-Importe machen. Mit Savour Pro hast du $2 pro Monat; der Savour-Leser funktioniert weiter kostenlos.',
    'En la semana de prueba puedes hacer $1 importaciones con IA. Con Savour Pro tienes $2 al mes; el lector de Savour sigue funcionando gratis.'
  ],
  ['^Niet opgeslagen: (.+)$', 'Not saved: $1', 'Nicht gespeichert: $1', 'Sin guardar: $1'],
  ['^Ingrediënt (\\d+)$', 'Ingredient $1', 'Zutat $1', 'Ingrediente $1'],
  ['^Bereidingsstap (\\d+)$', 'Step $1', 'Schritt $1', 'Paso $1'],
  ['^Recept (\\d+)$', 'Recipe $1', 'Rezept $1', 'Receta $1'],
  ['^Recept (\\d+) verwijderen$', 'Remove recipe $1', 'Rezept $1 entfernen', 'Quitar receta $1'],
  ['^× (.+)$', '× $1', '× $1', '× $1'],
  [
    '^Nieuw: (.+?)\\. Krijgen trefwoorden: (.+?)\\. Je eigen categorieën en trefwoorden blijven staan\\.$',
    'New: $1. Getting keywords: $2. Your own categories and keywords stay as they are.',
    'Neu: $1. Erhalten Stichwörter: $2. Deine eigenen Kategorien und Stichwörter bleiben erhalten.',
    'Nuevas: $1. Reciben palabras clave: $2. Tus propias categorías y palabras clave se mantienen.'
  ],
  [
    '^Nieuw: (.+?)\\. Je eigen categorieën en trefwoorden blijven staan\\.$',
    'New: $1. Your own categories and keywords stay as they are.',
    'Neu: $1. Deine eigenen Kategorien und Stichwörter bleiben erhalten.',
    'Nuevas: $1. Tus propias categorías y palabras clave se mantienen.'
  ],
  [
    '^Krijgen trefwoorden: (.+?)\\. Je eigen categorieën en trefwoorden blijven staan\\.$',
    'Getting keywords: $1. Your own categories and keywords stay as they are.',
    'Erhalten Stichwörter: $1. Deine eigenen Kategorien und Stichwörter bleiben erhalten.',
    'Reciben palabras clave: $1. Tus propias categorías y palabras clave se mantienen.'
  ],
  [
    '^In welke categorie hoort “(.+)”\\?$',
    'Which category does “$1” belong in?',
    'In welche Kategorie gehört „$1“?',
    '¿En qué categoría va «$1»?'
  ],
  ['^trefwoord “(.+)”$', 'keyword “$1”', 'Stichwort „$1“', 'palabra clave «$1»'],
  [
    '^(.+) is toegevoegd als editor$',
    '$1 has been added as editor',
    '$1 wurde als Bearbeiter hinzugefügt',
    '$1 se ha añadido como editor'
  ],
  [
    '^(.+) is toegevoegd als viewer$',
    '$1 has been added as viewer',
    '$1 wurde als Betrachter hinzugefügt',
    '$1 se ha añadido como lector'
  ],
  [
    '^(.+) is al lid van deze map$',
    '$1 is already a member of this folder',
    '$1 ist bereits Mitglied dieses Ordners',
    '$1 ya es miembro de esta carpeta'
  ],
  [
    '^Nog geen Savour-account voor (.+)$',
    'No Savour account yet for $1',
    'Noch kein Savour-Konto für $1',
    'Aún no hay cuenta de Savour para $1'
  ],
  [
    '^(\\d+) recept is zonder AI uitgelezen \\($',
    '$1 recipe was read without AI (',
    '$1 Rezept wurde ohne KI gelesen (',
    '$1 receta se leyó sin IA ('
  ],
  [
    '^(\\d+) recepten zijn zonder AI uitgelezen \\($',
    '$1 recipes were read without AI (',
    '$1 Rezepte wurden ohne KI gelesen (',
    '$1 recetas se leyeron sin IA ('
  ],
  ['^Niet verwerkt \\((\\d+)\\):$', 'Not processed ($1):', 'Nicht verarbeitet ($1):', 'Sin procesar ($1):'],
  [
    '^(\\d+) van (\\d+) AI-imports gebruikt deze maand\\.$',
    '$1 of $2 AI imports used this month.',
    '$1 von $2 KI-Importen diesen Monat genutzt.',
    '$1 de $2 importaciones con IA usadas este mes.'
  ],
  [
    '^(\\d+) van (\\d+) AI-imports gebruikt deze maand\\. Eerst leest de Savour-lezer alles, gratis\\. Alleen waar die twijfelt, leest de AI automatisch na: alleen dat telt mee\\.$',
    '$1 of $2 AI imports used this month. The Savour reader always reads everything first, for free. Only where it is unsure does the AI automatically reread: only that counts.',
    '$1 von $2 KI-Importen diesen Monat genutzt. Zuerst liest der Savour-Leser alles, kostenlos. Nur wo er unsicher ist, liest die KI automatisch nach: nur das zählt.',
    '$1 de $2 importaciones con IA usadas este mes. Primero el lector de Savour lo lee todo, gratis. Solo donde tiene dudas, la IA relee automáticamente: solo eso cuenta.'
  ],
  [
    '^Savour-lezer: (\\d+) zeker, (\\d+) twijfel\\. AI leest de twijfelgevallen na: (\\d+) van (\\d+) delen…$',
    'Savour reader: $1 certain, $2 unsure. The AI is rereading the unsure ones: $3 of $4 parts…',
    'Savour-Leser: $1 sicher, $2 unsicher. Die KI liest die unsicheren nach: $3 von $4 Teilen…',
    'Lector de Savour: $1 seguras, $2 con dudas. La IA relee las dudosas: $3 de $4 partes…'
  ],
  [
    '^(\\d+) recepten beginnen met een nummer, bijvoorbeeld$',
    '$1 recipes start with a number, for example',
    '$1 Rezepte beginnen mit einer Nummer, zum Beispiel',
    '$1 recetas empiezan con un número, por ejemplo'
  ],
  [
    '^Nummers weghalen uit (\\d+) receptnamen\\?$',
    'Remove numbers from $1 recipe names?',
    'Nummern aus $1 Rezeptnamen entfernen?',
    '¿Quitar los números de $1 nombres de recetas?'
  ],
  [
    '^Receptnamen aanpassen… (\\d+) / (\\d+)$',
    'Updating recipe names… $1 / $2',
    'Rezeptnamen werden angepasst… $1 / $2',
    'Actualizando nombres… $1 / $2'
  ],
  [
    '^1 recept staat dubbel in je bibliotheek, bijvoorbeeld$',
    '1 recipe appears twice in your library, for example',
    '1 Rezept steht doppelt in deiner Bibliothek, zum Beispiel',
    '1 receta aparece duplicada en tu biblioteca, por ejemplo'
  ],
  [
    '^(\\d+) recepten staan dubbel in je bibliotheek, bijvoorbeeld$',
    '$1 recipes appear twice in your library, for example',
    '$1 Rezepte stehen doppelt in deiner Bibliothek, zum Beispiel',
    '$1 recetas aparecen duplicadas en tu biblioteca, por ejemplo'
  ],
  [
    '^\\. Van elk recept blijft er één staan\\.$',
    '. One copy of each recipe is kept.',
    '. Von jedem Rezept bleibt eins erhalten.',
    '. Se conserva una copia de cada receta.'
  ],
  [
    '^(\\d+) dubbele recepten verwijderen\\?$',
    'Remove $1 duplicate recipes?',
    '$1 doppelte Rezepte löschen?',
    '¿Eliminar $1 recetas duplicadas?'
  ],
  ['^(\\d+) dubbele verwijderen$', 'Remove $1 duplicates', '$1 Duplikate löschen', 'Eliminar $1 duplicados'],
  [
    '^(\\d+) dubbele recepten verwijderd$',
    '$1 duplicate recipes removed',
    '$1 doppelte Rezepte gelöscht',
    '$1 recetas duplicadas eliminadas'
  ],
  [
    '^(\\d+) receptnamen aangepast$',
    '$1 recipe names updated',
    '$1 Rezeptnamen angepasst',
    '$1 nombres de recetas actualizados'
  ],
  [
    '^(\\d+) receptnamen aangepast, (\\d+) niet gelukt\\. Probeer het opnieuw\\.$',
    '$1 recipe names updated, $2 failed. Please try again.',
    '$1 Rezeptnamen angepasst, $2 fehlgeschlagen. Bitte erneut versuchen.',
    '$1 nombres actualizados, $2 fallaron. Inténtalo de nuevo.'
  ],
  // ---- Gratis, Pro en teams (2026-10-22) ----
  ['^Zakelijk (\\d+)$', 'Business $1', 'Business $1', 'Empresa $1'],
  ['^Savour Pro · Zakelijk (\\d+)$', 'Savour Pro · Business $1', 'Savour Pro · Business $1', 'Savour Pro · Empresa $1'],
  [
    '^(\\d+) personen · (€[\\d,]+) per persoon$',
    '$1 people · $2 per person',
    '$1 Personen · $2 pro Person',
    '$1 personas · $2 por persona'
  ],
  ['^of (€[\\d,]+) per jaar$', 'or $1 per year', 'oder $1 pro Jahr', 'o $1 al año'],
  ['^tot (\\d+)$', 'up to $1', 'bis zu $1', 'hasta $1'],
  [
    '^Tot (.+)\\. Daarna ga je vanzelf terug naar gratis; je betaalt niets zonder dat je zelf kiest\\.$',
    'Until $1. After that you automatically go back to free; you never pay unless you choose to.',
    'Bis $1. Danach wechselst du automatisch zurück zu kostenlos; du zahlst nichts, ohne es selbst zu wählen.',
    'Hasta el $1. Después vuelves automáticamente al plan gratuito; nunca pagas sin elegirlo tú.'
  ],
  [
    '^Tot (.+)\\. Daarna ga je vanzelf terug naar gratis, tenzij je zelf Pro kiest\\.$',
    'Until $1. After that you automatically go back to free, unless you choose Pro.',
    'Bis $1. Danach wechselst du automatisch zurück zu kostenlos, außer du wählst Pro.',
    'Hasta el $1. Después vuelves automáticamente al plan gratuito, salvo que elijas Pro.'
  ],
  [
    '^Savour Pro is voor jou kosteloos geactiveerd tot (.+)\\.$',
    'Savour Pro has been activated for you free of charge until $1.',
    'Savour Pro wurde für dich kostenlos bis $1 aktiviert.',
    'Savour Pro se ha activado gratis para ti hasta el $1.'
  ],
  ['^Via je team: (.+)\\.$', 'Through your team: $1.', 'Über dein Team: $1.', 'A través de tu equipo: $1.'],
  [
    '^(\\d+) van (\\d+|∞) recepten\\. Met Savour Pro onbeperkt recepten, je eigen keukenteams en AI-import\\.$',
    '$1 of $2 recipes. With Savour Pro: unlimited recipes, your own kitchen teams and AI import.',
    '$1 von $2 Rezepten. Mit Savour Pro: unbegrenzt Rezepte, eigene Küchenteams und KI-Import.',
    '$1 de $2 recetas. Con Savour Pro: recetas ilimitadas, tus propias equipos de cocina e importación con IA.'
  ],
  [
    '^(\\d+) van (\\d+) plekken in gebruik \\(jij telt mee\\)\\. Teamleden hebben Pro zodra ze inloggen met dit e-mailadres\\.$',
    '$1 of $2 seats in use (including you). Team members have Pro as soon as they log in with that email address.',
    '$1 von $2 Plätzen belegt (du zählst mit). Teammitglieder haben Pro, sobald sie sich mit dieser E-Mail-Adresse anmelden.',
    '$1 de $2 plazas en uso (contándote a ti). Los miembros tienen Pro en cuanto inician sesión con ese correo.'
  ],
  [
    '^(.+) heeft nu Savour Pro via je team$',
    '$1 now has Savour Pro through your team',
    '$1 hat jetzt Savour Pro über dein Team',
    '$1 ya tiene Savour Pro a través de tu equipo'
  ],
  [
    "^Word, PDF en tekst lees je gratis in \\(nog (\\d+) van (\\d+) recepten in je gratis account\\)\\. Foto's, handgeschreven en gescande recepten leest de AI: alleen in Savour Pro\\.$",
    'You import Word, PDF and text for free ($1 of $2 recipes left in your free account). Photos, handwritten and scanned recipes are read by AI: only in Savour Pro.',
    'Word, PDF und Text liest du kostenlos ein (noch $1 von $2 Rezepten in deinem kostenlosen Konto). Fotos, handschriftliche und gescannte Rezepte liest die KI: nur in Savour Pro.',
    'Importas Word, PDF y texto gratis (te quedan $1 de $2 recetas en tu cuenta gratuita). Las fotos y recetas manuscritas o escaneadas las lee la IA: solo en Savour Pro.'
  ],
  [
    '^Je ziet je recepten zoals ze op (.+) op dit toestel stonden. Wijzigen kan weer zodra je verbinding hebt.$',
    'You are seeing your recipes as they were on this device on $1. You can edit again once you are back online.',
    'Du siehst deine Rezepte so, wie sie am $1 auf diesem Gerät waren. Bearbeiten geht wieder, sobald du online bist.',
    'Ves tus recetas tal como estaban en este dispositivo el $1. Podrás editar de nuevo cuando vuelvas a tener conexión.'
  ],
  // ---- Teams (2026-10-23) ----
  [
    '^(\\d+) van (\\d+) plekken in gebruik \\(jij telt mee\\)\\.$',
    '$1 of $2 seats in use (including you).',
    '$1 von $2 Plätzen belegt (du zählst mit).',
    '$1 de $2 plazas en uso (contándote a ti).'
  ],
  [
    "^1 van (\\d+) plekken in gebruik\\. Voeg je collega's toe: zij krijgen een uitnodiging en hebben direct Savour Pro\\.$",
    '1 of $1 seats in use. Add your colleagues: they get an invitation and have Savour Pro straight away.',
    '1 von $1 Plätzen belegt. Füge deine Kollegen hinzu: Sie bekommen eine Einladung und haben sofort Savour Pro.',
    '1 de $1 plazas en uso. Añade a tus compañeros: reciben una invitación y tienen Savour Pro al momento.'
  ],
  [
    '^(.+) heeft nu Savour Pro\\. We hebben een uitnodiging gestuurd\\.$',
    '$1 now has Savour Pro. We sent an invitation.',
    '$1 hat jetzt Savour Pro. Wir haben eine Einladung geschickt.',
    '$1 ya tiene Savour Pro. Hemos enviado una invitación.'
  ],
  [
    '^(.+) heeft nu Savour Pro\\. De uitnodiging kon niet worden verstuurd; laat het je collega zelf weten\\.$',
    '$1 now has Savour Pro. The invitation could not be sent; please let your colleague know yourself.',
    '$1 hat jetzt Savour Pro. Die Einladung konnte nicht gesendet werden; sag es deinem Kollegen bitte selbst.',
    '$1 ya tiene Savour Pro. No se pudo enviar la invitación; avisa tú a tu compañero.'
  ],
  [
    "^Je hebt (\\d+) plekken; jij telt zelf als eerste mee\\. Voeg je collega's toe op hun e-mailadres: zij krijgen een uitnodiging van ons en hebben Savour Pro zodra ze inloggen of zich aanmelden met dat adres\\.$",
    'You have $1 seats; you count as the first one. Add your colleagues by email: they get an invitation from us and have Savour Pro as soon as they log in or sign up with that address.',
    'Du hast $1 Plätze; du zählst als erster mit. Füge deine Kollegen per E-Mail hinzu: Sie bekommen eine Einladung von uns und haben Savour Pro, sobald sie sich mit dieser Adresse anmelden oder registrieren.',
    'Tienes $1 plazas; tú cuentas como la primera. Añade a tus compañeros por correo: reciben una invitación nuestra y tienen Savour Pro en cuanto inician sesión o se registran con esa dirección.'
  ],
  ['^(\\d+) van (\\d+) recepten$', '$1 of $2 recipes', '$1 von $2 Rezepten', '$1 de $2 recetas'],
  [
    '^Savour Pro · nog 1 dag gratis$',
    'Savour Pro · 1 free day left',
    'Savour Pro · noch 1 Tag kostenlos',
    'Savour Pro · queda 1 día gratis'
  ],
  [
    '^Savour Pro · nog (\\d+) dagen gratis$',
    'Savour Pro · $1 free days left',
    'Savour Pro · noch $1 Tage kostenlos',
    'Savour Pro · quedan $1 días gratis'
  ],
  [
    '^Je gratis account bewaart tot (\\d+) recepten$',
    'Your free account stores up to $1 recipes',
    'Dein kostenloses Konto speichert bis zu $1 Rezepte',
    'Tu cuenta gratuita guarda hasta $1 recetas'
  ],
  [
    '^In de proefperiode bewaar je tot (\\d+) recepten$',
    'During the trial you store up to $1 recipes',
    'In der Testphase speicherst du bis zu $1 Rezepte',
    'Durante la prueba guardas hasta $1 recetas'
  ],
  [
    '^(\\d+) van (\\d+) AI-imports gebruikt deze maand\\. Eerst leest de Savour-lezer alles, gratis\\. Alleen waar die twijfelt, leest de AI automatisch na: alleen dat telt mee\\. In de proefperiode bewaar je tot (\\d+) recepten \\(nog (\\d+)\\)\\.$',
    '$1 of $2 AI imports used this month. The Savour reader reads everything first, for free. Only where it is unsure does the AI check automatically: only that counts. During the trial you store up to $3 recipes ($4 left).',
    '$1 von $2 KI-Importen diesen Monat genutzt. Zuerst liest der Savour-Leser alles, kostenlos. Nur wo er unsicher ist, liest die KI automatisch nach: nur das zählt. In der Testphase speicherst du bis zu $3 Rezepte (noch $4).',
    '$1 de $2 importaciones con IA usadas este mes. Primero el lector de Savour lo lee todo, gratis. Solo donde duda, la IA revisa automáticamente: solo eso cuenta. Durante la prueba guardas hasta $3 recetas (quedan $4).'
  ],
  [
    '^Met Savour Pro bewaar je onbeperkt recepten \\(vanaf (€[\\d,]+) per maand\\)\\. Je bestaande recepten blijven bewaard\\.$',
    'With Savour Pro you store unlimited recipes (from $1 per month). Your existing recipes are kept.',
    'Mit Savour Pro speicherst du unbegrenzt Rezepte (ab $1 pro Monat). Deine bestehenden Rezepte bleiben gespeichert.',
    'Con Savour Pro guardas recetas ilimitadas (desde $1 al mes). Tus recetas actuales quedan guardadas.'
  ],
  [
    '^Met Pro maak je keukenteams en nodig je je team uit \\(vanaf (€[\\d,]+) per maand\\)\\. Lid zijn van het keukenteam van een ander blijft gratis\\.$',
    "With Pro you create kitchen teams and invite your team (from $1 per month). Being a member of someone else's kitchen team stays free.",
    'Mit Pro erstellst du Küchenteams und lädst dein Team ein (ab $1 pro Monat). Mitglied im Ordner von jemand anderem zu sein bleibt kostenlos.',
    'Con Pro creas equipos de cocina e invitas a tu equipo (desde $1 al mes). Ser miembro de la carpeta de otra persona sigue siendo gratis.'
  ],
  [
    '^Je gratis account heeft nog ruimte voor (\\d+) recepten$',
    'Your free account has room for $1 more recipes',
    'Dein kostenloses Konto hat noch Platz für $1 Rezepte',
    'Tu cuenta gratuita tiene espacio para $1 recetas más'
  ],
  [
    '^Savour slaat de eerste (\\d+) op\\. De andere (\\d+) blijven hier staan; met Savour Pro bewaar je onbeperkt recepten\\.$',
    'Savour saves the first $1. The other $2 stay here; with Savour Pro you store unlimited recipes.',
    'Savour speichert die ersten $1. Die anderen $2 bleiben hier; mit Savour Pro speicherst du unbegrenzt Rezepte.',
    'Savour guarda las primeras $1. Las otras $2 se quedan aquí; con Savour Pro guardas recetas ilimitadas.'
  ],
  ['^(\\d+) opslaan$', 'Save $1', '$1 speichern', 'Guardar $1'],
  [
    '^(\\d+) recepten passen niet meer in je gratis account\\. Met Savour Pro sla je ze alsnog op\\.$',
    '$1 recipes no longer fit in your free account. With Savour Pro you can still save them.',
    '$1 Rezepte passen nicht mehr in dein kostenloses Konto. Mit Savour Pro speicherst du sie trotzdem.',
    '$1 recetas ya no caben en tu cuenta gratuita. Con Savour Pro puedes guardarlas igualmente.'
  ],
  ['^Plek van (.+) vrijgeven\\?$', "Free up $1's seat?", 'Platz von $1 freigeben?', '¿Liberar la plaza de $1?'],
  [
    '^Diegene houdt al zijn recepten, maar heeft geen Pro meer via je team\\.$',
    'They keep all their recipes but no longer have Pro through your team.',
    'Die Person behält alle Rezepte, hat aber kein Pro mehr über dein Team.',
    'Conserva todas sus recetas, pero ya no tiene Pro a través de tu equipo.'
  ],
  [
    '^Gelezen door de Savour-lezer: (\\d+) · nagelezen door de AI: (\\d+)$',
    'Read by the Savour reader: $1 · reread by the AI: $2',
    'Vom Savour-Leser gelesen: $1 · von der KI nachgelesen: $2',
    'Leídas por el lector de Savour: $1 · releídas por la IA: $2'
  ],
  [
    '^Opgezegd\\. Je houdt Pro tot (.+)\\.$',
    'Cancelled. You keep Pro until $1.',
    'Gekündigt. Du behältst Pro bis $1.',
    'Cancelada. Mantienes Pro hasta el $1.'
  ],
  [
    '^Jaarabonnement · verlengt op (.+)$',
    'Yearly subscription · renews on $1',
    'Jahresabo · verlängert sich am $1',
    'Suscripción anual · se renueva el $1'
  ],
  [
    '^Maandabonnement · verlengt op (.+)$',
    'Monthly subscription · renews on $1',
    'Monatsabo · verlängert sich am $1',
    'Suscripción mensual · se renueva el $1'
  ],
  [
    '^Je hebt deze maand alle (\\d+) AI-imports gebruikt\\.$',
    'You have used all $1 AI imports this month.',
    'Du hast diesen Monat alle $1 KI-Importe genutzt.',
    'Has usado las $1 importaciones con IA de este mes.'
  ],
  [
    '^(\\d+) recepten passen bij meerdere categorieën$',
    '$1 recipes match several categories',
    '$1 Rezepte passen zu mehreren Kategorien',
    '$1 recetas encajan con varias categorías'
  ],
  [
    '^(.+): (\\d+) van (\\d+) delen met AI gelezen…$',
    '$1: $2 of $3 parts read with AI…',
    '$1: $2 von $3 Teilen mit KI gelesen…',
    '$1: $2 de $3 partes leídas con IA…'
  ],
  ['^Opslaan… (\\d+) / (\\d+)$', 'Saving… $1 / $2', 'Speichern… $1 / $2', 'Guardando… $1 / $2'],
  [
    '^(.+) wordt rechtgezet en twee keer gelezen…$',
    'Straightening and reading $1 twice…',
    '$1 wird ausgerichtet und zweimal gelesen…',
    'Enderezando y leyendo $1 dos veces…'
  ],
  [
    '^(.+): pagina (\\d+) van (\\d+) wordt gelezen…$',
    '$1: reading page $2 of $3…',
    '$1: Seite $2 von $3 wird gelesen…',
    '$1: leyendo página $2 de $3…'
  ],
  [
    '^1 recept bevat stukken die niet goed leesbaar waren\\. Ze staan geel gemarkeerd: controleer en verbeter ze\\.$',
    '1 recipe contains parts that were not clearly readable. They are highlighted in yellow: please check and correct them.',
    '1 Rezept enthält Stellen, die nicht gut lesbar waren. Sie sind gelb markiert: bitte prüfen und korrigieren.',
    '1 receta contiene partes que no se leían bien. Están marcadas en amarillo: revísalas y corrígelas.'
  ],
  [
    '^1 recept kon de Savour-lezer niet met zekerheid indelen\\. Het staat gemarkeerd met ‘Controleren’\\. In Savour Pro leest de AI zulke recepten automatisch na\\.$',
    'The Savour reader could not lay out 1 recipe with certainty. It is marked ‘Check’. In Savour Pro the AI rereads such recipes automatically.',
    '1 Rezept konnte der Savour-Leser nicht sicher gliedern. Es ist mit ‘Prüfen’ markiert. In Savour Pro liest die KI solche Rezepte automatisch nach.',
    'El lector de Savour no pudo estructurar 1 receta con seguridad. Está marcada con ‘Revisar’. En Savour Pro, la IA relee estas recetas automáticamente.'
  ],
  [
    '^(\\d+) recepten kon de Savour-lezer niet met zekerheid indelen\\. Ze staan gemarkeerd met ‘Controleren’\\. In Savour Pro leest de AI zulke recepten automatisch na\\.$',
    'The Savour reader could not lay out $1 recipes with certainty. They are marked ‘Check’. In Savour Pro the AI rereads such recipes automatically.',
    '$1 Rezepte konnte der Savour-Leser nicht sicher gliedern. Sie sind mit ‘Prüfen’ markiert. In Savour Pro liest die KI solche Rezepte automatisch nach.',
    'El lector de Savour no pudo estructurar $1 recetas con seguridad. Están marcadas con ‘Revisar’. En Savour Pro, la IA relee estas recetas automáticamente.'
  ],
  [
    '^(\\d+) recepten bevatten stukken die niet goed leesbaar waren\\. Ze staan geel gemarkeerd: controleer en verbeter ze\\.$',
    '$1 recipes contain parts that were not clearly readable. They are highlighted in yellow: please check and correct them.',
    '$1 Rezepte enthalten Stellen, die nicht gut lesbar waren. Sie sind gelb markiert: bitte prüfen und korrigieren.',
    '$1 recetas contienen partes que no se leían bien. Están marcadas en amarillo: revísalas y corrígelas.'
  ],
  [
    '^In 1 recept stond tekst die de AI niet zeker kon lezen \\(geel gemarkeerd\\)\\. Heb je die gecontroleerd en waar nodig verbeterd\\?$',
    'One recipe contained text the AI could not read with certainty (highlighted in yellow). Have you checked it and corrected it where needed?',
    'Ein Rezept enthielt Text, den die KI nicht sicher lesen konnte (gelb markiert). Hast du ihn geprüft und wo nötig korrigiert?',
    'Una receta contenía texto que la IA no pudo leer con seguridad (marcado en amarillo). ¿Lo has revisado y corregido donde hacía falta?'
  ],
  [
    '^In (\\d+) recepten stond tekst die de AI niet zeker kon lezen \\(geel gemarkeerd\\)\\. Heb je die gecontroleerd en waar nodig verbeterd\\?$',
    '$1 recipes contained text the AI could not read with certainty (highlighted in yellow). Have you checked it and corrected it where needed?',
    '$1 Rezepte enthielten Text, den die KI nicht sicher lesen konnte (gelb markiert). Hast du ihn geprüft und wo nötig korrigiert?',
    '$1 recetas contenían texto que la IA no pudo leer con seguridad (marcado en amarillo). ¿Lo has revisado y corregido donde hacía falta?'
  ],
  ['^Trefwoorden voor (.+)$', 'Keywords for $1', 'Stichwörter für $1', 'Palabras clave de $1'],
  [
    '^Voorgesteld op trefwoord “(.+)”$',
    'Suggested by keyword “$1”',
    'Vorgeschlagen über Stichwort „$1“',
    'Sugerida por la palabra clave «$1»'
  ],
  ['^(\\d+) recepten aanpassen$', 'Update $1 recipes', '$1 Rezepte anpassen', 'Actualizar $1 recetas'],
  ['^(\\d+) recepten aangepast$', '$1 recipes updated', '$1 Rezepte angepasst', '$1 recetas actualizadas'],
  [
    '^(\\d+) recept(?:en)? uit (\\d+) bestand(?:en)? verwerkt\\.?$',
    '$1 recipe(s) processed from $2 file(s).',
    '$1 Rezept(e) aus $2 Datei(en) verarbeitet.',
    '$1 receta(s) procesada(s) de $2 archivo(s).'
  ],
  [
    '^(\\d+) ingrediënten · (\\d+) stappen · (.+)$',
    '$1 ingredients · $2 steps · $3',
    '$1 Zutaten · $2 Schritte · $3',
    '$1 ingredientes · $2 pasos · $3'
  ],
  // ---- Producten & allergenen (2026-11-03) ----
  [
    '^Nog niet compleet: (\\d+) ingrediënt zonder gecontroleerde allergenen\\.$',
    'Not complete yet: $1 ingredient without checked allergens.',
    'Noch nicht vollständig: $1 Zutat ohne geprüfte Allergene.',
    'Aún incompleto: $1 ingrediente sin alérgenos comprobados.'
  ],
  [
    '^Nog niet compleet: (\\d+) ingrediënten zonder gecontroleerde allergenen\\.$',
    'Not complete yet: $1 ingredients without checked allergens.',
    'Noch nicht vollständig: $1 Zutaten ohne geprüfte Allergene.',
    'Aún incompleto: $1 ingredientes sin alérgenos comprobados.'
  ],
  ['^(\\d+) producten toegevoegd$', '$1 products added', '$1 Produkte hinzugefügt', '$1 productos añadidos'],
  ['^(\\d+) producten bevestigd$', '$1 products confirmed', '$1 Produkte bestätigt', '$1 productos confirmados'],
  [
    '^(\\d+) producten van de startlijst die je nog niet hebt gecontroleerd worden verwijderd\\. Bevestigde producten blijven staan\\.$',
    '$1 products from the starter list that you have not checked yet will be deleted. Confirmed products stay.',
    '$1 Produkte der Startliste, die du noch nicht geprüft hast, werden gelöscht. Bestätigte Produkte bleiben.',
    'Se eliminarán $1 productos de la lista inicial que aún no has comprobado. Los productos confirmados se quedan.'
  ],
  ['^(\\d+) producten overgenomen$', '$1 products adopted', '$1 Produkte übernommen', '$1 productos adoptados'],
  ['^(\\d+) namen gekoppeld$', '$1 names linked', '$1 Namen verknüpft', '$1 nombres vinculados'],
  [
    '^(\\d+) namen herkent Savour niet zeker\\. Die blijven staan bij Nog te koppelen\\.$',
    'Savour is not sure about $1 names. They stay under Still to link.',
    '$1 Namen erkennt Savour nicht sicher. Sie bleiben unter Noch zu verknüpfen.',
    'Savour no reconoce con seguridad $1 nombres. Se quedan en Por vincular.'
  ],
  [
    '^(\\d+) naam herkent Savour niet zeker\\. Die blijven staan bij Nog te koppelen\\.$',
    'Savour is not sure about $1 name. It stays under Still to link.',
    '$1 Namen erkennt Savour nicht sicher. Er bleibt unter Noch zu verknüpfen.',
    'Savour no reconoce con seguridad $1 nombre. Se queda en Por vincular.'
  ],
  ['^(\\d+) producten opgeruimd$', '$1 products tidied up', '$1 Produkte aufgeräumt', '$1 productos ordenados'],
  ['^(.+) gekoppeld aan (.+)$', '$1 linked to $2', '$1 verknüpft mit $2', '$1 vinculado a $2'],
  ['^Weggehaald uit (\\d+) recepten$', 'Removed from $1 recipes', 'Aus $1 Rezepten entfernt', 'Quitado de $1 recetas'],
  ['^Regel "(.+)" weghalen\\?$', 'Remove line "$1"?', 'Zeile „$1“ entfernen?', '¿Quitar la línea «$1»?'],
  [
    '^Deze regel staat in (.+?): (.+)\\. Savour haalt alleen deze regel weg\\.$',
    'This line is in $1: $2. Savour only removes this line.',
    'Diese Zeile steht in $1: $2. Savour entfernt nur diese Zeile.',
    'Esta línea está en $1: $2. Savour solo quita esta línea.'
  ],
  ['^(\\d+) regels om na te kijken$', '$1 lines to check', '$1 Zeilen zu prüfen', '$1 líneas por revisar'],
  [
    '^Regels aangepast in (\\d+) recepten$',
    'Lines adjusted in $1 recipes',
    'Zeilen in $1 Rezepten angepasst',
    'Líneas ajustadas en $1 recetas'
  ],
  ['^in (\\d+) recepten$', 'in $1 recipes', 'in $1 Rezepten', 'en $1 recetas'],
  ['^(\\d+) open$', '$1 open', '$1 offen', '$1 pendientes'],
  [
    '^Er is al een product (.+)$',
    'There is already a product $1',
    'Es gibt bereits ein Produkt $1',
    'Ya existe un producto $1'
  ],
  [
    '^(.+) is al een eigen product$',
    '$1 is already a product of its own',
    '$1 ist bereits ein eigenes Produkt',
    '$1 ya es un producto propio'
  ],
  [
    '^Een van deze namen hoort nu bij (.+)\\. Na opslaan hoort hij bij (.+)\\.$',
    'One of these names now belongs to $1. After saving it belongs to $2.',
    'Einer dieser Namen gehört jetzt zu $1. Nach dem Speichern gehört er zu $2.',
    'Uno de estos nombres pertenece ahora a $1. Al guardar pasará a $2.'
  ],
  ['^(.+) verwijderen\\?$', 'Delete $1?', '$1 löschen?', '¿Eliminar $1?'],
  // ---- Omrekenen en lege import (2026-11-08) ----
  [
    '^(\\d+) recepten hebben geen ingrediënten$',
    '$1 recipes have no ingredients',
    '$1 Rezepte haben keine Zutaten',
    '$1 recetas no tienen ingredientes'
  ],
  // ---- Categorieën vertalen (2026-11-08) ----
  ['^(\\d+) categorieën vertaald$', '$1 categories translated', '$1 Kategorien übersetzt', '$1 categorías traducidas'],
  // ---- Allergenen: uitleg en eigen lijst naar het keukenteam (2026-11-08) ----
  [
    '^Je eigen lijst heeft (\\d+) ingrediënten die dit keukenteam nog niet heeft\\.$',
    'Your own list has $1 ingredients this kitchen team does not have yet.',
    'Deine eigene Liste hat $1 Zutaten, die dieses Küchenteam noch nicht hat.',
    'Tu lista tiene $1 ingredientes que este equipo aún no tiene.'
  ],
  [
    '^(\\d+) ingrediënten naar het keukenteam kopiëren\\?$',
    'Copy $1 ingredients to the kitchen team?',
    '$1 Zutaten ins Küchenteam kopieren?',
    '¿Copiar $1 ingredientes al equipo de cocina?'
  ],
  ['^(\\d+) ingrediënten gekopieerd$', '$1 ingredients copied', '$1 Zutaten kopiert', '$1 ingredientes copiados'],
  // ---- Originelen van foto-imports (2026-11-10) ----
  [
    '^Het origineel van (\\d+) recepten kon niet worden bewaard$',
    'The original of $1 recipes could not be saved',
    'Das Original von $1 Rezepten konnte nicht gespeichert werden',
    'No se pudo guardar el original de $1 recetas'
  ],
  ['Geen andere categorie', 'No other category', 'Keine weitere Kategorie', 'Ninguna otra categoría'],
  ['Ongeldig e-mailadres.', 'Invalid email address.', 'Ungültige E-Mail-Adresse.', 'Correo electrónico no válido.'],
  [
    'Met een inlognaam en een e-mailadres kan de medewerker met allebei inloggen.',
    'With a username and an email address, the staff member can sign in with either.',
    'Mit Benutzername und E-Mail-Adresse kann sich der Mitarbeiter mit beidem anmelden.',
    'Con un nombre de usuario y un correo electrónico, el empleado puede iniciar sesión con cualquiera de los dos.'
  ],
  [
    'Toestemming vragen om over te nemen',
    'Ask permission to copy',
    'Um Erlaubnis zum Übernehmen bitten',
    'Pedir permiso para copiar'
  ],
  [
    "Savour zet je Word-bestanden, PDF's en kladjes om in één receptenboek, op computer en telefoon, voor je hele keuken.",
    'Savour turns your Word files, PDFs and notes into one recipe book, on computer and phone, for your whole kitchen.',
    'Savour macht aus deinen Word-Dateien, PDFs und Notizen ein Rezeptbuch, auf Computer und Handy, für deine ganze Küche.',
    'Savour convierte tus archivos de Word, PDF y apuntes en un solo libro de recetas, en ordenador y móvil, para toda tu cocina.'
  ],
  [
    'Vragen lukte niet. Probeer het later opnieuw.',
    "Asking didn't work. Please try again later.",
    'Die Anfrage hat nicht geklappt. Versuch es später noch einmal.',
    'No se pudo enviar la petición. Inténtalo más tarde.'
  ],
  [
    'Gevraagd. Zodra de maker toestemming geeft, staat het recept in je recepten.',
    'Asked. As soon as the creator agrees, the recipe will be in your recipes.',
    'Angefragt. Sobald der Ersteller zustimmt, steht das Rezept in deinen Rezepten.',
    'Solicitado. En cuanto el autor lo permita, la receta aparecerá en tus recetas.'
  ],
  [
    'Je hebt al om toestemming gevraagd. De maker heeft nog niet geantwoord.',
    "You have already asked for permission. The creator hasn't answered yet.",
    'Du hast bereits um Erlaubnis gebeten. Der Ersteller hat noch nicht geantwortet.',
    'Ya has pedido permiso. El autor aún no ha respondido.'
  ],
  ['Dit is je eigen recept.', 'This is your own recipe.', 'Das ist dein eigenes Rezept.', 'Esta es tu propia receta.'],
  [
    '^(.+) wil “(.+)” graag overnemen\\.$',
    '$1 would like to copy “$2”.',
    '$1 möchte „$2“ gern übernehmen.',
    '$1 quiere copiar «$2».'
  ],
  [
    'Sta je het toe, dan komt er een eigen kopie bij de ander, om zelf aan te passen. Jouw recept blijft van jou.',
    'If you allow it, they get their own copy to adjust. Your recipe stays yours.',
    'Wenn du zustimmst, bekommt die andere Person eine eigene Kopie zum Anpassen. Dein Rezept bleibt deins.',
    'Si lo permites, la otra persona recibe su propia copia para modificarla. Tu receta sigue siendo tuya.'
  ],
  ['Toestaan', 'Allow', 'Erlauben', 'Permitir'],
  ['Niet toestaan', "Don't allow", 'Nicht erlauben', 'No permitir'],
  [
    'Dat lukte niet. Misschien heeft de ander geen ruimte meer voor recepten.',
    "That didn't work. The other person may have no room left for recipes.",
    'Das hat nicht geklappt. Vielleicht hat die andere Person keinen Platz mehr für Rezepte.',
    'No ha funcionado. Puede que la otra persona no tenga espacio para más recetas.'
  ],
  [
    'Toegestaan: het recept staat nu ook bij de ander.',
    'Allowed: the recipe is now in their recipes too.',
    'Erlaubt: Das Rezept steht jetzt auch bei der anderen Person.',
    'Permitido: la receta ya está también en sus recetas.'
  ],
  ['Niet toegestaan.', 'Not allowed.', 'Nicht erlaubt.', 'No permitido.'],
  // ---- Persoonlijke melding van Savour (2026-12-22) ----
  ['Recepten bekijken', 'View recipes', 'Rezepte ansehen', 'Ver recetas'],
  // ---- Kijk in je e-mail: blijvend scherm na aanmelden en wachtwoord vergeten (2026-12-14) ----
  ['^Opnieuw sturen over (\\d+) s$', 'Send again in $1 s', 'Erneut senden in $1 s', 'Volver a enviar en $1 s']
];
