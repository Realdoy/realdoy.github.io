// Languages for the account page and the builder, the same way as on the home page:
// English is in the page itself, the others come from this list. The choice is kept in localStorage.lang.
(()=>{
// English: [Deutsch, Lëtzebuergesch, Français]
const words={
// Account
"Your workspace · Seek":["Ihr Bereich · Seek","Äre Beräich · Seek","Votre espace · Seek"],
"Your websites":["Ihre Websites","Är Websäiten","Vos sites web"],
"Sign in ↓":["Anmelden ↓","Aloggen ↓","Se connecter ↓"],
"Host an existing site":["Bestehende Website hosten","Eng Websäit hosten, déi Dir schonn hutt","Héberger un site existant"],
"Upload a ZIP or connect a public GitHub repository.":["Laden Sie eine ZIP-Datei hoch oder verbinden Sie ein öffentliches GitHub-Repository.","Luet eng ZIP-Datei erop oder verbannt en ëffentleche GitHub-Repository.","Importez un fichier ZIP ou connectez un dépôt GitHub public."],
"Build a new site":["Neue Website erstellen","Eng nei Websäit erstellen","Créer un nouveau site"],
"Start with a free template and publish from the editor.":["Beginnen Sie mit einer kostenlosen Vorlage und veröffentlichen Sie direkt aus dem Editor.","Fänkt mat enger gratis Virlag un a publizéiert direkt aus dem Editor.","Partez d’un modèle gratuit et publiez depuis l’éditeur."],
"Hosting":["Hosting","Hosting","Hébergement"],
"Saved projects":["Gespeicherte Projekte","Gespäichert Projeten","Projets enregistrés"],
"On this device":["Auf diesem Gerät","Op dësem Apparat","Sur cet appareil"],
"Account":["Konto","Kont","Compte"],
"Checking your account…":["Ihr Konto wird geprüft…","Äre Kont gëtt gepréift…","Vérification de votre compte…"],
"Untitled website":["Website ohne Namen","Websäit ouni Numm","Site sans nom"],
"Remove draft":["Entwurf entfernen","Entworf ewechhuelen","Supprimer le brouillon"],
"Remove this editable draft? A hosted site will stay online.":["Diesen bearbeitbaren Entwurf entfernen? Eine gehostete Website bleibt online.","Dësen Entworf ewechhuelen? Eng gehost Websäit bleift online.","Supprimer ce brouillon modifiable ? Un site hébergé restera en ligne."],
"Could not remove. Refresh and retry.":["Entfernen nicht möglich. Laden Sie die Seite neu und versuchen Sie es noch einmal.","Dat konnt net ewechgeholl ginn. Luet d’Säit nei a probéiert nach eng Kéier.","Suppression impossible. Actualisez la page et réessayez."],
"Local copy · {template}":["Lokale Kopie · {template}","Lokal Kopie · {template}","Copie locale · {template}"],
"Local drafts you save in this browser will appear here.":["Hier erscheinen Entwürfe, die Sie in diesem Browser speichern.","Hei stinn d’Entwërf, déi Dir an dësem Browser späichert.","Les brouillons enregistrés dans ce navigateur apparaîtront ici."],
"Account settings ↓":["Kontoeinstellungen ↓","Kont-Astellungen ↓","Paramètres du compte ↓"],
"Payment card":["Zahlungskarte","Bezuelkaart","Carte de paiement"],
"Verified":["Bestätigt","Bestätegt","Vérifiée"],
"Verify a card to start hosting. No charge for verification.":["Bestätigen Sie eine Karte, um mit dem Hosting zu beginnen. Die Prüfung kostet nichts.","Bestätegt eng Kaart, fir mam Hosting unzefänken. D’Iwwerpréiwung kascht näischt.","Vérifiez une carte pour commencer l’hébergement. La vérification est gratuite."],
"Change card":["Karte ändern","Kaart änneren","Changer de carte"],
"Verify card":["Karte bestätigen","Kaart bestätegen","Vérifier la carte"],
"Sign-in & settings":["Anmeldung & Einstellungen","Login & Astellungen","Connexion et paramètres"],
"Draft":["Entwurf","Entworf","Brouillon"],
"Choose Save in the editor to keep a project here.":["Wählen Sie im Editor „Speichern“, um ein Projekt hier abzulegen.","Wielt am Editor „Späicheren“, fir e Projet hei ze halen.","Choisissez « Enregistrer » dans l’éditeur pour conserver un projet ici."],
"See hosting & payments →":["Hosting & Zahlungen ansehen →","Hosting & Bezuelunge kucken →","Voir l’hébergement et les paiements →"],
"Get 48 hours free after approval. Then choose your months from €9/month. No automatic renewal.":["Nach der Freigabe 48 Stunden gratis. Danach wählen Sie Ihre Monate ab 9 € im Monat. Keine automatische Verlängerung.","Nom Accord 48 Stonne gratis. Duerno wielt Dir Är Méint ab 9 € de Mount. Keng automatesch Verlängerung.","48 h offertes après validation. Choisissez ensuite vos mois, dès 9 € par mois. Aucun renouvellement automatique."],
"In review":["In Prüfung","Gëtt gepréift","En cours de validation"],
"Awaiting upload":["Wartet auf Upload","Waart op den Upload","En attente de fichiers"],
"Paid":["Bezahlt","Bezuelt","Payé"],
"Free trial":["Gratis-Test","Gratis Test","Essai gratuit"],
"Offline":["Offline","Offline","Hors ligne"],
"Expired":["Abgelaufen","Ofgelaf","Expiré"],
"Declined":["Abgelehnt","Refuséiert","Refusé"],
"Extend hosting":["Hosting verlängern","Hosting verlängeren","Prolonger l’hébergement"],
"Buy hosting":["Hosting kaufen","Hosting kafen","Acheter l’hébergement"],
"Manage":["Verwalten","Geréieren","Gérer"],
"Sign in":["Anmelden","Aloggen","Se connecter"],
"Open your projects on any device and manage hosting.":["Öffnen Sie Ihre Projekte auf jedem Gerät und verwalten Sie Ihr Hosting.","Maacht Är Projeten op all Apparat op a geréiert Ären Hosting.","Ouvrez vos projets sur tous vos appareils et gérez votre hébergement."],
"Continue with {name}":["Weiter mit {name}","Weider mat {name}","Continuer avec {name}"],
"Continue with email":["Weiter mit E-Mail","Weider mat E-Mail","Continuer par e-mail"],
"Account connection unavailable.":["Die Verbindung zum Konto ist gerade nicht möglich.","D’Verbindung mam Kont ass grad net méiglech.","Connexion au compte indisponible."],
"Open hosting":["Hosting öffnen","Hosting opmaachen","Ouvrir l’hébergement"],
// Kinds of business
"Restaurant":["Restaurant","Restaurant","Restaurant"],
"Barber":["Barbier","Barbier","Barbier"],
"Garage":["Autowerkstatt","Garage","Garage"],
"Construction":["Bau","Bau","Construction"],
"Florist":["Florist","Florist","Fleuriste"],
"Fitness studio":["Fitnessstudio","Fitnessstudio","Salle de sport"],
// Builder
"Free website builder · Seek":["Kostenloser Website-Baukasten · Seek","Gratis Websäitebaukasten · Seek","Créateur de site gratuit · Seek"],
"Site editor":["Website-Editor","Websäiten-Editor","Éditeur de site"],
"Undo":["Rückgängig","Réckgängeg","Annuler"],
"Redo":["Wiederholen","Widderhuelen","Rétablir"],
"Preview":["Vorschau","Virschau","Aperçu"],
"Edit":["Bearbeiten","Änneren","Modifier"],
"Save":["Speichern","Späicheren","Enregistrer"],
"Export ZIP":["ZIP exportieren","ZIP exportéieren","Exporter en ZIP"],
"Publish ↗":["Veröffentlichen ↗","Publizéieren ↗","Publier ↗"],
"Template":["Vorlage","Virlag","Modèle"],
"Text":["Text","Text","Texte"],
"Design":["Design","Design","Design"],
"Services":["Angebot","Offer","Services"],
"Contact":["Kontakt","Kontakt","Contact"],
"Extras":["Extras","Extraen","Extras"],
"Business & headline":["Betrieb & Überschrift","Betrib & Iwwerschrëft","Entreprise et titre"],
"First impression":["Der erste Eindruck","Den éischten Androck","Première impression"],
"Business name":["Name des Betriebs","Numm vum Betrib","Nom de l’entreprise"],
"Location or tagline":["Ort oder Slogan","Uert oder Slogan","Lieu ou slogan"],
"Headline":["Überschrift","Iwwerschrëft","Titre"],
"Introduction":["Einleitung","Aleedung","Introduction"],
"Website language":["Sprache der Website","Sprooch vun der Websäit","Langue du site"],
"Colors, type & photo":["Farben, Schrift & Foto","Faarwen, Schrëft & Foto","Couleurs, police et photo"],
"Look & feel":["Aussehen","Ausgesinn","Apparence"],
"Layout":["Aufbau","Opbau","Mise en page"],
"Original split":["Zweispaltig","Zwou Kolonnen","Deux colonnes"],
"Flip sides":["Seiten getauscht","Säite getosch","Côtés inversés"],
"Big headline":["Große Überschrift","Grouss Iwwerschrëft","Grand titre"],
"Centered cover":["Zentriert","Zentréiert","Centrée"],
"Type only":["Nur Text","Nëmmen Text","Texte seul"],
"Headline size":["Größe der Überschrift","Gréisst vun der Iwwerschrëft","Taille du titre"],
"Balanced":["Ausgewogen","Equilibréiert","Équilibrée"],
"Compact":["Kompakt","Kompakt","Compacte"],
"Oversized":["Sehr groß","Ganz grouss","Très grande"],
"Image corners":["Bildecken","Bildecker","Coins de l’image"],
"Soft":["Abgerundet","Ofgeronnt","Arrondis"],
"Square":["Eckig","Eckeg","Carrés"],
"Arch":["Bogen","Bou","Arche"],
"Oval":["Oval","Oval","Ovale"],
"Button style":["Form der Buttons","Form vun de Knäppercher","Style des boutons"],
"Pill":["Rund","Ronn","Arrondi"],
"Square button":["Eckig","Eckeg","Carré"],
"Outline":["Nur Rand","Nëmme Rand","Contour"],
"Background":["Hintergrund","Hannergrond","Arrière-plan"],
"Heading style":["Stil der Überschriften","Stil vun den Iwwerschrëften","Style des titres"],
"Classic":["Klassisch","Klassesch","Classique"],
"Simple":["Schlicht","Einfach","Simple"],
"Bold":["Kräftig","Fett","Gras"],
"Replace illustration":["Illustration ersetzen","Illustratioun ersetzen","Remplacer l’illustration"],
"Use original illustration":["Ursprüngliche Illustration verwenden","Déi ursprénglech Illustratioun huelen","Remettre l’illustration d’origine"],
"Image description":["Bildbeschreibung","Beschreiwung vum Bild","Description de l’image"],
"Services & prices":["Angebot & Preise","Offer & Präisser","Services et prix"],
"Display as":["Anzeigen als","Uweisen als","Afficher sous forme de"],
"Accordion":["Liste zum Aufklappen","Lëscht fir opzeklappen","Liste dépliante"],
"Open cards":["Offene Karten","Oppe Kaarten","Cartes ouvertes"],
"Hidden":["Ausgeblendet","Verstoppt","Masqué"],
"Section and button text":["Text für Abschnitt und Button","Text fir den Abschnitt an de Knäppchen","Texte de la section et du bouton"],
"+ Add item":["+ Eintrag hinzufügen","+ Eppes derbäisetzen","+ Ajouter un élément"],
"Item":["Eintrag","Element","Élément"],
"Description or price":["Beschreibung oder Preis","Beschreiwung oder Präis","Description ou prix"],
"Remove item":["Eintrag entfernen","Element ewechhuelen","Supprimer l’élément"],
"Move up":["Nach oben","No uewen","Monter"],
"Move down":["Nach unten","No ënnen","Descendre"],
"Public contact details":["Öffentliche Kontaktdaten","Ëffentlech Kontaktdonnéeën","Coordonnées publiques"],
"These are visible to everyone on your website.":["Diese Angaben sieht jeder auf Ihrer Website.","Dës Informatioune gesäit jiddereen op Ärer Websäit.","Ces informations sont visibles par tous sur votre site."],
"Phone":["Telefon","Telefon","Téléphone"],
"Email":["E-Mail","E-Mail","E-mail"],
"Hours or address":["Öffnungszeiten oder Adresse","Ëffnungszäiten oder Adress","Horaires ou adresse"],
"More sections":["Weitere Abschnitte","Méi Abschnitter","Autres sections"],
"Extra sections":["Zusätzliche Abschnitte","Zousätzlech Abschnitter","Sections supplémentaires"],
"Blank sections stay hidden.":["Leere Abschnitte bleiben ausgeblendet.","Eidel Abschnitter bleiwe verstoppt.","Les sections vides restent masquées."],
"Second button label":["Text des zweiten Buttons","Text vum zweete Knäppchen","Texte du second bouton"],
"Book an appointment":["Termin vereinbaren","Rendez-vous huelen","Prendre rendez-vous"],
"Button link":["Link des Buttons","Link vum Knäppchen","Lien du bouton"],
"About section title":["Titel für „Über uns“","Titel fir „Iwwer eis“","Titre de la section « À propos »"],
"About your business":["Über Ihren Betrieb","Iwwer Äre Betrib","À propos de votre entreprise"],
"Section order":["Reihenfolge der Abschnitte","Reiefolleg vun den Abschnitter","Ordre des sections"],
"About first":["„Über uns“ zuerst","„Iwwer eis“ fir d’éischt","« À propos » d’abord"],
"Services first":["Angebot zuerst","Offer fir d’éischt","Services d’abord"],
"Customer quote":["Kundenstimme","Zitat vun engem Client","Témoignage client"],
"Quote by":["Von wem","Vu wiem","Auteur du témoignage"],
"Reset this template":["Diese Vorlage zurücksetzen","Dës Virlag zerécksetzen","Réinitialiser ce modèle"],
"Desktop":["Computer","Computer","Ordinateur"],
"Phone view":["Handy","Handy","Téléphone"],
"Click a headline, introduction or image in the preview to edit it.":["Klicken Sie in der Vorschau auf eine Überschrift, die Einleitung oder ein Bild, um es zu bearbeiten.","Klickt an der Virschau op eng Iwwerschrëft, d’Aleedung oder e Bild, fir et z’änneren.","Cliquez sur un titre, l’introduction ou une image dans l’aperçu pour les modifier."],
"Edit heading":["Überschrift bearbeiten","Iwwerschrëft änneren","Modifier le titre"],
"Edit name":["Namen bearbeiten","Numm änneren","Modifier le nom"],
"Edit location":["Ort bearbeiten","Uert änneren","Modifier le lieu"],
"Edit alt":["Bild bearbeiten","Bild änneren","Modifier l’image"],
"Edit action":["Titel des Abschnitts bearbeiten","Titel vum Abschnitt änneren","Modifier le titre de la section"],
"Edit hours":["Öffnungszeiten bearbeiten","Ëffnungszäiten änneren","Modifier les horaires"],
"Edit intro":["Einleitung bearbeiten","Aleedung änneren","Modifier l’introduction"],
"Good text contrast":["Text ist gut lesbar","Den Text ass gutt ze liesen","Bon contraste du texte"],
"Try stronger contrast":["Mehr Kontrast wäre besser","Méi Kontrast wier besser","Essayez un contraste plus fort"],
"Unsaved changes":["Nicht gespeicherte Änderungen","Net gespäichert Ännerungen","Modifications non enregistrées"],
"Changes in this tab · Save to keep":["Änderungen nur in diesem Tab · Zum Behalten speichern","Ännerungen nëmmen an dësem Tab · Späichert, fir se ze halen","Modifications dans cet onglet · Enregistrez pour les garder"],
"Storage full or unavailable. Download your ZIP before leaving.":["Speicher voll oder nicht verfügbar. Laden Sie Ihr ZIP herunter, bevor Sie gehen.","Späicher voll oder net disponibel. Luet Ären ZIP erof, ier Dir gitt.","Stockage plein ou indisponible. Téléchargez votre ZIP avant de quitter la page."],
"Draft restored · Save to keep changes":["Entwurf wiederhergestellt · Zum Behalten speichern","Entworf erëm do · Späichert, fir d’Ännerungen ze halen","Brouillon restauré · Enregistrez pour garder les modifications"],
"Sample content · edit to get started":["Beispielinhalt · Einfach bearbeiten und loslegen","Beispillinhalt · Ännert en, fir unzefänken","Contenu d’exemple · modifiez-le pour commencer"],
"Discard edits to this template and restore its sample content?":["Änderungen an dieser Vorlage verwerfen und den Beispielinhalt wiederherstellen?","D’Ännerungen un dëser Virlag verwerfen an de Beispillinhalt erëmhuelen?","Abandonner les modifications de ce modèle et rétablir son contenu d’exemple ?"],
"Choose a JPEG, PNG or WebP under 10 MB.":["Wählen Sie ein JPEG, PNG oder WebP unter 10 MB.","Wielt e JPEG, PNG oder WebP ënner 10 MB.","Choisissez une image JPEG, PNG ou WebP de moins de 10 Mo."],
"Wait for the photo to finish loading.":["Warten Sie, bis das Foto geladen ist.","Waart, bis d’Foto gelueden ass.","Attendez la fin du chargement de la photo."],
"Choose different text and background colors.":["Wählen Sie unterschiedliche Farben für Text und Hintergrund.","Wielt verschidde Faarwe fir den Text an den Hannergrond.","Choisissez des couleurs différentes pour le texte et l’arrière-plan."],
"Sign in to your hosting account first.":["Melden Sie sich zuerst in Ihrem Hosting-Konto an.","Loggt Iech fir d’éischt an Ären Hosting-Kont an.","Connectez-vous d’abord à votre compte d’hébergement."],
"Account services are unavailable.":["Die Kontodienste sind gerade nicht erreichbar.","D’Kont-Servicer sinn grad net disponibel.","Les services de compte sont indisponibles."],
"A newer version exists. Reopen it from Account before making changes.":["Es gibt eine neuere Version. Öffnen Sie sie über „Konto“, bevor Sie etwas ändern.","Et gëtt eng méi nei Versioun. Maacht se iwwer „Kont“ op, ier Dir eppes ännert.","Une version plus récente existe. Rouvrez-la depuis « Compte » avant toute modification."],
"Verify your card in Account first.":["Bestätigen Sie zuerst Ihre Karte unter „Konto“.","Bestätegt fir d’éischt Är Kaart ënner „Kont“.","Vérifiez d’abord votre carte dans « Compte »."],
"This project is too large. Try a smaller photo.":["Dieses Projekt ist zu groß. Versuchen Sie es mit einem kleineren Foto.","Dëse Projet ass ze grouss. Probéiert et mat enger méi klenger Foto.","Ce projet est trop volumineux. Essayez une photo plus petite."],
"Storage limit reached. Remove an unused draft or contact support.":["Speicherlimit erreicht. Entfernen Sie einen unbenutzten Entwurf oder kontaktieren Sie den Support.","De Späicher ass voll. Huelt en onbenotzten Entworf ewech oder kontaktéiert de Support.","Limite de stockage atteinte. Supprimez un brouillon inutilisé ou contactez l’assistance."],
"This project is unavailable. Check your account.":["Dieses Projekt ist nicht verfügbar. Prüfen Sie Ihr Konto.","Dëse Projet ass net disponibel. Kuckt an Ärem Kont no.","Ce projet est indisponible. Vérifiez votre compte."],
"Too many submissions. Try again later.":["Zu viele Einsendungen. Versuchen Sie es später noch einmal.","Ze vill Demanden. Probéiert méi spéit nach eng Kéier.","Trop d’envois. Réessayez plus tard."],
"Check your business name and contact details.":["Prüfen Sie den Namen Ihres Betriebs und die Kontaktdaten.","Kuckt den Numm vun Ärem Betrib an d’Kontaktdonnéeën no.","Vérifiez le nom de votre entreprise et vos coordonnées."],
"Choose 3–32 letters or numbers with single hyphens.":["Wählen Sie 3 bis 32 Buchstaben oder Zahlen, dazwischen nur einzelne Bindestriche.","Wielt 3 bis 32 Buschtawen oder Zuelen, dertëscht nëmmen eenzel Bindestrécher.","Choisissez 3 à 32 lettres ou chiffres, séparés par des tirets simples."],
"That address is taken. Try another.":["Diese Adresse ist vergeben. Versuchen Sie eine andere.","Dës Adress ass scho geholl. Probéiert eng aner.","Cette adresse est déjà prise. Essayez-en une autre."],
"This site is offline. Check its status in Account.":["Diese Website ist offline. Prüfen Sie ihren Status unter „Konto“.","Dës Websäit ass offline. Kuckt de Status ënner „Kont“ no.","Ce site est hors ligne. Vérifiez son statut dans « Compte »."],
"Could not reach your account. Please try again.":["Ihr Konto ist nicht erreichbar. Bitte versuchen Sie es noch einmal.","Äre Kont konnt net erreecht ginn. Probéiert w.e.g. nach eng Kéier.","Impossible d’accéder à votre compte. Veuillez réessayer."],
"Saving…":["Wird gespeichert…","Gëtt gespäichert…","Enregistrement…"],
"Saved to Account":["Im Konto gespeichert","Am Kont gespäichert","Enregistré dans le compte"],
"Saved on this device.":["Auf diesem Gerät gespeichert.","Op dësem Apparat gespäichert.","Enregistré sur cet appareil."],
"Device storage full.":["Der Speicher dieses Geräts ist voll.","De Späicher vun dësem Apparat ass voll.","Le stockage de l’appareil est plein."],
"Sign in to sync.":["Zum Synchronisieren anmelden.","Loggt Iech an, fir ze synchroniséieren.","Connectez-vous pour synchroniser."],
"Opened from Account":["Aus dem Konto geöffnet","Aus dem Kont opgemaach","Ouvert depuis le compte"],
"ZIP ready. Keep a copy of your website.":["ZIP fertig. Behalten Sie eine Kopie Ihrer Website.","ZIP fäerdeg. Haalt eng Kopie vun Ärer Websäit.","ZIP prêt. Gardez une copie de votre site."],
// Publishing
"Close":["Schließen","Zoumaachen","Fermer"],
"Publish your website":["Ihre Website veröffentlichen","Är Websäit publizéieren","Publier votre site"],
"Sign in ↗":["Anmelden ↗","Aloggen ↗","Se connecter ↗"],
"Website address":["Adresse der Website","Adress vun der Websäit","Adresse du site"],
"I have the right to publish this content.":["Ich darf diese Inhalte veröffentlichen.","Ech hunn d’Recht, dësen Inhalt ze publizéieren.","J’ai le droit de publier ce contenu."],
"Submit for review":["Zur Prüfung einreichen","Fir d’Iwwerpréiwung areechen","Envoyer pour validation"],
"Submit update":["Aktualisierung einreichen","Aktualiséierung areechen","Envoyer la mise à jour"],
"After the trial · calculate hosting from €9/month":["Nach dem Test · Hosting ab 9 € im Monat berechnen","Nom Test · Hosting ab 9 € de Mount berechnen","Après l’essai · calculer l’hébergement dès 9 € par mois"],
"Verify your card before publishing. Your trial is free and does not renew automatically.":["Bestätigen Sie vor dem Veröffentlichen Ihre Karte. Der Test ist kostenlos und verlängert sich nicht automatisch.","Bestätegt Är Kaart, ier Dir publizéiert. Den Test ass gratis a verlängert sech net automatesch.","Vérifiez votre carte avant de publier. L’essai est gratuit et ne se renouvelle pas automatiquement."],
"Verify card ↗":["Karte bestätigen ↗","Kaart bestätegen ↗","Vérifier la carte ↗"],
"Your current version stays online during review.":["Ihre aktuelle Version bleibt während der Prüfung online.","Är aktuell Versioun bleift während der Iwwerpréiwung online.","Votre version actuelle reste en ligne pendant la validation."],
"Your 48 free hours start after approval. No automatic charge.":["Ihre 48 Gratis-Stunden beginnen nach der Freigabe. Es wird nichts automatisch abgebucht.","Är 48 gratis Stonne fänken nom Accord un. Et gëtt näischt automatesch ofgebucht.","Vos 48 h offertes commencent après validation. Aucun prélèvement automatique."],
"Sign in to publish, then come back to this tab.":["Melden Sie sich zum Veröffentlichen an und kommen Sie dann in diesen Tab zurück.","Loggt Iech an, fir ze publizéieren, a kommt dann an dësen Tab zeréck.","Connectez-vous pour publier, puis revenez à cet onglet."],
"Publishing is waiting for Seek Hosting setup. You can still save this draft on your device.":["Das Veröffentlichen wartet noch auf die Einrichtung von Seek Hosting. Sie können diesen Entwurf trotzdem auf Ihrem Gerät speichern.","D’Publizéiere waart nach op d’Ariichte vu Seek Hosting. Dir kënnt dësen Entworf trotzdeem op Ärem Apparat späicheren.","La publication attend la configuration de Seek Hosting. Vous pouvez tout de même enregistrer ce brouillon sur votre appareil."],
"Saving your project…":["Ihr Projekt wird gespeichert…","Äre Projet gëtt gespäichert…","Enregistrement de votre projet…"],
"Sending your site for review…":["Ihre Website wird zur Prüfung gesendet…","Är Websäit gëtt fir d’Iwwerpréiwung geschéckt…","Envoi de votre site pour validation…"],
"{site} is in review. Once approved, open Account to buy hosting.":["{site} wird geprüft. Nach der Freigabe können Sie unter „Konto“ Hosting kaufen.","{site} gëtt gepréift. Nom Accord kënnt Dir ënner „Kont“ Hosting kafen.","{site} est en cours de validation. Une fois le site validé, ouvrez « Compte » pour acheter l’hébergement."],
"View websites →":["Websites ansehen →","Websäite kucken →","Voir les sites →"],
"Saved to Account · In review":["Im Konto gespeichert · In Prüfung","Am Kont gespäichert · Gëtt gepréift","Enregistré dans le compte · En cours de validation"]
}
const names={en:'EN',de:'DE',fr:'FR',lb:'LB'}
const root=document.documentElement,title=document.title
const first=new WeakMap(),texts=new WeakMap(),later=[]
let lang='en'
// {name} in a text is filled from values. A value can be a function, so that it follows the language too.
const T=(s,values={})=>{
 const text=lang==='en'?s:words[s]?.[{de:0,lb:1,fr:2}[lang]]??s
 return text.replace(/\{(\w+)\}/g,(all,k)=>k in values?(typeof values[k]==='function'?values[k]():values[k]):all)
}
// Text written in the HTML. data-say names another entry where one English word needs two translations.
function say(box){
 const walk=document.createTreeWalker(box,NodeFilter.SHOW_TEXT,n=>n.parentElement.closest('[data-keep],[data-put],script,style')?2:1)
 for(let n;n=walk.nextNode();){
  if(!first.has(n))first.set(n,n.data)
  const s=first.get(n),k=s.replace(/\s+/g,' ').trim()
  if(k)n.data=s.replace(s.trim(),()=>lang==='en'?k:T(n.parentElement.dataset.say||k))
 }
 for(const e of box.querySelectorAll('[placeholder],[aria-label],[title]'))for(const a of ['placeholder','aria-label','title'])if(e.hasAttribute(a)&&!e.closest('[data-keep]')){
  const k='en-'+a;e.setAttribute(k,e.getAttribute(k)??e.getAttribute(a));e.setAttribute(a,T(e.getAttribute(k)))
 }
}
// Text written by a script. It is written again when the language changes.
function put(e,s,values){e.dataset.put='';texts.set(e,[s,values]);e.textContent=T(s,values)}
function speak(l,keep){
 lang=Object.hasOwn(names,l)?l:'en'
 root.lang=lang;document.title=T(title)
 say(document.body)
 for(const e of document.querySelectorAll('[data-put]'))e.textContent=T(...texts.get(e))
 for(const a of document.querySelectorAll('a[href^="https://host.seek.lu/"]')){const u=new URL(a.href);u.searchParams.set('lang',lang);a.href=u}
 later.forEach(f=>f())
 if(!keep)return
 try{localStorage.lang=lang}catch{}
 // A ?lang= in the address would win over the choice after a reload
 const u=new URL(location.href)
 if(u.searchParams.has('lang')){u.searchParams.delete('lang');history.replaceState(history.state,'',u)}
}
// Luxembourgish dates and numbers are missing in most browsers, the German ones look the same
const date=seconds=>new Date(seconds*1000).toLocaleDateString(lang==='lb'?'de':lang)
window.seekLanguage={T,put,say,speak,later,names,date,get lang(){return lang}}
let kept;try{kept=localStorage.lang}catch{}
speak(new URLSearchParams(location.search).get('lang')||kept)
})()
