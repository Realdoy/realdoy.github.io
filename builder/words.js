// The editor and the templates page in four languages. English is the key, then [Deutsch, Lëtzebuergesch, Français].
(()=>{
const words={
// Choosing a design
"Website editor with 42 templates | Seek":["Website-Editor mit 42 Vorlagen | Seek", "Websäiten-Editor mat 42 Virlagen | Seek", "Éditeur de site avec 42 modèles | Seek"],
"Pick a design.":["Suchen Sie ein Design aus.","Sicht Iech en Design eraus.","Choisissez un design."],
"Type your name and see it in all of them. You can change everything later, the design too.":["Tippen Sie Ihren Namen ein und sehen Sie ihn in allen Vorlagen. Sie können später alles ändern, auch das Design.", "Tippt Ären Numm an a kuckt en an alle Virlagen. Dir kënnt spéider alles änneren, och den Design.", "Tapez votre nom et voyez-le dans tous les modèles. Vous pourrez tout changer plus tard, même le design."],
"What is your business called?":["Wie heißt Ihr Betrieb?","Wéi heescht Äre Betrib?","Comment s’appelle votre entreprise ?"],
"Your business":["Ihr Betrieb","Äre Betrib","Votre entreprise"],
"Carry on with":["Weiterarbeiten an","Weiderschaffen un","Reprendre"],
"On this device":["Auf diesem Gerät","Op dësem Apparat","Sur cet appareil"],
"In your account":["In Ihrem Konto","An Ärem Kont","Dans votre compte"],
"Delete":["Löschen","Läschen","Supprimer"],
"Delete this draft from this device?":["Diesen Entwurf von diesem Gerät löschen?","Dësen Entworf vun dësem Apparat läschen?","Supprimer ce brouillon de cet appareil ?"],
"Edit this design":["Dieses Design bearbeiten","Dësen Design änneren","Modifier ce design"],
"You already have six drafts on this device. Delete one or save one to your account.":["Sie haben schon sechs Entwürfe auf diesem Gerät. Löschen Sie einen oder speichern Sie einen im Konto.","Dir hutt schonn sechs Entwërf op dësem Apparat. Läscht een oder späichert een am Kont.","Vous avez déjà six brouillons sur cet appareil. Supprimez-en un ou enregistrez-en un dans votre compte."],
// Bar
"Show all 42 designs":["Alle 42 Designs zeigen","All 42 Designe weisen","Voir les 42 designs"],
"Services and advice":["Dienste und Beratung","Servicer a Berodung","Services et conseil"],"All":["Alle","All","Tous"],"Food and drink":["Essen und Trinken","Iessen an Drénken","Restauration"],"Trades":["Handwerk","Handwierk","Artisans"],"Beauty, health, sport":["Schönheit, Gesundheit, Sport","Schéinheet, Gesondheet, Sport","Beauté, santé, sport"],"Shops":["Läden","Geschäfter","Boutiques"],
"The ZIP comes with {plan}. Put your website online here and pay for {plan} in your account. Then you can download it.":["Das ZIP gehört zu {plan}. Stellen Sie Ihre Website hier online und bezahlen Sie {plan} in Ihrem Konto. Dann können Sie es herunterladen.","Den ZIP gehéiert zu {plan}. Stellt Är Websäit hei online a bezuelt {plan} an Ärem Kont. Da kënnt Dir en eroflueden.","Le ZIP est inclus dans {plan}. Mettez votre site en ligne ici et payez {plan} dans votre compte. Vous pourrez alors le télécharger."],
"Sign in first. The ZIP comes with {plan}.":["Melden Sie sich zuerst an. Das ZIP gehört zu {plan}.","Mellt Iech als éischt un. Den ZIP gehéiert zu {plan}.","Connectez-vous d’abord. Le ZIP est inclus dans {plan}."],
"All designs":["Alle Designs","All Designen","Tous les designs"],
"Undo":["Rückgängig","Réckgängeg","Annuler"],"Redo":["Wiederholen","Widderhuelen","Rétablir"],
"Computer":["Computer","Computer","Ordinateur"],"Phone":["Handy","Handy","Téléphone"],
"Look":["Ansehen","Kucken","Voir"],"Edit":["Bearbeiten","Änneren","Modifier"],
"Example text. Click any text on the page to change it.":["Beispieltext. Klicken Sie auf einen Text in der Seite, um ihn zu ändern.","Beispilltext. Klickt op en Text op der Säit, fir en z’änneren.","Texte d’exemple. Cliquez sur un texte de la page pour le modifier."],
"Example text":["Beispieltext","Beispilltext","Texte d’exemple"],
"Saved on this device":["Auf diesem Gerät gespeichert","Op dësem Apparat gespäichert","Enregistré sur cet appareil"],
"Saved to your account":["In Ihrem Konto gespeichert","An Ärem Kont gespäichert","Enregistré dans votre compte"],
"Saving…":["Wird gespeichert…","Gëtt gespäichert…","Enregistrement…"],
"The storage of this device is full. Download your website before you leave.":["Der Speicher dieses Geräts ist voll. Laden Sie Ihre Website herunter, bevor Sie gehen.","De Späicher vun dësem Apparat ass voll. Luet Är Websäit erof, ier Dir gitt.","Le stockage de cet appareil est plein. Téléchargez votre site avant de quitter la page."],
// Steps
"Design":["Design","Design","Design"],"Text":["Text","Text","Texte"],"Services":["Angebot","Offer","Offre"],"Contact":["Kontakt","Kontakt","Contact"],"Go online":["Online","Online","En ligne"],
"Next: {step}":["Weiter: {step}","Weider: {step}","Suite : {step}"],
"Your design.":["Ihr Design.","Ären Design.","Votre design."],
"Your text stays when you change the design.":["Ihr Text bleibt, wenn Sie das Design wechseln.","Ären Text bleift, wann Dir den Design wiesselt.","Votre texte reste quand vous changez de design."],
"Colours":["Farben","Faarwen","Couleurs"],"Background":["Hintergrund","Hannergrond","Fond"],"Writing":["Schrift","Schrëft","Écriture"],"Accent":["Akzent","Akzent","Accent"],
"This text is hard to read on this background.":["Dieser Text ist auf dem Hintergrund schwer zu lesen.","Dësen Text ass op deem Hannergrond schwéier ze liesen.","Ce texte est difficile à lire sur ce fond."],
"Big photo":["Großes Foto","Grouss Foto","Grande photo"],"Choose a photo":["Foto auswählen","Foto eraussichen","Choisir une photo"],"Remove my photo":["Mein Foto entfernen","Meng Foto ewechhuelen","Retirer ma photo"],
"What is in the photo?":["Was ist auf dem Foto?","Wat ass op der Foto?","Que voit-on sur la photo ?"],
"More photos":["Weitere Fotos","Méi Fotoen","Autres photos"],"Add photos":["Fotos hinzufügen","Fotoen derbäisetzen","Ajouter des photos"],"Up to six. They get their own section.":["Bis zu sechs. Sie bekommen einen eigenen Abschnitt.","Bis zu sechs. Si kréien hiren eegenen Deel.","Jusqu’à six. Elles ont leur propre section."],
"Remove photo {n}":["Foto {n} entfernen","Foto {n} ewechhuelen","Retirer la photo {n}"],
"Change photo":["Foto ändern","Foto änneren","Changer la photo"],
"Your earlier design":["Ihr bisheriges Design","Äre bisheregen Design","Votre ancien design"],
"Your words.":["Ihre Texte.","Är Texter.","Vos textes."],
"You can also click any text on the page.":["Sie können auch direkt auf einen Text in der Seite klicken.","Dir kënnt och direkt op en Text op der Säit klicken.","Vous pouvez aussi cliquer sur un texte de la page."],
"Name of your business":["Name Ihres Betriebs","Numm vun Ärem Betrib","Nom de votre entreprise"],
"What you do and where":["Was Sie machen und wo","Wat Dir maacht a wou","Ce que vous faites et où"],
"Headline":["Überschrift","Iwwerschrëft","Titre"],
"One or two sentences about you":["Ein oder zwei Sätze über Sie","Een oder zwee Sätz iwwer Iech","Une ou deux phrases sur vous"],
"Second headline":["Zweite Überschrift","Zweet Iwwerschrëft","Deuxième titre"],
"Tell a bit more":["Erzählen Sie etwas mehr","Erzielt e bësse méi","Racontez-en un peu plus"],
"What a customer said (optional)":["Was ein Kunde gesagt hat (freiwillig)","Wat e Client gesot huet (fräiwëlleg)","Ce qu’a dit un client (facultatif)"],
"Who said it":["Wer es gesagt hat","Wien et gesot huet","Qui l’a dit"],
"Language of your website":["Sprache Ihrer Website","Sprooch vun Ärer Websäit","Langue de votre site"],
"What you offer.":["Ihr Angebot.","Ären Offer.","Votre offre."],
"Title of the list":["Titel der Liste","Titel vun der Lëscht","Titre de la liste"],
"Name":["Name","Numm","Nom"],"Price":["Preis","Präis","Prix"],"Short description":["Kurze Beschreibung","Kuerz Beschreiwung","Courte description"],
"Add another":["Noch etwas hinzufügen","Nach eppes derbäisetzen","Ajouter"],"Move up":["Nach oben","No uewen","Monter"],"Move down":["Nach unten","No ënnen","Descendre"],"Remove":["Entfernen","Ewechhuelen","Retirer"],
"How to reach you.":["So erreicht man Sie.","Esou erreecht een Iech.","Pour vous joindre."],
"Everyone can see this on your website. Leave out what you don’t want to show.":["Das sieht jeder auf Ihrer Website. Lassen Sie weg, was Sie nicht zeigen möchten.","Dat gesäit jiddereen op Ärer Websäit. Loosst ewech, wat Dir net wëllt weisen.","Tout le monde verra ceci sur votre site. Laissez vide ce que vous ne voulez pas montrer."],
"Phone number":["Telefonnummer","Telefonsnummer","Téléphone"],"Email":["E-Mail","E-Mail","E-mail"],"Address":["Adresse","Adress","Adresse"],"Opening hours":["Öffnungszeiten","Ëffnungszäiten","Horaires"],
"A button to another page (optional)":["Ein Button zu einer anderen Seite (freiwillig)","E Knäppchen op eng aner Säit (fräiwëlleg)","Un bouton vers une autre page (facultatif)"],
"Book a table":["Tisch reservieren","Dësch reservéieren","Réserver une table"],"Text on the button":["Text auf dem Button","Text um Knäppchen","Texte du bouton"],"Link, starting with https://":["Link, beginnt mit https://","Link, fänkt mat https:// un","Lien, commence par https://"],
// Earlier design
"Layout":["Aufbau","Opbau","Mise en page"],"Original split":["Zweispaltig","Zwou Kolonnen","Deux colonnes"],"Flip sides":["Seiten getauscht","Säite getosch","Côtés inversés"],"Big headline":["Große Überschrift","Grouss Iwwerschrëft","Grand titre"],"Centered cover":["Zentriert","Zentréiert","Centrée"],"Type only":["Nur Text","Nëmmen Text","Texte seul"],
"Headline size":["Größe der Überschrift","Gréisst vun der Iwwerschrëft","Taille du titre"],"Balanced":["Ausgewogen","Equilibréiert","Équilibrée"],"Compact":["Kompakt","Kompakt","Compacte"],"Oversized":["Sehr groß","Ganz grouss","Très grande"],
"Heading style":["Stil der Überschriften","Stil vun den Iwwerschrëften","Style des titres"],"Classic":["Klassisch","Klassesch","Classique"],"Simple":["Schlicht","Einfach","Simple"],"Bold":["Kräftig","Fett","Gras"],
"Image corners":["Bildecken","Bildecker","Coins de l’image"],"Soft":["Abgerundet","Ofgeronnt","Arrondis"],"Square":["Eckig","Eckeg","Carrés"],"Arch":["Bogen","Bou","Arche"],"Oval":["Oval","Oval","Ovale"],
"Button style":["Form der Buttons","Form vun de Knäppercher","Style des boutons"],"Pill":["Rund","Ronn","Arrondi"],"Outline":["Nur Rand","Nëmme Rand","Contour"],
"Show services as":["Angebot anzeigen als","Offer uweisen als","Afficher l’offre"],"List that opens":["Liste zum Aufklappen","Lëscht fir opzeklappen","Liste dépliante"],"Open cards":["Offene Karten","Oppe Kaarten","Cartes ouvertes"],"Hidden":["Ausgeblendet","Verstoppt","Masquée"],
"Section order":["Reihenfolge der Abschnitte","Reiefolleg vun den Abschnitter","Ordre des sections"],"Second headline first":["Zweite Überschrift zuerst","Zweet Iwwerschrëft fir d’éischt","Deuxième titre d’abord"],"Services first":["Angebot zuerst","Offer fir d’éischt","Offre d’abord"],
// Going online
"Put it online.":["Online stellen.","Online setzen.","Mettre en ligne."],
"Still example text":["Noch Beispieltext","Nach Beispilltext","Encore du texte d’exemple"],
"Everything is yours. Ready to go.":["Alles ist von Ihnen. Es kann losgehen.","Alles ass vun Iech. Et kann lassgoen.","Tout est à vous. C’est prêt."],
"The name of your business":["Der Name Ihres Betriebs","Den Numm vun Ärem Betrib","Le nom de votre entreprise"],"The headline and introduction":["Überschrift und Einleitung","Iwwerschrëft an Aleedung","Le titre et l’introduction"],"The second text":["Der zweite Text","Den zweeten Text","Le deuxième texte"],"Your services and prices":["Ihr Angebot und Ihre Preise","Ären Offer an Är Präisser","Votre offre et vos prix"],"A phone number or an email":["Eine Telefonnummer oder E-Mail","Eng Telefonsnummer oder E-Mail","Un téléphone ou un e-mail"],"The opening hours":["Die Öffnungszeiten","D’Ëffnungszäiten","Les horaires"],"Your own photo":["Ihr eigenes Foto","Är eege Foto","Votre propre photo"],
"48 hours free after approval. Then {plan} for {price} a month if you want to stay. No automatic renewal.":["48 Stunden gratis nach der Freigabe. Danach {plan} für {price} im Monat, wenn Sie bleiben möchten. Keine automatische Verlängerung.", "48 Stonne gratis nom Accord. Duerno {plan} fir {price} de Mount, wann Dir wëllt bleiwen. Keng automatesch Verlängerung.", "48 h offertes après validation. Ensuite {plan} à {price} par mois si vous voulez rester. Pas de renouvellement automatique."],
"Checking your account…":["Ihr Konto wird geprüft…","Äre Kont gëtt gepréift…","Vérification de votre compte…"],
"First sign in. It opens in a new tab, then you come back here. Your website is saved.":["Melden Sie sich zuerst an. Das öffnet sich in einem neuen Tab, danach kommen Sie hierher zurück. Ihre Website ist gespeichert.","Loggt Iech fir d’éischt an. Dat geet an engem neien Tab op, duerno kommt Dir heihin zréck. Är Websäit ass gespäichert.","Connectez-vous d’abord. Cela s’ouvre dans un nouvel onglet, puis vous revenez ici. Votre site est enregistré."],
"Sign in":["Anmelden","Aloggen","Se connecter"],
"One last thing: confirm your card. Nothing is charged for that.":["Nur noch eines: Bestätigen Sie Ihre Karte. Dafür wird nichts abgebucht.","Nëmmen nach eng Saach: Bestätegt Är Kaart. Dofir gëtt näischt ofgebucht.","Une dernière chose : confirmez votre carte. Rien n’est débité pour cela."],
"Confirm card":["Karte bestätigen","Kaart bestätegen","Confirmer la carte"],
"Your account can’t be reached right now. Your website stays saved here.":["Ihr Konto ist gerade nicht erreichbar. Ihre Website bleibt hier gespeichert.","Äre Kont ass grad net z’erreechen. Är Websäit bleift hei gespäichert.","Votre compte est injoignable pour le moment. Votre site reste enregistré ici."],
"Try again":["Noch einmal versuchen","Nach eng Kéier probéieren","Réessayer"],
"Your address":["Ihre Adresse im Internet","Är Adress um Internet","Votre adresse sur internet"],
"I may publish these texts and photos.":["Ich darf diese Texte und Fotos veröffentlichen.","Ech däerf dës Texter a Fotoe publizéieren.","J’ai le droit de publier ces textes et ces photos."],
"Put my website online":["Meine Website online stellen","Meng Websäit online setzen","Mettre mon site en ligne"],
"Send the new version":["Neue Version schicken","Nei Versioun schécken","Envoyer la nouvelle version"],
"Your current version stays online until the new one is approved.":["Ihre aktuelle Version bleibt online, bis die neue freigegeben ist.","Är aktuell Versioun bleift online, bis déi nei accordéiert ass.","Votre version actuelle reste en ligne jusqu’à la validation de la nouvelle."],
"Your website is being sent…":["Ihre Website wird geschickt…","Är Websäit gëtt geschéckt…","Envoi de votre site…"],
"{site} is being checked. You can see how far it is in your account.":["{site} wird geprüft. Den Stand sehen Sie in Ihrem Konto.","{site} gëtt gepréift. Wéi wäit et ass, gesitt Dir an Ärem Kont.","{site} est en cours de validation. Suivez l’avancement dans votre compte."],
"See my websites":["Meine Websites ansehen","Meng Websäite kucken","Voir mes sites"],
"Save to my account":["In meinem Konto speichern","A mengem Kont späicheren","Enregistrer dans mon compte"],
"Download as ZIP":["Als ZIP herunterladen","Als ZIP eroflueden","Télécharger en ZIP"],
"The ZIP comes with {plan} and works with any host.":["Das ZIP gehört zu {plan} und funktioniert bei jedem Anbieter.", "Den ZIP gehéiert zu {plan} a leeft bei all Ubidder.", "Le ZIP est inclus dans {plan} et marche chez tous les hébergeurs."],
"Start again with example text":["Mit Beispieltext neu anfangen","Mat Beispilltext nei ufänken","Recommencer avec le texte d’exemple"],
"Throw away your changes to this website?":["Ihre Änderungen an dieser Website verwerfen?","Är Ännerungen un dëser Websäit verwerfen?","Abandonner vos modifications sur ce site ?"],
// Problems
"Sign in first.":["Melden Sie sich zuerst an.","Loggt Iech fir d’éischt an.","Connectez-vous d’abord."],
"There is a newer version of this website. Open it again from your account.":["Es gibt eine neuere Version dieser Website. Öffnen Sie sie noch einmal über Ihr Konto.","Et gëtt eng méi nei Versioun vun dëser Websäit. Maacht se nach eng Kéier iwwer Äre Kont op.","Il existe une version plus récente de ce site. Rouvrez-la depuis votre compte."],
"This website is too big. Take fewer or smaller photos.":["Diese Website ist zu groß. Nehmen Sie weniger oder kleinere Fotos.","Dës Websäit ass ze grouss. Huelt manner oder méi kleng Fotoen.","Ce site est trop lourd. Prenez moins de photos ou des photos plus petites."],
"Your account is full. Delete a draft you don’t need.":["Ihr Konto ist voll. Löschen Sie einen Entwurf, den Sie nicht brauchen.","Äre Kont ass voll. Läscht en Entworf, deen Dir net braucht.","Votre compte est plein. Supprimez un brouillon inutile."],
"This website is no longer there. Look in your account.":["Diese Website gibt es nicht mehr. Sehen Sie in Ihrem Konto nach.","Dës Websäit gëtt et net méi. Kuckt an Ärem Kont no.","Ce site n’existe plus. Regardez dans votre compte."],
"That was too often. Try again later.":["Das war zu oft. Versuchen Sie es später noch einmal.","Dat war ze dacks. Probéiert méi spéit nach eng Kéier.","Trop d’essais. Réessayez plus tard."],
"Check the name of your business and your contact details.":["Prüfen Sie den Namen Ihres Betriebs und die Kontaktdaten.","Kuckt den Numm vun Ärem Betrib an d’Kontaktdonnéeën no.","Vérifiez le nom de votre entreprise et vos coordonnées."],
"Use 3 to 32 letters or numbers, with single hyphens.":["Nehmen Sie 3 bis 32 Buchstaben oder Zahlen, mit einzelnen Bindestrichen.","Huelt 3 bis 32 Buschtawen oder Zuelen, mat eenzele Bindestrécher.","Utilisez 3 à 32 lettres ou chiffres, avec des tirets simples."],
"This address is taken. Try another one.":["Diese Adresse ist vergeben. Versuchen Sie eine andere.","Dës Adress ass scho geholl. Probéiert eng aner.","Cette adresse est prise. Essayez-en une autre."],
"This website was switched off. Look in your account.":["Diese Website wurde abgeschaltet. Sehen Sie in Ihrem Konto nach.","Dës Websäit gouf ofgeschalt. Kuckt an Ärem Kont no.","Ce site a été désactivé. Regardez dans votre compte."],
"Take a JPEG, PNG or WebP photo under 15 MB.":["Nehmen Sie ein Foto als JPEG, PNG oder WebP unter 15 MB.","Huelt eng Foto als JPEG, PNG oder WebP ënner 15 MB.","Prenez une photo JPEG, PNG ou WebP de moins de 15 Mo."],
"Your website needs a name.":["Ihre Website braucht einen Namen.","Är Websäit brauch en Numm.","Votre site a besoin d’un nom."],
"This design needs Extra. {site} is paid until {ends}. With Extra the time you have paid for ends on {extraEnds}. You pay nothing now. Do you want that?":["Dieses Design braucht Extra. {site} ist bis {ends} bezahlt. Mit Extra endet die bezahlte Zeit am {extraEnds}. Sie zahlen jetzt nichts. Möchten Sie das?","Dësen Design brauch Extra. {site} ass bis {ends} bezuelt. Mat Extra hält déi bezuelten Zäit den {extraEnds} op. Dir bezuelt elo näischt. Wëllt Dir dat?","Ce design demande Extra. {site} est payé jusqu’au {ends}. Avec Extra, le temps payé se termine le {extraEnds}. Vous ne payez rien maintenant. Voulez-vous cela ?"],
"Yes, switch to Extra":["Ja, zu Extra wechseln","Jo, op Extra wiesselen","Oui, passer à Extra"],
"A monthly payment is running for this website. Stop it in your account first, then send the new version.":["Für diese Website läuft eine monatliche Zahlung. Beenden Sie sie zuerst in Ihrem Konto und schicken Sie dann die neue Version.","Fir dës Websäit leeft eng monatlech Bezuelung. Haalt se als éischt an Ärem Kont op a schéckt dann déi nei Versioun.","Un paiement mensuel est en cours pour ce site. Arrêtez-le d’abord dans votre compte, puis envoyez la nouvelle version."],
// Templates page
"42 website templates in four languages | Seek":["42 Website-Vorlagen in vier Sprachen | Seek", "42 Websäite-Virlagen a véier Sproochen | Seek", "42 modèles de site en quatre langues | Seek"],
"42 websites. Take one.":["42 Websites. Nehmen Sie eine.", "42 Websäiten. Huelt eng.", "42 sites. Prenez-en un."],
"They move (Extra)":["Mit Bewegung (Extra)","Mat Beweegung (Extra)","Animés (Extra)"],
"Each one looks completely different. Try it for free and change the words, colours and photos in your browser. The businesses in them are invented.":["Jede sieht komplett anders aus. Probieren Sie es gratis aus und ändern Sie Texte, Farben und Fotos im Browser. Die Betriebe darin sind erfunden.", "All eenzel gesäit komplett anescht aus. Probéiert et gratis aus an ännert Texter, Faarwen a Fotoen am Browser. D’Betriber dran sinn erfonnt.", "Chacun est complètement différent. Essayez gratuitement et changez les textes, les couleurs et les photos dans votre navigateur. Les entreprises sont inventées."],
"See my name in all of them":["Meinen Namen in allen sehen", "Mäin Numm an allen gesinn", "Voir mon nom dans tous"],
"Free ZIP":["Gratis-ZIP","Gratis ZIP","ZIP gratuit"],
"What you can do with it.":["Was Sie damit machen können.","Wat Dir domat maache kënnt.","Ce que vous pouvez en faire."],
"Edit it here":["Hier bearbeiten","Hei änneren","Le modifier ici"],"Click a text, type your own. No code.":["Auf einen Text klicken und Ihren eigenen tippen. Ohne Code.","Op en Text klicken an Ären eegenen tippen. Ouni Code.","Cliquez sur un texte et tapez le vôtre. Sans code."],
"Take it with you":["Mitnehmen","Mathuelen","L’emporter"],"With Plus you can download one HTML file in a ZIP. It works with any host.":["Mit Plus laden Sie eine HTML-Datei als ZIP herunter. Sie funktioniert bei jedem Anbieter.", "Mat Plus luet Dir eng HTML-Datei als ZIP erof. Si leeft bei all Ubidder.", "Avec Plus, vous téléchargez un fichier HTML dans un ZIP. Il marche chez tous les hébergeurs."],
"Leave it with me":["Bei mir lassen","Bei mir loossen","Me le confier"],"48 hours free, then Plus for €15 a month if you want to stay. The twelve that move need Extra for €20.":["48 Stunden gratis, danach Plus für 15 € im Monat, wenn Sie bleiben möchten. Die zwölf mit Bewegung brauchen Extra für 20 €.", "48 Stonne gratis, duerno Plus fir 15 € de Mount, wann Dir wëllt bleiwen. Déi zwielef mat Beweegung brauchen Extra fir 20 €.", "48 h offertes, puis Plus à 15 € par mois si vous voulez rester. Les douze qui bougent demandent Extra à 20 €."]
}
const LANGS=['en','de','fr','lb'],at={de:0,lb:1,fr:2},root=document.documentElement,title=document.title,later=[],texts=new WeakMap()
let lang='en'
const T=(s,values={})=>(lang==='en'?s:words[s]?.[at[lang]]??s).replace(/\{(\w+)\}/g,(all,k)=>k in values?(typeof values[k]==='function'?values[k]():values[k]):all)
// data-w: the text inside is a key. data-wa: the aria-label, title or placeholder is a key.
function say(box){
 for(const e of box.querySelectorAll('[data-w]')){if(!e.dataset.w)e.dataset.w=e.textContent.trim();e.textContent=T(e.dataset.w)}
 for(const e of box.querySelectorAll('[data-wa]'))for(const a of e.dataset.wa.split(' ')){const k='en-'+a;e.setAttribute(k,e.getAttribute(k)??e.getAttribute(a));e.setAttribute(a,T(e.getAttribute(k)))}
}
function put(e,s,values){e.dataset.put='';texts.set(e,[s,values]);e.textContent=T(s,values)}
function speak(l,keep){
 lang=LANGS.includes(l)?l:'en'
 if(keep)try{localStorage.lang=lang}catch{}
 root.lang=lang;document.title=T(title);say(document)
 for(const e of document.querySelectorAll('[data-put]'))e.textContent=T(...texts.get(e))
 for(const b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===lang)
 later.forEach(f=>f())
 const u=new URL(location.href)
 if(keep&&u.searchParams.has('lang')){u.searchParams.delete('lang');history.replaceState(history.state,'',u)}
}
globalThis.seekWords={T,say,put,speak,later,get lang(){return lang}}
for(const b of document.querySelectorAll('[data-lang]'))b.addEventListener('click',()=>speak(b.dataset.lang,true))
let kept;try{kept=localStorage.lang}catch{}
speak(new URLSearchParams(location.search).get('lang')||kept)
})()
