(function () {
  const translations = {
    'Welkom bij Party Quiz!': 'Welcome to Party Quiz!',
    'Samen spelen, samen lachen': 'Play together, laugh together',
    'Klaar om mee te spelen? Kies je naam en doe mee met de quiz.': 'Ready to play? Choose your name and join the quiz.',
    'Doe mee aan de quiz': 'Join the quiz',
    'Beheerder aanmelden': 'Administrator sign in',
    'Beheerderswachtwoord': 'Administrator password',
    'Aanmelden': 'Sign in',
    'Spelers kunnen zonder beheerderswachtwoord deelnemen': 'Players can join without an administrator password',
    'Stel het eerste wachtwoord in via de Homey-appinstellingen, of via de omgevingsvariabele bij zelfstandig gebruik.': 'Set the first password in the Homey app settings or with the standalone environment variable.',
    'Doe mee met de quiz': 'Join the quiz',
    'Kies je spelersprofiel': 'Choose your player profile',
    'Jouw Naam': 'Your name',
    'Neem deel aan Quiz': 'Join the quiz',
    'Kies je naam om mee te doen': 'Choose your name to join',
    'Welkom bij Party Quiz': 'Welcome to Party Quiz',
    'Beheerder aanmelden - Party Quiz': 'Administrator sign in - Party Quiz',
    'Reset': 'Reset',
    'Je sessie wordt beëindigd en je profiel gewist op alle open tabbladen. Je score blijft op het scorebord staan en kan niet meer worden hersteld.': 'Your session will end and your profile will be removed from every open tab. Your score remains on the leaderboard and cannot be restored.',
    'Sessie beëindigen': 'End session',
    'Annuleren': 'Cancel',
    'Verbinding herstellen': 'Reconnecting',
    'Even geduld, je wordt opnieuw aangemeld bij de quiz.': 'Please wait while you reconnect to the quiz.',
    'Je zit in de lobby!': 'You are in the lobby!',
    'Antwoord verzonden!': 'Answer sent!',
    'Wachten tot de ronde klaar is voor je score & positie...': 'Waiting for the round to finish to show your score and position...',
    'Goed geantwoord!': 'Correct answer!',
    'Jouw Positie': 'Your position',
    'Achterstand op #1': 'Gap to #1',
    'Koploper! 🥇': 'In the lead! 🥇',
    'Totaal': 'Total',
    'Quiz Voltooid!': 'Quiz completed!',
    'Eindranglijst': 'Final standings',
    'Terug naar Lobby / Nieuwe Ronde': 'Back to lobby / New round',
    'TV & Woonkamer Hoofdscherm': 'TV & Living Room Main Screen',
    '📱 Doe mee met de Quiz': '📱 Join the quiz',
    'Je sessie wordt automatisch bewaard — zelfs als je per ongeluk je browser ververst!': 'Your session is saved automatically—even if you accidentally refresh your browser!',
    'Kies een Avatar': 'Choose an avatar',
    'Kies je Homey-tegelkleur': 'Choose your Homey tile color',
    '🔔 Web Push Notificaties': '🔔 Web Push notifications',
    'Ontvang na elke vraag direct je score, positie &amp; de Top 3': 'Get your score, position &amp; the Top 3 after each question',
    'Ontvang na elke vraag direct je score, positie & de Top 3': 'Get your score, position & the Top 3 after each question',
    '🚀 Neem deel aan Quiz': '🚀 Join the quiz',
    'Zet het geluid van je telefoon aan: bij de uitslag hoor je een geluidje als jij het snelst juist antwoordde.': 'Turn up your phone volume: you will hear a sound at the results if you were the fastest to answer correctly.',
    'Kijk naar het hoofdscherm (': 'Look at the main screen (',
    '). Zodra de host start, verschijnen hier direct de 4 antwoordtegels!': '). As soon as the host starts, the four answer tiles will appear here!',
    '⚡ Snelheidsbonus tip:': '⚡ Speed bonus tip:',
    'Antwoord in de': 'Answer within the',
    'voor de volle': 'for the full',
    'punten! Vanaf seconde 2 t/m 20 loopt de score af naar 0.': 'points! The score decreases to 0 from seconds 2 to 20.',
    '🔔 Test / Activeer Web Push': '🔔 Test / Enable Web Push',
    '✏️ Wijzig naam': '✏️ Edit name',
    'Je zit in de lobby!': 'You are in the lobby!',
    'Jij hebt de Quiz gewonnen!': 'You won the quiz!',
    'Helaas, fout antwoord!': 'Sorry, that answer was incorrect!',
    'Te laat! Geen antwoord': 'Too late! No answer',
    'Achterstand op #1': 'Gap to #1',
    'Jouw Positie': 'Your position',
    '⚡ Binnen de eerste seconde! Als het goed is pak je de volle 1000 punten!': '⚡ Within the first second! If correct, you will get the full 1000 points!',
    'Wachten tot de ronde klaar is voor je score &amp; positie...': 'Waiting for the round to finish to see your score &amp; position...',
    'Wachten tot de ronde klaar is voor je score & positie...': 'Waiting for the round to finish to see your score & position...',
    '🔔 Testmelding verzonden naar alle geregistreerde spelers.': '🔔 Test notification sent to all registered players.',
    'Resetknop': 'reset button',
    'Vul hier de vraagtekst...': 'Enter the question here...',
    'Antwoordoptie': 'Answer option',
    '✅ Juist': '✅ Correct',
    'Korte beschrijving voor op het hoofdscherm': 'Short description for the main screen',
    'Standaard quiz': 'Default quiz',
    '🔊 Geluid Aan': '🔊 Sound On',
    '🔇 Geluid Uit': '🔇 Sound Off',
    'Vraag wordt geladen...': 'Loading question...',
    'Eindranglijst': 'Final leaderboard',
    'Party Quiz — App Instellingen': 'Party Quiz — App Settings',
    'Admin': 'Admin',
    'Test / Activeer Web Push': 'Test / Enable Web Push',
    'Geluid Aan': 'Sound On',
    'Geluid Uit': 'Sound Off',
    'Web Push niet actief': 'Web Push is not active',
    'Reset mislukt': 'Reset failed',
    'Sessiebeëindiging mislukt': 'Ending session failed',
    'Spelerssessie beëindigen mislukt': 'Ending player session failed',
    'Bevestiging van sessiebeëindiging ontbreekt': 'Session end confirmation is missing',
    '❌ Ongeldig wachtwoord, niet ingesteld of te veel pogingen.': '❌ Invalid password, not configured, or too many attempts.',
    'Inloggen mislukt': 'Sign-in failed',
    'Wachtwoord vereist': 'Password required',
    'Te veel pogingen. Probeer het later opnieuw.': 'Too many attempts. Try again later.',
    'Ongeldige gebruikersnaam of wachtwoord.': 'Invalid username or password.',
    'Instellingen zijn vergrendeld.': 'Settings are locked.',
    'Toegang geweigerd.': 'Access denied.',
    'Geen quizzen beschikbaar.': 'No quizzes available.',
    'Quiz niet gevonden.': 'Quiz not found.',
    'De quiz bevat geen vragen.': 'The quiz has no questions.',
    'De quiz moet minimaal één vraag bevatten.': 'The quiz must contain at least one question.',
    'De vraag moet precies vier antwoordopties hebben.': 'The question must have exactly four answer options.',
    'Onbekende fout.': 'Unknown error.',
    '❌ Laden mislukt:': '❌ Loading failed:',
    'Onbekend API-pad': 'Unknown API path',
    '❌ Opslaan mislukt:': '❌ Saving failed:',
    '❌ Import mislukt:': '❌ Import failed:',
    '❌ Verwijderen mislukt:': '❌ Deletion failed:',
    '❌ Back-up downloaden mislukt:': '❌ Backup download failed:',
    '❌ Back-up terugzetten mislukt:': '❌ Backup restore failed:',
    '❌ Instellingen laden mislukt:': '❌ Loading settings failed:',
    '❌ Testmelding mislukt:': '❌ Test notification failed:',
    '❌ Reset mislukt:': '❌ Reset failed:',
    '❌ Afmelden mislukt:': '❌ Sign out failed:',
    'Afmelden mislukt:': 'Sign out failed:',
    'Beheeractie mislukt:': 'Action failed:',
    'Spelers kunnen zonder beheerderswachtwoord deelnemen': 'Players can join without an administrator password',
    'Stel het eerste wachtwoord in via de Homey-appinstellingen, of via de omgevingsvariabele bij zelfstandig gebruik.': 'Set the initial password in the Homey app settings or with the environment variable when running standalone.',
    'TV &amp; Woonkamer Hoofdscherm': 'TV &amp; Living Room Main Screen',
    'of': 'or',
    'Eerste seconde =': 'First second =',
    '1000 punten': '1000 points',
    ', daarna vanaf seconde 2 t/m 20 aflopend naar 0!': ', then decreasing to 0 from seconds 2 to 20!',
    '1e sec = 1000 pt, sec 2-20 ↘ 0': '1st sec = 1000 pts, sec 2–20 ↘ 0',
    'Je sessie wordt automatisch bewaard — zelfs als je per ongeluk je browser ververst!': 'Your session is saved automatically—even if you accidentally refresh your browser!',
    '1e seconde': 'first second',
    '1000 punten! Vanaf seconde 2 t/m 20 loopt de score af naar 0.': '1000 points! The score decreases to 0 from seconds 2 to 20.',
    'Waar je op het hoofdscherm': 'Look at the main screen',
    'Stel het eerste wachtwoord in via de Homey-appinstellingen, of via de omgevingsvariabele bij zelfstandig gebruik.': 'Set the initial password in Homey app settings or with an environment variable when running standalone.',
    'Download eerst een van de voorbeeldbestanden hieronder, vul je eigen vragen in en upload het bestand direct in Party Quiz.': 'First download one of the sample files below, add your own questions, and upload the file directly to Party Quiz.',
    'Moderne mobiele browsers (iOS Safari, Android Chrome) staan Service Workers en de': 'Modern mobile browsers (iOS Safari, Android Chrome) only allow Service Workers and the',
    'uitsluitend toe over een beveiligde': 'only over a secure',
    '(of via': '(or via',
    '). Draai je Homey Self-Hosted Server (SHS) op Proxmox, Docker of een Synology NAS? Stel dan een Reverse Proxy in (bijv. via': '). Running the Homey Self-Hosted Server (SHS) on Proxmox, Docker, or a Synology NAS? Set up a reverse proxy (for example with',
    ',': ',',
    'met een Let\'s Encrypt certificaat) die verwijst naar deze Homey-app poort, en vul de HTTPS-URL hieronder in. De QR-code op': 'with a Let’s Encrypt certificate) that points to this Homey app port, and enter the HTTPS URL below. The QR code on',
    'gebruikt deze URL dan automatisch!': 'will then use this URL automatically!',
    'Browsers staan Service Workers en Web Push alleen toe via HTTPS (of': 'Browsers only allow Service Workers and Web Push over HTTPS (or',
    '). Draai je Homey Self-Hosted Server achter een reverse proxy met Let\'s Encrypt-certificaat (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Vul dan hieronder de publieke HTTPS-URL in. De QR-code op': '). Running the Homey Self-Hosted Server behind a reverse proxy with a Let’s Encrypt certificate (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Enter the public HTTPS URL below. The QR code on',
    'en de push-abonnementen gebruiken automatisch deze URL.': 'and push subscriptions will use this URL automatically.',
    'Laat de URL leeg om automatisch het lokale IP-adres van de Homey SHS te gebruiken (bijv.': 'Leave the URL blank to automatically use the local IP address of the Homey SHS (for example,',
    'Wijzig je de poort? Herstart de app via': 'Changing the port? Restart the app using',
    'of de Homey Developer Tools.': 'or the Homey Developer Tools.',
    'De VAPID-keys worden bij de eerste start automatisch gegenereerd en veilig opgeslagen in': 'VAPID keys are generated automatically on first launch and securely stored in',
    'De eerste seconde (': 'The first second (',
    ') dat een antwoord getoond wordt levert altijd': ') in which an answer is displayed always awards',
    'op. Vanaf seconde 2 tot en met de maximale antwoordtijd': 'points. From second 2 until the maximum answer time',
    '(standaard 20 seconden) loopt de score lineair af naar': '(20 seconds by default), the score decreases linearly to',
    'op. Vanaf seconde 2 tot en met de maximale antwoordtijd (standaard 20 seconden) loopt de score lineair af naar': 'points. From second 2 until the maximum answer time (20 seconds by default), the score decreases linearly to',
    '🔔 Tip: Geef op je telefoon toestemming voor': '🔔 Tip: Allow',
    'om na elke ronde je score en de Top 3 als pushmelding te ontvangen!': 'on your phone to receive your score and the Top 3 as a push notification after each round!',
    'Je sessie wordt beëindigd en je profiel gewist op alle open tabbladen. Je score blijft op het scorebord staan en kan niet meer worden hersteld.': 'Your session will end and your profile will be removed from every open tab. Your score will remain on the leaderboard and cannot be restored.',
    'Sessie beëindigen': 'End session',
    'Kies je Homey-tegelkleur': 'Choose your Homey tile color',
    'Web Push Notificaties': 'Web Push notifications',
    'Ontvang na elke vraag direct je score, positie & de Top 3': 'Get your score, position & the Top 3 after each question',
    'Zet het geluid van je telefoon aan: bij de uitslag hoor je een geluidje als jij het snelst juist antwoordde.': 'Turn up your phone volume: you will hear a sound at the results if you were the fastest to answer correctly.',
    'Kijk naar het hoofdscherm (': 'Look at the main screen (',
    '). Zodra de host start, verschijnen hier direct de 4 antwoordtegels!': '). The four answer tiles will appear here as soon as the host starts!',
    'Snelheidsbonus tip:': 'Speed bonus tip:',
    'Antwoord in de': 'Answer within the',
    'voor de volle': 'for the full',
    '! Vanaf seconde 2 t/m 20 loopt de score af naar 0.': '! The score decreases to 0 from seconds 2 to 20.',
    'Even geduld, je wordt opnieuw aangemeld bij de quiz.': 'Please wait while you are signed back in to the quiz.',
    'Wachten tot de ronde klaar is voor je score & positie...': 'Waiting for the round to finish to see your score & position...',
    'Totaal: 0 pt': 'Total: 0 pts',
    'Puntentelling (vast)': 'Scoring (fixed)',
    'Tijdslimiet (seconden)': 'Time limit (seconds)',
    'Max. punten (snelheidsbonus: 1000 in sec 1 → 0 in sec 20)': 'Max points (speed bonus: 1000 in sec 1 → 0 in sec 20)',
    'Vervangen verwijdert bestaande quizzen; samenvoegen houdt bestaande quizzen en slaat dubbels over.': 'Replacing removes existing quizzes; merging keeps existing quizzes and skips duplicates.',
    'Eindscore:': 'Final score:',
    'Laden mislukt:': 'Loading failed:',
    'Opslaan mislukt:': 'Saving failed:',
    'Import mislukt:': 'Import failed:',
    'Verwijderen mislukt:': 'Deletion failed:',
    'Back-up downloaden mislukt:': 'Backup download failed:',
    'Back-up terugzetten mislukt:': 'Backup restore failed:',
    'Instellingen laden mislukt:': 'Loading settings failed:',
    'Onbekend API-pad:': 'Unknown API path:',
    '📺 Open Host (/host)': '📺 Open host (/host)',
    '📱 Open Speler (/play)': '📱 Open player (/play)',
    'Vragen (': 'Questions (',
    'Web Push API (VAPID)': 'Web Push API (VAPID)',
    'HTTPS-verbinding': 'HTTPS connection',
    'Fallback ingebouwd:': 'Built-in fallback:',
    'met een Let\'s Encrypt certificaat) die verwijst naar deze Homey-app poort, en vul de HTTPS-URL hieronder in. De QR-code op': 'with a Let’s Encrypt certificate) that points to this Homey app port, and enter the HTTPS URL below. The QR code on',
    'op. Vanaf seconde 2 tot en met de maximale antwoordtijd': 'points. From second 2 until the maximum answer time',
    '0 punten': '0 points',
    '❌': '❌',
    '📺': '📺',
    'Voeg 4 demo-spelers toe om direct te testen': 'Add 4 demo players to test immediately',
    'Verwijder alle spelers': 'Remove all players',
    'Geluid Aan': 'Sound on',
    'Geluid Uit': 'Sound off',
    'Licht / Donker': 'Light / Dark',
    'Open /play': 'Open /play',
    'Beheer & Editor': 'Administration & Editor',
    'Alle spelers verwijderen': 'Remove all players',
    'Scan met je telefoon': 'Scan with your phone',
    'Spelers in lobby': 'Players in lobby',
    'Start Quiz Nu': 'Start quiz now',
    'Resterende tijd': 'Time remaining',
    'TE VERDIENEN PUNTEN': 'POINTS AVAILABLE',
    'BINNENGEKOMEN ANTWOORDEN': 'ANSWERS RECEIVED',
    'Laat Demo-Spelers Antwoorden': 'Make demo players answer',
    'Sluit Vraag & Toon Tussenstand': 'Close question & show standings',
    'Juiste Antwoord & Tussenstand': 'Correct answer & standings',
    'Volgende Vraag': 'Next question',
    'Top 3 Podium': 'Top 3 podium',
    'Live Tussenstand': 'Live standings',
    'Volledige Ranglijst (Stijgers & Dalers)': 'Full leaderboard (up and down)',
    'Party Quiz — Beheer & Quiz Editor': 'Party Quiz — Administration & Quiz Editor',
    'Quiz Editor (CRUD)': 'Quiz editor (CRUD)',
    'Import & back-up': 'Import & backup',
    'Opgeslagen Quizzen': 'Saved quizzes',
    '+ Nieuw': 'New',
    'Quiz Bewerken': 'Edit quiz',
    'Quiz Titel': 'Quiz title',
    'Omschrijving': 'Description',
    'Vragen': 'Questions',
    '+ Vraag Toevoegen': '+ Add question',
    'Verwijder': 'Delete',
    'Quiz Opslaan': 'Save quiz',
    'Zet klaar in Host Lobby': 'Prepare in host lobby',
    'Upload een quiz als JSON': 'Upload a quiz as JSON',
    'Selecteer JSON-bestand': 'Select a JSON file',
    'Download Voorbeeld .JSON': 'Download JSON example',
    'Back-up van alle opgeslagen quizzen': 'Backup of all saved quizzes',
    'Download back-up': 'Download backup',
    'Back-upbestand (.json)': 'Backup file (.json)',
    'Vervangen (let op)': 'Replace (warning)',
    'Samenvoegen': 'Merge',
    'Back-up importeren': 'Import backup',
    'Meld een fout': 'Report a bug',
    'Vraag een functie aan': 'Request a feature',
    'Broncode': 'Source code',
    'Ondersteuning': 'Support',
    'Geen bestand geüpload.': 'No file uploaded.',
    'Ongeldige JSON.': 'Invalid JSON.',
    'Meld je aan als beheerder.': 'Sign in as administrator.',
    'Ongeldig wachtwoord, niet ingesteld of te veel pogingen.': 'Invalid password, not configured, or too many attempts.',
    'De back-up kon niet worden opgeslagen. Controleer de opslag en probeer opnieuw.': 'The backup could not be saved. Check storage and try again.',
    'Quiz verwijderd.': 'Quiz deleted.',
    'Quiz opgeslagen.': 'Quiz saved.',
    'Instellingen opgeslagen.': 'Settings saved.',
    'Nieuwe VAPID-keys gegenereerd en opgeslagen in Homey.settings.': 'New VAPID keys generated and saved in Homey.settings.',
    'Meld je eerst aan als speler.': 'Sign in as a player first.',
    'De testmelding kon niet worden verzonden.': 'The test notification could not be sent.',
    '🔔 Web Push mislukt: Ongeldige push-provider.': '🔔 Web Push failed: Invalid push provider.',
    'Melding sluiten': 'Dismiss',
    '🔕 Push geweigerd; wijzig de toestemming in je browser': '🔕 Push denied; change permission in your browser',
    '🔕 Push niet toegestaan': '🔕 Push not allowed',
    '🔔 Web Push geactiveerd': '🔔 Web Push activated',
    '🔔 Web Push niet beschikbaar; gebruik HTTPS en een ondersteunde browser': '🔔 Web Push unavailable; use HTTPS and a supported browser',
    'Welkom': 'Welcome',
    'Spelen': 'Play',
    'Quizbeheer': 'Quiz administration',
    'Instellingen': 'Settings',
    'Beheernavigatie': 'Administration navigation',
    'Afmelden': 'Sign out',
    'Afmelden mislukt. Controleer de verbinding en probeer opnieuw.': 'Sign out failed. Check your connection and try again.',
    'Welkom bij Party Quiz': 'Welcome to Party Quiz',
    'Beheerder aanmelden - Party Quiz': 'Administrator sign in - Party Quiz',
    'Party Quiz — Host / Hoofdscherm': 'Party Quiz — Host / Main screen',
    'Party Quiz — Speler': 'Party Quiz — Player',
    'Party Quiz — App Instellingen': 'Party Quiz — App Settings',
    'Party Quiz — Beheer & Quiz Editor': 'Party Quiz — Administration & Quiz Editor',
    'Beheer &amp; Quiz Editor': 'Administration &amp; Quiz Editor',
    'TV &amp; Woonkamer Hoofdscherm': 'TV &amp; Living Room Main Screen',
    'TV & Woonkamer Hoofdscherm': 'TV & Living Room Main Screen',
    'Server-URL • HTTPS Reverse Proxy • Web Push (VAPID) • Geluid': 'Server URL • HTTPS reverse proxy • Web Push (VAPID) • Sound',
    'Naar volledige Quiz Editor': 'Open full Quiz Editor',
    '🧩 Naar volledige Quiz Editor': '🧩 Open full Quiz Editor',
    '🔒 Beheerderswachtwoord': '🔒 Administrator password',
    'Stel een nieuw wachtwoord van minimaal 6 tekens in. Een nieuw wachtwoord vervangt het huidige wachtwoord.': 'Set a new password of at least 6 characters. The new password replaces the current one.',
    'Het beheerderswachtwoord moet 6 tot 256 tekens bevatten.': 'The administrator password must contain 6 to 256 characters.',
    'Huidig beheerderswachtwoord': 'Current administrator password',
    'Instellingen ontgrendelen': 'Unlock settings',
    'Nieuw beheerderswachtwoord': 'New administrator password',
    'Wachtwoord instellen of wijzigen': 'Set or change password',
    '🔒 Web Push gebruikt HTTPS': '🔒 Web Push requires HTTPS',
    'Browsers staan Service Workers en Web Push alleen toe via HTTPS (of': 'Browsers only allow Service Workers and Web Push over HTTPS (or',
    '🌐 Server &amp; Reverse Proxy': '🌐 Server &amp; Reverse Proxy',
    'Server & Reverse Proxy': 'Server & Reverse Proxy',
    'Laat de URL leeg om automatisch het lokale IP-adres van de Homey SHS te gebruiken': 'Leave the URL blank to automatically use the local IP address of the Homey SHS',
    'Publieke HTTPS basis-URL': 'Public HTTPS base URL',
    'Gedetecteerd lokaal adres:': 'Detected local address:',
    'laden…': 'loading…',
    'Webserver poort (standaard 3456)': 'Web server port (default 3456)',
    'Wijzig je de poort? Herstart de app via': 'Changing the port? Restart the app using',
    '🔔 Web Push (VAPID)': '🔔 Web Push (VAPID)',
    'De VAPID-keys worden bij de eerste start automatisch gegenereerd en veilig opgeslagen in': 'VAPID keys are generated automatically on first launch and securely stored in',
    'VAPID contact subject': 'VAPID contact subject',
    'Publieke VAPID-sleutel': 'Public VAPID key',
    'Geregistreerde spelers met push:': 'Players registered for push:',
    '🔔 Testmelding sturen': '🔔 Send test notification',
    '🔄 Nieuwe VAPID-keys': '🔄 New VAPID keys',
    '🎮 Spelgedrag &amp; Geluid': '🎮 Game behavior &amp; sound',
    '🎮 Spelgedrag & Geluid': '🎮 Game behavior & sound',
    'Geluidseffecten op het hostscherm standaard aan': 'Enable sound effects on the host screen by default',
    'Standaard quiz': 'Default quiz',
    'Wordt geladen bij het opstarten en direct in de lobby. Een lopende quiz blijft ongewijzigd.': 'Loaded on startup and immediately in the lobby. An ongoing quiz is not changed.',
    '⏱️ Puntentelling (vast)': '⏱️ Scoring (fixed)',
    '💾 Instellingen Opslaan': '💾 Save settings',
    '⚙️': '⚙️',
    'TV & Woonkamer Hoofdscherm': 'TV & Living Room Main Screen',
    '🤖 +4 Demo Spelers': '🤖 +4 Demo Players',
    'Voeg 4 demo-spelers toe om direct te testen': 'Add 4 demo players for an immediate test',
    '🗑️ Verwijder alle spelers': '🗑️ Remove all players',
    '🔊 Geluid Aan': '🔊 Sound On',
    '🔇 Geluid Uit': '🔇 Sound Off',
    '☀️ Licht / Donker': '☀️ Light / Dark',
    '📱 Open /play': '📱 Open /play',
    '⚙️ Beheer & Editor': '⚙️ Administration & Editor',
    'Alle spelers en hun scores verwijderen? Dit kan niet ongedaan worden gemaakt.': 'Remove all players and their scores? This cannot be undone.',
    'Alle spelers verwijderen': 'Remove all players',
    'Scan QR Code om mee te spelen': 'Scan the QR code to play',
    '📱 Scan met je telefoon': '📱 Scan with your phone',
    'Of ga in je mobiele browser naar:': 'Or open this address in your mobile browser:',
    '🔔 Tip: Geef op je telefoon toestemming voor': '🔔 Tip: Allow',
    'om na elke ronde je score en de Top 3 als pushmelding te ontvangen!': 'on your phone to receive your score and the Top 3 as a push notification after each round!',
    'Spelers in lobby': 'Players in lobby',
    '⏱️ Puntentelling:': '⏱️ Scoring:',
    'Eerste seconde =': 'First second =',
    'daarna vanaf seconde 2 t/m 20 aflopend naar 0!': 'then decreasing to 0 from seconds 2 to 20!',
    '🚀 Start Quiz Nu': '🚀 Start quiz now',
    'Resterende tijd': 'Time remaining',
    'TE VERDIENEN PUNTEN': 'POINTS AVAILABLE',
    'BINNENGEKOMEN ANTWOORDEN': 'ANSWERS RECEIVED',
    'Live via Socket.io': 'Live via Socket.io',
    'Vraag wordt geladen...': 'Loading question...',
    '🤖 Laat Demo-Spelers Antwoorden': '🤖 Let demo players answer',
    '⏭️ Sluit Vraag &amp; Toon Tussenstand': '⏭️ Close question &amp; show standings',
    '⏭️ Sluit Vraag & Toon Tussenstand': '⏭️ Close question & show standings',
    '✅ Juiste Antwoord &amp; Tussenstand': '✅ Correct answer &amp; standings',
    '✅ Juiste Antwoord & Tussenstand': '✅ Correct answer & standings',
    '➡️ Volgende Vraag': '➡️ Next question',
    '🏆 Bekijk Eindstand &amp; Winnaar': '🏆 View final standings &amp; winner',
    '🏆 Bekijk Eindstand & Winnaar': '🏆 View final standings & winner',
    '📊 Volledige Ranglijst (Stijgers &amp; Dalers)': '📊 Full leaderboard (climbers &amp; fallers)',
    '📊 Volledige Ranglijst (Stijgers & Dalers)': '📊 Full leaderboard (climbers & fallers)',
    'Web Push verzonden 🔔': 'Web Push sent 🔔',
    'Quiz Voltooid!': 'Quiz completed!',
    'Eindranglijst': 'Final leaderboard',
    '🔄 Terug naar Lobby / Nieuwe Ronde': '🔄 Back to lobby / New round',
    'Nog geen spelers in de lobby. Scan de QR-code links of klik op': 'No players in the lobby yet. Scan the QR code on the left or click',
    ' Spelers in lobby': ' players in the lobby',
    ' pts': ' pts',
    'Vorige plek:': 'Previous place:',
    '• gelijk': '• no change',
    '⚡ EERSTE SECONDE: 1000 PT GARANTIE!': '⚡ FIRST SECOND: 1000 PT GUARANTEED!',
    '⏱️ Score loopt nu af van 1000 naar 0 (sec 2-20)': '⏱️ Score now decreases from 1000 to 0 (sec 2–20)',
    'Geen spelers.': 'No players.',
    'Nog geen scores om te tonen.': 'No scores to show yet.',
    'Geen verbinding met de quizserver. Start de app en laad de pagina opnieuw.': 'No connection to the quiz server. Start the app and reload the page.',
    'Bezig...': 'Working...',
    'Beheeractie mislukt. Controleer de verbinding en probeer opnieuw.': 'Action failed. Check your connection and try again.',
    'Beheeractie mislukt.': 'Action failed.',
    ' spelers verwijderd.': ' players removed.',
    'gelijk': 'no change',
    '📝 Quiz Editor (CRUD)': '📝 Quiz Editor (CRUD)',
    '📥 Import &amp; back-up': '📥 Import &amp; backup',
    '📥 Import & back-up': '📥 Import & backup',
    '🔒 HTTPS, Reverse Proxy &amp; Web Push (VAPID)': '🔒 HTTPS, Reverse Proxy &amp; Web Push (VAPID)',
    '🔒 HTTPS, Reverse Proxy & Web Push (VAPID)': '🔒 HTTPS, Reverse Proxy & Web Push (VAPID)',
    'Opgeslagen Quizzen': 'Saved quizzes',
    '+ Nieuw': '+ New',
    'Quiz Bewerken': 'Edit quiz',
    'Standaard 1000 pt in seconde 1, daarna vanaf seconde 2 t/m 20 aflopend naar 0.': '1000 points in the first second, then decreasing to 0 from seconds 2 to 20.',
    '📺 Zet klaar in Host Lobby': '📺 Prepare in host lobby',
    '🗑️ Verwijder': '🗑️ Delete',
    '💾 Quiz Opslaan': '💾 Save quiz',
    'Quiz Titel': 'Quiz title',
    'Omschrijving': 'Description',
    'Vragen': 'Questions',
    '+ Vraag Toevoegen': '+ Add question',
    '📥 Bulk Quiz Importeren': '📥 Import multiple quizzes',
    'Upload een quiz als JSON': 'Upload a quiz as JSON',
    'Download eerst een van de voorbeeldbestanden hieronder, vul je eigen vragen in en upload het bestand direct in Party Quiz.': 'First download one of the sample files below, add your own questions, and upload the file directly to Party Quiz.',
    '🧩 Download Voorbeeld .JSON': '🧩 Download JSON example',
    'Optionele Quiz Naam (laat leeg om bestandsnaam te gebruiken)': 'Optional quiz name (leave blank to use the file name)',
    'Selecteer JSON-bestand': 'Select JSON file',
    '🚀 Bestand Uploaden &amp; Importeren': '🚀 Upload &amp; import file',
    '🚀 Bestand Uploaden & Importeren': '🚀 Upload & import file',
    'Back-up van alle opgeslagen quizzen': 'Backup of all saved quizzes',
    'Download een JSON-back-up. Vervangen verwijdert bestaande quizzen; samenvoegen houdt bestaande quizzen en slaat dubbels over.': 'Download a JSON backup. Replacing removes existing quizzes; merging keeps existing quizzes and skips duplicates.',
    '💾 Download back-up': '💾 Download backup',
    'Back-upbestand (.json)': 'Backup file (.json)',
    'Samenvoegen': 'Merge',
    'Vervangen (let op)': 'Replace (caution)',
    '📥 Back-up importeren': '📥 Import backup',
    'Ondersteuning': 'Support',
    'Meld een fout': 'Report a bug',
    'Vraag een functie aan': 'Request a feature',
    'Broncode': 'Source code',
    '🔒 Belangrijk voor Web Push op Mobiele Browsers (HTTPS / Reverse Proxy)': '🔒 Important for Web Push on mobile browsers (HTTPS / Reverse Proxy)',
    'Moderne mobiele browsers (iOS Safari, Android Chrome) staan Service Workers en de': 'Modern mobile browsers (iOS Safari, Android Chrome) only allow Service Workers and the',
    'uitsluitend toe over een beveiligde': 'only over a secure',
    'Draai je Homey Self-Hosted Server (SHS) op Proxmox, Docker of een Synology NAS? Stel dan een Reverse Proxy in (bijv. via': 'Running the Homey Self-Hosted Server (SHS) on Proxmox, Docker, or a Synology NAS? Set up a reverse proxy (for example with',
    'met een Let’s Encrypt certificaat) die verwijst naar deze Homey-app poort, en vul de HTTPS-URL hieronder in. De QR-code op': 'with a Let’s Encrypt certificate) that points to this Homey app port, and enter the HTTPS URL below. The QR code on',
    'gebruikt deze URL dan automatisch!': 'will then use this URL automatically!',
    '💡 Fallback ingebouwd:': '💡 Built-in fallback:',
    'Zelfs zonder HTTPS toont Party Quiz automatisch een realtime in-app Push-notificatiebanner via Socket.io op het scherm van de speler!': 'Even without HTTPS, Party Quiz automatically shows a real-time in-app push notification banner on the player screen via Socket.io!',
    'Externe Server / Reverse Proxy URL (voor QR-code &amp; Web Push)': 'External server / reverse proxy URL (for QR code &amp; Web Push)',
    'Externe Server / Reverse Proxy URL (voor QR-code & Web Push)': 'External server / reverse proxy URL (for QR code & Web Push)',
    'Gedetecteerd lokaal IP op SHS:': 'Detected local IP on SHS:',
    'VAPID Contact Subject (mailto: of https:)': 'VAPID contact subject (mailto: or https:)',
    '🔑 Automatisch Gegenereerde VAPID Public Key (Homey.settings)': '🔑 Automatically generated VAPID public key (Homey.settings)',
    'Geregistreerde Web Push toestellen:': 'Devices registered for Web Push:',
    '🔔 Stuur Test Web Push naar Spelers': '🔔 Send test Web Push to players',
    '🔄 Genereer Nieuwe VAPID-keys': '🔄 Generate new VAPID keys',
    '💾 Server &amp; HTTPS Instellingen Opslaan': '💾 Save server &amp; HTTPS settings',
    '💾 Server & HTTPS Instellingen Opslaan': '💾 Save server & HTTPS settings',
    'Nog geen quizzen. Maak er een aan of importeer een bestand.': 'No quizzes yet. Create one or import a file.',
    'Selecteer een quiz links of maak een nieuwe quiz aan.': 'Select a quiz on the left or create a new one.',
    'Typ hier de vraagtekst...': 'Type the question here...',
    'Markeer als juiste antwoord': 'Mark as the correct answer',
    'Juist': 'Correct',
    'Kies': 'Choose',
    'Tijdslimiet (seconden)': 'Time limit (seconds)',
    'Max. punten (snelheidsbonus: 1000 in sec 1 → 0 in sec 20)': 'Max points (speed bonus: 1000 in sec 1 → 0 in sec 20)',
    'Nieuwe Quiz': 'New quiz',
    'Beschrijving van je nieuwe quiz': 'Description of your new quiz',
    'Nieuwe quiz aangemaakt. Vergeet niet op "💾 Quiz Opslaan" te klikken.': 'New quiz created. Remember to click “💾 Save quiz”.',
    'Naamloze Quiz': 'Untitled quiz',
    'Opslaan mislukt:': 'Save failed:',
    'Verwijderen mislukt:': 'Delete failed:',
    '📺 Quiz is klaargezet in de lobby. Open /host om te starten!': '📺 Quiz is ready in the lobby. Open /host to start!',
    '❌ Selecteer eerst een bestand.': '❌ Select a file first.',
    '❌ Selecteer een back-upbestand.': '❌ Select a backup file.',
    'Voorbeeld:': 'Preview:',
    'quizzen te importeren,': 'quizzes to import,',
    'bestaande quizzen,': 'existing quizzes,',
    'dubbels,': 'duplicates,',
    'ID-conflicten.': 'ID conflicts.',
    'Dit vervangt alle bestaande quizzen. Weet je het zeker?': 'This will replace all existing quizzes. Are you sure?',
    'Bevestig import in samenvoeg-modus?': 'Confirm import in merge mode?',
    'Bevestig import in vervang-modus?': 'Confirm import in replace mode?',
    'Import mislukt:': 'Import failed:',
    'Back-up downloaden mislukt:': 'Backup download failed:',
    'Back-up terugzetten mislukt:': 'Restoring backup failed:',
    'Instellingen laden mislukt:': 'Loading settings failed:',
    '✅ Server-URL & HTTPS-instellingen opgeslagen.': '✅ Server URL & HTTPS settings saved.',
    'Nieuwe VAPID-keys genereren? Bestaande push-abonnementen komen te vervallen.': 'Generate new VAPID keys? Existing push subscriptions will be invalidated.',
    '🔄 Nieuwe VAPID-keys gegenereerd en opgeslagen in Homey.settings.': '🔄 New VAPID keys generated and saved in Homey.settings.',
    'Test vanaf het Party Quiz beheerpaneel — Top 3 wordt live bijgewerkt! 🏆': 'Test from the Party Quiz administration panel — the Top 3 updates live! 🏆',
    '🔔 Test Web Push verzonden naar alle geregistreerde spelers.': '🔔 Test Web Push sent to all registered players.',
    ' spelers.': ' players.',
    'VRAAG': 'QUESTION',
    'VAN': 'OF',
    '⚡': '⚡',
    'Aanmelden mislukt': 'Sign-in failed',
    'Probeer het opnieuw.': 'Please try again.',
    'Profiel niet gewist': 'Profile not cleared',
    'Wis het spelersprofiel via de resetknop.': 'Clear the player profile using the reset button.',
    'Speler': 'Player',
    'Verbinding herstellen': 'Reconnecting',
    'Je wordt opnieuw aangemeld. Probeer daarna opnieuw.': 'You are being reconnected. Please try again afterward.',
    'Antwoord niet verzonden': 'Answer not sent',
    'Antwoord ingedrukt op': 'Answer locked in at',
    'Binnen de eerste seconde! Als het goed is pak je de volle 1000 punten!': 'Within the first second! If correct, you will get the full 1000 points!',
    'Wachten tot de vraag sluit voor het resultaat...': 'Waiting for the question to close to see the result...',
    'Jij hebt de Quiz gewonnen!': 'You won the quiz!',
    'Eindstand: Plek': 'Final standings: Place',
    'Eindscore:': 'Final score:',
    'Te laat! Geen antwoord': 'Too late! No answer',
    'punten deze ronde': 'points this round',
    'punten verdiend!': 'points earned!',
    'gestegen': 'up',
    'gedaald': 'down',
    '• Positie behouden': '• Position unchanged',
    '🥇 Jij staat op #1!': '🥇 You are in first place!',
    'Totaal:': 'Total:',
    '🏆 Eindstand Top 3': '🏆 Final Top 3',
    '🏆 Huidige Top 3': '🏆 Current Top 3',
    'Volledige eindranglijst': 'Full final leaderboard',
    'Volledige ranglijst': 'Full leaderboard',
    '(Jij)': '(You)',
    'Meld je opnieuw aan om push te activeren.': 'Sign in again to activate push.',
    'Service worker niet op tijd actief.': 'Service worker did not become active in time.',
    'Publieke push-sleutel kon niet worden opgehaald.': 'Could not retrieve the public push key.',
    'Publieke push-sleutel ontbreekt.': 'Public push key is missing.',
    'Oud push-abonnement kon niet worden verwijderd.': 'Could not remove the old push subscription.',
    'Push-abonnement kon niet worden opgeslagen.': 'Could not save the push subscription.',
    'Profiel niet gewist': 'Profile not cleared',
    'Sessie beëindigd': 'Session ended',
    'Wis je lokale profiel om opnieuw deel te nemen.': 'Clear your local profile to join again.',
    'De sessie kon niet worden beëindigd.': 'The session could not be ended.',
    'Geen verbinding met de quizserver. Start de app en probeer opnieuw.': 'No connection to the quiz server. Start the app and try again.',
    'Wachtwoord opgeslagen.': 'Password saved.',
    'Wachtwoord opgeslagen. Meld je opnieuw aan.': 'Password saved. Sign in again.',
    'Bezig met opslaan…': 'Saving…',
    '✅ Instellingen opgeslagen in Homey.settings.': '✅ Settings saved in Homey.settings.',
    'Testmelding vanuit de Party Quiz app-instellingen 🎉': 'Test notification from the Party Quiz app settings 🎉',
    '🔔 Testmelding verzonden naar alle geregistreerde spelers.': '🔔 Test notification sent to all registered players.',
    '🔄 Nieuwe VAPID-keys gegenereerd.': '🔄 New VAPID keys generated.',
    '❌ Laad eerst de instellingen om de webpagina te openen.': '❌ Load the settings first to open the web page.',
    'Onbekend API-pad:': 'Unknown API path:',
    'Nog geen spelers in de lobby. Scan de QR-code links of klik op': 'No players in the lobby yet. Scan the QR code on the left or click',
    'bovenaan!': 'at the top!',
    'Verwijder speler': 'Remove player',
    'Vorige plek:': 'Previous place:',
    'Wachten tot de vraag sluit voor het resultaat...': 'Waiting for the question to close to see the result...',
    'Uit de quiz verwijderd': 'Removed from the quiz',
    'De host heeft je uit de quiz verwijderd.': 'The host removed you from the quiz.',
    'De host heeft je verwijderd. Wis ook je spelersprofiel via de resetknop.': 'The host removed you. Also clear your player profile using the reset button.',
    'Vul je naam in en maak een nieuw profiel om opnieuw mee te doen.': 'Enter your name and create a new profile to join again.',
    'Wis je spelersprofiel in de browserinstellingen voordat je opnieuw begint.': 'Clear your player profile in your browser settings before starting again.',
    '⚡ Jij was het snelst!': '⚡ You were the fastest!',
    'Je gaf als eerste het juiste antwoord.': 'You were the first to answer correctly.',
    'Je gaf als eerste het juiste antwoord. Controleer het geluid van je telefoon.': 'You were the first to answer correctly. Check your phone volume.',
    'Web Push niet actief': 'Web Push is not active',
    'Testmelding mislukt.': 'Test notification failed.',
    'Testmelding verzonden': 'Test notification sent',
    'Controleer de melding op je telefoon.': 'Check the notification on your phone.',
    'De server reageert niet. Probeer het opnieuw.': 'The server is not responding. Please try again.',
    'Geen verbinding met de quizserver. Start de app en probeer opnieuw.': 'No connection to the quiz server. Start the app and try again.',
    '🔔 Testmelding verzonden naar alle geregistreerde spelers.': '🔔 Test notification sent to all registered players.',
    'Testmelding mislukt': 'Test notification failed',
    'Reset mislukt': 'Reset failed',
    'Spelersprofiel verwijderen mislukt': 'Could not remove player profile',
    'Vul je naam in': 'Enter your name',
    'Meld je opnieuw aan om push te activeren.': 'Sign in again to activate push.',
    'Ongeldige gebruikersnaam of wachtwoord.': 'Invalid username or password.',
    'Wachtwoord is verplicht.': 'Password is required.',
    'Neem deel aan de Quiz': 'Join the quiz',
    'Puntentelling': 'Scoring',
    'Locaal': 'Local',
    'Instellingen zijn vergrendeld.': 'Settings are locked.',
    'Toegang geweigerd.': 'Access denied.',
    'Back-up importeren mislukt.': 'Backup import failed.',
    'Server-URL & HTTPS-instellingen opgeslagen.': 'Server URL & HTTPS settings saved.',
    'Test vanaf het Party Quiz beheerpaneel — Top 3 wordt live bijgewerkt! 🏆': 'Test from the Party Quiz administration panel — the Top 3 updates live! 🏆',
    'Niet gevonden.': 'Not found.',
    'Antwoord is niet meer beschikbaar.': 'The answer is no longer available.',
    'Ongeldige oorsprong.': 'Invalid origin.',
    'JSON vereist.': 'JSON is required.',
    'Er is nog geen beheerderswachtwoord ingesteld. Stel het eerste wachtwoord in via de app-instellingen.': 'No administrator password has been set. Set the initial password in the app settings.',
    'Het beheerderswachtwoord is onjuist.': 'The administrator password is incorrect.',
    'Meld je aan als beheerder.': 'Sign in as an administrator.',
    'Meld je eerst aan als speler.': 'Sign in as a player first.',
    'Ongeldige push-provider.': 'Invalid push provider.',
    'Ongeldig push-abonnement.': 'Invalid push subscription.',
    'Ongeldig spelersprofiel.': 'Invalid player profile.',
    'De spelerssessie kon niet worden beëindigd.': 'The player session could not be ended.',
    'Er is geen push-abonnement voor deze speler.': 'This player has no push subscription.',
    'Wacht 10 seconden voor een nieuwe testmelding.': 'Wait 10 seconds before sending another test notification.',
    'De testmelding kon niet worden verzonden. Controleer je pushinstellingen en probeer opnieuw.': 'The test notification could not be sent. Check your push settings and try again.',
    'Geef een titel en minimaal 1 vraag op.': 'Provide a title and at least one question.',
    'Een quiz bevat ongeldige gegevens. Controleer en bewaar de quiz opnieuw voordat je een back-up maakt.': 'A quiz contains invalid data. Check and save the quiz again before creating a backup.',
    'De back-up is groter dan 10 MB en kan niet worden teruggezet.': 'The backup is larger than 10 MB and cannot be restored.',
    'Geen back-upbestand geüpload.': 'No backup file uploaded.',
    'Het back-upbestand bevat geen geldige JSON.': 'The backup file does not contain valid JSON.',
    'Kies vervangings- of samenvoegmodus.': 'Choose replace or merge mode.',
    'Geen quiz gevonden.': 'No quiz found.',
    'Start eerst een vraag om bots te laten antwoorden.': 'Start a question before letting bots answer.',
    'Deze spelerssessie kan niet worden beëindigd.': 'This player session cannot be ended.',
    'Je bent uit de quiz verwijderd.': 'You have been removed from the quiz.',
    'Speler verwijderen mislukt.': 'Could not remove player.',
    'Spelers verwijderen mislukt.': 'Could not remove players.',
    'Geen bestand geüpload.': 'No file uploaded.',
    'Ongeldige JSON.': 'Invalid JSON.',
    'onbekend': 'unknown',
    'Bijv.': 'For example',
    'Bijv. Sophie': 'For example, Sophie',
    'Bijv. Vrijdagavond Borrel Quiz': 'For example, Friday Night Drinks Quiz',
    'Korte beschrijving voor op het hoofdscherm': 'A short description for the main screen',
    'Bijv. Kerst Familie Quiz 2026': 'For example, 2026 Family Christmas Quiz',
    'Bijv. https://quiz.mijnhomey.nl (laat leeg voor automatische detectie)': 'For example, https://quiz.myhomey.com (leave blank for automatic detection)',
    'Bijv. Vrijdagavond Borrel Quiz': 'For example, Friday night drinks quiz',
    'https://quiz.mijn-domein.nl': 'https://quiz.my-domain.com',
    'mailto:partyquiz@homey.local': 'mailto:partyquiz@homey.local',
    'Puntentelling:': 'Scoring:',
    'Eerste seconde': 'First second',
    'Max. punten': 'Max points',
    'Vraag Toevoegen': 'Add question',
    'Beheeractie mislukt. Controleer de verbinding en probeer opnieuw.': 'Action failed. Check your connection and try again.',
    'Draai je Homey Self-Hosted Server (SHS) op Proxmox, Docker of een Synology NAS? Stel dan een Reverse Proxy in (bijv. via': 'Running Homey Self-Hosted Server (SHS) on Proxmox, Docker, or a Synology NAS? Set up a reverse proxy (for example with',
    'Draai je Homey Self-Hosted Server achter een reverse proxy met Let\'s Encrypt-certificaat (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Vul dan hieronder de publieke HTTPS-URL in. De QR-code op': 'Running Homey Self-Hosted Server behind a reverse proxy with a Let\'s Encrypt certificate (Nginx Proxy Manager, Caddy, Synology Application Portal, or Traefik)? Enter the public HTTPS URL below. The QR code at',
    'en de push-abonnementen gebruiken automatisch deze URL.': 'and push subscriptions will use this URL automatically.',
    'Laat de URL leeg om automatisch het lokale IP-adres van de Homey SHS te gebruiken (bijv.': 'Leave the URL blank to use the local IP address of the Homey SHS automatically (for example,',
    'op. Vanaf seconde 2 tot en met de maximale antwoordtijd (standaard 20 seconden) loopt de score lineair af naar': 'points. From second 2 until the answer time limit (20 seconds by default), the score decreases linearly to',
    '❌ Het interne IP-adres is niet beschikbaar.': '❌ The internal IP address is not available.'
  };

  for (const [source, translated] of Object.entries(translations)) {
    if (source.includes('&amp;')) {
      translations[source.replace(/&amp;/g, '&')] = translated.replace(/&amp;/g, '&');
    }
  }

  let language = 'en';
  let observer;

  function isIgnored(node) {
    let element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    while (element) {
      if (element.hasAttribute('data-i18n-ignore')) return true;
      element = element.parentElement;
    }
    return false;
  }

  function translate(value) {
    if (language !== 'en' || !value) return value;
    value = value.replace(/\s+/g, ' ').trim();
    if (translations[value]) return translations[value];
    let match = value.match(/^❌ (.+)$/);
    if (match) {
      const message = translate(match[1]);
      if (message !== match[1]) return `❌ ${message}`;
    }
    match = value.match(/^🔔 Web Push mislukt: (.+)$/);
    if (match) return `🔔 Web Push failed: ${translate(match[1])}`;
    match = value.match(/^Te veel pogingen\. Probeer het over (\d+) minuten opnieuw\.$/);
    if (match) return `Too many attempts. Try again in ${match[1]} minutes.`;
    match = value.match(/^Vraag (\d+) vragen$/);
    if (match) return `Questions ${match[1]}`;
    match = value.match(/^Vraag (\d+): (.+)$/);
    if (match) return `Question ${match[1]}: ${match[2]}`;
    match = value.match(/^Vraag (\d+)(.*)$/);
    if (match) return `Question ${match[1]}${match[2]}`;
    match = value.match(/^VRAAG (\d+) VAN (\d+)$/);
    if (match) return `QUESTION ${match[1]} OF ${match[2]}`;
    match = value.match(/^Vraag (\d+)\/(\d+)$/);
    if (match) return `Question ${match[1]}/${match[2]}`;
    match = value.match(/^(\d+) vragen klaar om te starten\.$/);
    if (match) return `${match[1]} questions ready to start.`;
    match = value.match(/^(\d+) vragen$/);
    if (match) return `${match[1]} questions`;
    match = value.match(/^(.+) \((\d+) vragen\)$/);
    if (match) return `${match[1]} (${match[2]} questions)`;
    match = value.match(/^(\d+) spelers verwijderd\.$/);
    if (match) return `${match[1]} players removed.`;
    match = value.match(/^Plek #(\d+)$/);
    if (match) return `Place #${match[1]}`;
    match = value.match(/^Vorige plek: #(\d+)$/);
    if (match) return `Previous place: #${match[1]}`;
    match = value.match(/^Eindstand: Plek #(\d+)$/);
    if (match) return `Final standings: Place #${match[1]}`;
    match = value.match(/^Antwoord ingedrukt op (.+)!$/);
    if (match) return `Answer locked in at ${match[1]}!`;
    match = value.match(/^Eindscore: (.+) punten$/);
    if (match) return `Final score: ${match[1]} points`;
    match = value.match(/^\+(\d+) punten verdiend!$/);
    if (match) return `+${match[1]} points earned!`;
    match = value.match(/^\+(\d+) punten(?: deze ronde)?$/);
    if (match) return `+${match[1]} points${value.endsWith('deze ronde') ? ' this round' : ''}`;
    match = value.match(/^Totaal: (.+) pt$/);
    if (match) return `Total: ${match[1]} pts`;
    match = value.match(/^Antwoordoptie (\d+)$/);
    if (match) return `Answer option ${match[1]}`;
    match = value.match(/^📥 "(.+)" geïmporteerd met (\d+) vragen!$/);
    if (match) return `📥 "${match[1]}" imported with ${match[2]} questions!`;
    match = value.match(/^✅ Quiz "(.+)" is opgeslagen \((\d+) vragen\)\.$/);
    if (match) return `✅ Quiz "${match[1]}" saved (${match[2]} questions).`;
    match = value.match(/^Weet je zeker dat je "(.+)" wilt verwijderen\?$/);
    if (match) return `Are you sure you want to delete "${match[1]}"?`;
    match = value.match(/^✅ (\d+) quizzen geïmporteerd\.$/);
    if (match) return `✅ ${match[1]} quizzes imported.`;
    match = value.match(/^Voorbeeld: (\d+) quizzen te importeren, (\d+) bestaande quizzen, (\d+) dubbels, (\d+) ID-conflicten\.$/);
    if (match) return `Preview: ${match[1]} quizzes to import, ${match[2]} existing quizzes, ${match[3]} duplicates, ${match[4]} ID conflicts.`;
    match = value.match(/^Onbekend API-pad: (.+)$/);
    if (match) return `Unknown API path: ${match[1]}`;
    match = value.match(/^(.+) \((?:bijv\.|Bijv\.) (.+)\)$/);
    if (match) return `${match[1]} (for example, ${match[2]})`;
    match = value.match(/^❌ (Laden|Opslaan|Import|Verwijderen|Back-up downloaden|Back-up terugzetten|Instellingen laden) mislukt: (.+)$/);
    if (match) {
      const actions = {
        Laden: 'Loading failed',
        Opslaan: 'Saving failed',
        Import: 'Import failed',
        Verwijderen: 'Deletion failed',
        'Back-up downloaden': 'Backup download failed',
        'Back-up terugzetten': 'Backup restore failed',
        'Instellingen laden': 'Loading settings failed'
      };
      return `❌ ${actions[match[1]]}: ${match[2]}`;
    }
    match = value.match(/^❌ (.+): (.+)$/);
    if (match) {
      const action = translate(`${match[1]}:`);
      return action === `${match[1]}:` ? value : `${action} ${match[2]}`;
    }
    match = value.match(/^Eindscore: (.+) punten in "(.+)" — Homey Flow 'player_won' geactiveerd!$/);
    if (match) return `Final score: ${match[1]} points in "${match[2]}" — Homey Flow 'player_won' activated!`;
    match = value.match(/^🏆 (.+) heeft gewonnen!$/);
    if (match) return `🏆 ${match[1]} won!`;
    match = value.match(/^❌ (.+) mislukt: (.+)$/);
    if (match) {
      const action = translate(`${match[1]} mislukt:`);
      return `❌ ${action} ${match[2]}`;
    }
    return value;
  }

  function translateTextNodes(root) {
    if (language !== 'en') return;
    const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (isIgnored(node)) continue;
      const original = node.nodeValue;
      const trimmed = original && original.trim();
      const translated = translate(trimmed);
      if (trimmed && translated !== trimmed) {
        node.nodeValue = original.replace(trimmed, translated);
      }
    }
    const element = root && root.nodeType === Node.ELEMENT_NODE ? root : null;
    const elements = [];
    if (element) elements.push(element);
    if (root && root.querySelectorAll) elements.push(...root.querySelectorAll('[placeholder], [title], [aria-label], img[alt]'));
    for (const target of elements) {
      if (isIgnored(target)) continue;
      for (const attribute of ['placeholder', 'title', 'aria-label', 'alt']) {
        if (!target.hasAttribute(attribute)) continue;
        const value = target.getAttribute(attribute);
        const translated = translate(value);
        if (translated !== value) target.setAttribute(attribute, translated);
      }
    }
  }

  async function init() {
    try {
      const response = await fetch('/api/i18n', { cache: 'no-store' });
      if (response.ok) language = (await response.json()).language;
    } catch (err) {
      language = navigator.language && navigator.language.toLowerCase().startsWith('nl') ? 'nl' : 'en';
    }
    if (language !== 'nl') language = 'en';
    document.documentElement.lang = language;
    window.PartyQuizI18n = {
      language,
      t: translate
    };

    translateTextNodes(document.body);
    translateTextNodes(document.head);
    document.querySelectorAll('[placeholder], [title], [aria-label], img[alt]').forEach(element => {
      for (const attribute of ['placeholder', 'title', 'aria-label', 'alt']) {
        if (!element.hasAttribute(attribute)) continue;
        const value = element.getAttribute(attribute);
        const translated = translate(value);
        if (translated !== value) element.setAttribute(attribute, translated);
      }
    });

    observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') {
          const node = record.target;
          if (isIgnored(node)) continue;
          const trimmed = node.nodeValue && node.nodeValue.trim();
          const translated = translate(trimmed);
          if (trimmed && translated !== trimmed) {
            node.nodeValue = node.nodeValue.replace(trimmed, translated);
          }
        } else if (record.type === 'attributes') {
          if (isIgnored(record.target)) continue;
          const value = record.target.getAttribute(record.attributeName);
          const translated = translate(value);
          if (translated !== value) record.target.setAttribute(record.attributeName, translated);
        } else {
          record.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE && !isIgnored(node)) translateTextNodes(node);
            else if (node.nodeType === Node.TEXT_NODE && !isIgnored(node)) {
              const trimmed = node.nodeValue && node.nodeValue.trim();
              const translated = translate(trimmed);
              if (trimmed && translated !== trimmed) {
                node.nodeValue = node.nodeValue.replace(trimmed, translated);
              }
            }
          });
        }
      }
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'title', 'aria-label', 'alt']
    });
    window.dispatchEvent(new Event('party-quiz-i18n-ready'));
  }

  init();
})();
