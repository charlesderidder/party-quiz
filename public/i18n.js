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
    '🌐 App-taal': '🌐 App language',
    'Taal van Party Quiz': 'Party Quiz language',
    'Kies een vaste taal voor de quizpagina\'s. Automatisch volgt Homey, en anders de browser. Ververs andere open quizpagina\'s na een wijziging.': 'Choose a fixed language for quiz pages. Automatic follows Homey, or the browser if Homey language is unsupported. Refresh other open quiz pages after changing this setting.',
    'Automatisch (Homey / browser)': 'Automatic (Homey / browser)',
    'Nederlands': 'Dutch',
    'Engels': 'English',
    'Duits': 'German',
    'Frans': 'French',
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
    'Instellingen moeten een JSON-object zijn.': 'Settings must be a JSON object.',
    'Bericht voor de Homey-tijdlijn mag niet leeg zijn.': 'The Homey Timeline message cannot be empty.',
    'Homey-tijdlijnmeldingen zijn niet beschikbaar.': 'Homey Timeline notifications are unavailable.',
    'De testmelding kon niet worden verzonden.': 'The test notification could not be sent.',
    'De back-up kon niet worden opgeslagen. Controleer de opslag en probeer opnieuw.': 'The backup could not be saved. Check storage and try again.',
    'De quizstatus is veranderd. Probeer de actie opnieuw.': 'The quiz state has changed. Please try the action again.',
    'Deze speler kan niet worden hersteld.': 'This player cannot be restored.',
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
    'op. Vanaf seconde 2 tot en met de maximale antwoordtijd (standaard 20 seconden) loopt de score lineair af naar': 'as the maximum score. From second 2 until the answer time limit (20 seconds by default), the score decreases linearly to',
    '❌ Het interne IP-adres is niet beschikbaar.': '❌ The internal IP address is not available.',
    'Party Quiz — App Instellingen': 'Party Quiz — App Settings',
    'Server-URL • HTTPS Reverse Proxy • Web Push (VAPID) • Geluid': 'Server URL • HTTPS reverse proxy • Web Push (VAPID) • Sound',
    'Naar volledige Quiz Editor': 'Open full Quiz Editor',
    '🔒 Beheerderswachtwoord': '🔒 Administrator password',
    'Stel een nieuw wachtwoord van minimaal 6 tekens in. Een nieuw wachtwoord vervangt het huidige wachtwoord.': 'Set a new password of at least 6 characters. The new password replaces the current password.',
    'Nieuw beheerderswachtwoord': 'New administrator password',
    'Wachtwoord instellen of wijzigen': 'Set or change password',
    '🔒 Web Push gebruikt HTTPS': '🔒 Web Push requires HTTPS',
    'Browsers staan Service Workers en Web Push alleen toe via HTTPS (of': 'Browsers only allow Service Workers and Web Push over HTTPS (or',
    'Draai je Homey Self-Hosted Server achter een reverse proxy met Let\'s Encrypt-certificaat (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Vul dan hieronder de publieke HTTPS-URL in. De QR-code op': 'Running Homey Self-Hosted Server behind a reverse proxy with a Let’s Encrypt certificate (Nginx Proxy Manager, Caddy, Synology Application Portal, or Traefik)? Enter the public HTTPS URL below. The QR code at',
    '🌐 Server &amp; Reverse Proxy': '🌐 Server & Reverse Proxy',
    'Laat de URL leeg om automatisch het lokale IP-adres van de Homey SHS te gebruiken': 'Leave the URL blank to automatically use the local IP address of the Homey SHS',
    'Publieke HTTPS basis-URL': 'Public HTTPS base URL',
    'Gedetecteerd lokaal adres:': 'Detected local address:',
    'laden…': 'loading…',
    'Webserver poort (standaard 3456)': 'Web server port (default 3456)',
    'Wijzig je de poort? Herstart de app via': 'Changing the port? Restart the app using',
    '🔔 Web Push (VAPID)': '🔔 Web Push (VAPID)',
    'VAPID contact subject': 'VAPID contact subject',
    'Publieke VAPID-sleutel': 'Public VAPID key',
    'Geregistreerde spelers met push:': 'Players registered for push:',
    '🔔 Testmelding sturen': '🔔 Send test notification',
    '🔄 Nieuwe VAPID-keys': '🔄 New VAPID keys',
    '🎮 Spelgedrag &amp; Geluid': '🎮 Game behavior & sound',
    'Geluidseffecten op het hostscherm standaard aan': 'Enable sound effects on the host screen by default',
    'Wordt geladen bij het opstarten en direct in de lobby. Een lopende quiz blijft ongewijzigd.': 'Loaded on startup and immediately in the lobby. An ongoing quiz is not changed.',
    '⏱️ Puntentelling (vast)': '⏱️ Scoring (fixed)',
    '💾 Instellingen Opslaan': '💾 Save settings',
    '❌ Laden mislukt:': '❌ Loading failed:',
    'Wachtwoord opgeslagen.': 'Password saved.',
    'Wachtwoord opgeslagen. Meld je opnieuw aan.': 'Password saved. Sign in again.',
    'Bezig met opslaan…': 'Saving…',
    '✅ Instellingen opgeslagen in Homey.settings.': '✅ Settings saved in Homey.settings.',
    'Testmelding vanuit de Party Quiz app-instellingen 🎉': 'Test notification from the Party Quiz app settings 🎉',
    '🔄 Nieuwe VAPID-keys gegenereerd.': '🔄 New VAPID keys generated.',
    '❌ Laad eerst de instellingen om de webpagina te openen.': '❌ Load the settings first to open the web page.',
    'Tijdelijke fout. Probeer het opnieuw.': 'Temporary error. Please try again.',
    'Er is nog geen beheerderswachtwoord ingesteld.': 'No administrator password has been set.',
    'Te veel pogingen. Probeer het over': 'Too many attempts. Try again in',
    'Het beheerderswachtwoord is onjuist.': 'The administrator password is incorrect.',
    'Het beheerderswachtwoord moet 6 tot 256 tekens bevatten.': 'The administrator password must contain 6 to 256 characters.',
    'Ongeldige publieke HTTPS-URL.': 'Invalid public HTTPS URL.',
    'De publieke basis-URL moet met https:// beginnen.': 'The public base URL must start with https://.',
    'Ongeldige lokale beheer-URL.': 'Invalid local administration URL.',
    'De lokale beheer-URL moet een http(s)-basis-URL zonder pad zijn.': 'The local administration URL must be an http(s) base URL without a path.',
    'Serverpoort moet een geheel getal tussen 1 en 65535 zijn.': 'The server port must be a whole number between 1 and 65535.',
    'Ongeldige geluidsinstelling.': 'Invalid sound setting.',
    'VAPID-subject moet een geldig mailto:- of HTTPS-adres zijn.': 'The VAPID subject must be a valid mailto: or HTTPS address.',
    'Ongeldige standaardquiz.': 'Invalid default quiz.',
    'Standaardquiz niet gevonden.': 'Default quiz not found.',
    'Lokale basis-URL voor beheer & Quiz Editor': 'Local administration base URL',
    'Optioneel. Gebruik hier de URL vanaf de computer of telefoon waarmee je het beheer opent.': 'Optional. Use the URL from the computer or phone you use to open the administration.',
    'Laat leeg om het gedetecteerde lokale adres te gebruiken.': 'Leave blank to use the detected local address.',
    'Ongeldige oorsprong.': 'Invalid origin.',
    'JSON vereist.': 'JSON is required.',
    'Meld je aan als beheerder.': 'Sign in as an administrator.',
    'Meld je eerst aan als speler.': 'Sign in as a player first.',
    'Ongeldige push-provider.': 'Invalid push provider.',
    'Ongeldig push-abonnement.': 'Invalid push subscription.',
    'Ongeldig spelersprofiel.': 'Invalid player profile.',
    'De spelerssessie kon niet worden beëindigd.': 'The player session could not be ended.',
    'Er is geen push-abonnement voor deze speler.': 'This player has no push subscription.',
    'Wacht 10 seconden voor een nieuwe testmelding.': 'Wait 10 seconds before sending another test notification.',
    'Geen back-upbestand geüpload.': 'No backup file uploaded.',
    'Kies vervangings- of samenvoegmodus.': 'Choose replace or merge mode.',
    'Start eerst een vraag om bots te laten antwoorden.': 'Start a question before letting bots answer.',
    'Je bent uit de quiz verwijderd.': 'You have been removed from the quiz.',
    'Vul je naam in.': 'Enter your name.',
    'Quiz bevat geen vragen.': 'The quiz has no questions.',
    'Geen actieve quiz geselecteerd.': 'No active quiz selected.',
    'Speler niet gevonden.': 'Player not found.',
    'Geen vragen gevonden in het bestand.': 'No questions found in the file.',
    'Er is geen verbinding met de server.': 'There is no connection to the server.'
  };

  const localizedTranslations = {
    de: {
      'Welcome to Party Quiz!': 'Willkommen bei Party Quiz!',
      'Play together, laugh together': 'Gemeinsam spielen, gemeinsam lachen',
      'Ready to play? Choose your name and join the quiz.': 'Bereit zum Spielen? Wähle deinen Namen und nimm am Quiz teil.',
      'Join the quiz': 'Am Quiz teilnehmen',
      'Administrator sign in': 'Administrator-Anmeldung',
      'Sign in': 'Anmelden',
      'Players can join without an administrator password': 'Spieler können ohne Administratorkennwort teilnehmen',
      'Set the initial password in Homey app settings or with an environment variable when running standalone.': 'Lege das erste Passwort in den Homey-App-Einstellungen oder beim Standalone-Betrieb über eine Umgebungsvariable fest.',
      'Choose your player profile': 'Wähle dein Spielerprofil',
      'Your name': 'Dein Name',
      'Choose your name to join': 'Wähle deinen Namen, um teilzunehmen',
      'End session': 'Sitzung beenden',
      'Cancel': 'Abbrechen',
      'Reconnecting': 'Verbindung wird wiederhergestellt',
      'Please wait while you are signed back in to the quiz.': 'Bitte warte, während du wieder beim Quiz angemeldet wirst.',
      'You are in the lobby!': 'Du bist in der Lobby!',
      'Answer sent!': 'Antwort gesendet!',
      'Waiting for the round to finish to see your score & position...': 'Warte, bis die Runde beendet ist, um deine Punkte und Platzierung zu sehen …',
      'Correct answer!': 'Richtig geantwortet!',
      'Your position': 'Deine Platzierung',
      'Gap to #1': 'Abstand zu Platz 1',
      'In the lead! 🥇': 'Du führst! 🥇',
      'Total': 'Gesamt',
      'Quiz completed!': 'Quiz beendet!',
      'Final leaderboard': 'Endrangliste',
      'Back to lobby / New round': 'Zurück zur Lobby / Neue Runde',
      'TV & Living Room Main Screen': 'Hauptbildschirm für TV und Wohnzimmer',
      'Choose an avatar': 'Wähle einen Avatar',
      'Choose your Homey tile color': 'Wähle die Farbe deiner Homey-Kachel',
      'Web Push notifications': 'Web-Push-Benachrichtigungen',
      'Get your score, position & the Top 3 after each question': 'Erhalte nach jeder Frage deine Punkte, Platzierung und die Top 3',
      'Answer within the': 'Antworte innerhalb der',
      'for the full': 'für die vollen',
      'points! The score decreases to 0 from seconds 2 to 20.': 'Punkte! Ab Sekunde 2 bis 20 sinkt die Punktzahl auf 0.',
      'Test / Enable Web Push': 'Web Push testen / aktivieren',
      'Edit name': 'Namen bearbeiten',
      'You won the quiz!': 'Du hast das Quiz gewonnen!',
      'Sorry, that answer was incorrect!': 'Leider war deine Antwort falsch!',
      'Too late! No answer': 'Zu spät! Keine Antwort',
      'Loading question...': 'Frage wird geladen …',
      'Administrator sign in - Party Quiz': 'Administrator-Anmeldung – Party Quiz',
      'Invalid password, not configured, or too many attempts.': 'Passwort ungültig, nicht eingerichtet oder zu viele Versuche.',
      'Sign-in failed': 'Anmeldung fehlgeschlagen',
      'Password required': 'Passwort erforderlich',
      'Too many attempts. Try again later.': 'Zu viele Versuche. Bitte versuche es später erneut.',
      'Invalid username or password.': 'Benutzername oder Passwort ungültig.',
      'Settings are locked.': 'Die Einstellungen sind gesperrt.',
      'Access denied.': 'Zugriff verweigert.',
      'No quizzes available.': 'Keine Quizze verfügbar.',
      'Quiz not found.': 'Quiz nicht gefunden.',
      'The quiz must contain at least one question.': 'Das Quiz muss mindestens eine Frage enthalten.',
      'The question must have exactly four answer options.': 'Die Frage muss genau vier Antwortmöglichkeiten enthalten.',
      'Unknown error.': 'Unbekannter Fehler.',
      'Administration & Editor': 'Verwaltung und Editor',
      'Add 4 demo players for an immediate test': 'Füge 4 Demospieler zum direkten Testen hinzu',
      'Remove all players': 'Alle Spieler entfernen',
      'Light / Dark': 'Hell / Dunkel',
      'Players in lobby': 'Spieler in der Lobby',
      'Start quiz now': 'Quiz jetzt starten',
      'Time remaining': 'Verbleibende Zeit',
      'POINTS AVAILABLE': 'VERFÜGBARE PUNKTE',
      'ANSWERS RECEIVED': 'EINGEGANGENE ANTWORTEN',
      'Make demo players answer': 'Demospieler antworten lassen',
      'Close question & show standings': 'Frage schließen und Zwischenstand anzeigen',
      'Correct answer & standings': 'Richtige Antwort und Zwischenstand',
      'Next question': 'Nächste Frage',
      'Top 3 podium': 'Top-3-Podest',
      'Live standings': 'Live-Zwischenstand',
      'Full leaderboard (up and down)': 'Gesamtrangliste (Auf- und Absteiger)',
      'Quiz editor (CRUD)': 'Quiz-Editor (CRUD)',
      'Import & backup': 'Import und Sicherung',
      'Saved quizzes': 'Gespeicherte Quizze',
      '+ New': '+ Neu',
      'Edit quiz': 'Quiz bearbeiten',
      'Quiz title': 'Quiz-Titel',
      'Description': 'Beschreibung',
      'Questions': 'Fragen',
      '+ Add question': '+ Frage hinzufügen',
      'Delete': 'Löschen',
      'Save quiz': 'Quiz speichern',
      'Prepare in host lobby': 'In der Host-Lobby vorbereiten',
      'Upload a quiz as JSON': 'Quiz als JSON hochladen',
      'Select JSON file': 'JSON-Datei auswählen',
      'Download JSON example': 'JSON-Beispiel herunterladen',
      'Backup of all saved quizzes': 'Sicherung aller gespeicherten Quizze',
      'Download backup': 'Sicherung herunterladen',
      'Backup file (.json)': 'Sicherungsdatei (.json)',
      'Replace (caution)': 'Ersetzen (Achtung)',
      'Merge': 'Zusammenführen',
      'Import backup': 'Sicherung importieren',
      'Report a bug': 'Fehler melden',
      'Request a feature': 'Funktion vorschlagen',
      'Source code': 'Quellcode',
      'Support': 'Unterstützung',
      'No quizzes yet. Create one or import a file.': 'Noch keine Quizze. Erstelle ein Quiz oder importiere eine Datei.',
      'Select a quiz on the left or create a new one.': 'Wähle links ein Quiz aus oder erstelle ein neues.',
      'Type the question here...': 'Gib hier die Frage ein …',
      'Answer option': 'Antwortmöglichkeit',
      'Mark as the correct answer': 'Als richtige Antwort markieren',
      'Correct': 'Richtig',
      'Choose': 'Auswählen',
      'New quiz': 'Neues Quiz',
      'Description of your new quiz': 'Beschreibung deines neuen Quiz',
      'New quiz created. Remember to click “💾 Save quiz”.': 'Neues Quiz erstellt. Klicke anschließend auf „💾 Quiz speichern“.',
      'No file uploaded.': 'Keine Datei hochgeladen.',
      'Invalid JSON.': 'Ungültiges JSON.',
      'Quiz deleted.': 'Quiz gelöscht.',
      'Quiz saved.': 'Quiz gespeichert.',
      'Settings saved.': 'Einstellungen gespeichert.',
      'Dismiss': 'Schließen',
      'Push not allowed': 'Push nicht erlaubt',
      'Web Push activated': 'Web Push aktiviert',
      'Web Push unavailable; use HTTPS and a supported browser': 'Web Push nicht verfügbar; verwende HTTPS und einen unterstützten Browser',
      'Loading failed:': 'Laden fehlgeschlagen:',
      'Saving failed:': 'Speichern fehlgeschlagen:',
      'Import failed:': 'Import fehlgeschlagen:',
      'Deletion failed:': 'Löschen fehlgeschlagen:',
      'Backup download failed:': 'Sicherungsdownload fehlgeschlagen:',
      'Backup restore failed:': 'Wiederherstellung fehlgeschlagen:',
      'Loading settings failed:': 'Laden der Einstellungen fehlgeschlagen:',
      'Sign out failed:': 'Abmelden fehlgeschlagen:',
      'The backup file does not contain valid JSON.': 'Die Sicherungsdatei enthält kein gültiges JSON.',
      'The backup could not be saved. Check storage and try again.': 'Die Sicherung konnte nicht gespeichert werden. Überprüfe den Speicher und versuche es erneut.',
      'Settings must be a JSON object.': 'Die Einstellungen müssen ein JSON-Objekt sein.',
      'The Homey Timeline message cannot be empty.': 'Die Homey-Timeline-Nachricht darf nicht leer sein.',
      'Homey Timeline notifications are unavailable.': 'Homey-Timeline-Benachrichtigungen sind nicht verfügbar.',
      'The test notification could not be sent.': 'Die Testbenachrichtigung konnte nicht gesendet werden.',
      'The quiz state has changed. Please try the action again.': 'Der Quizstatus hat sich geändert. Bitte versuche die Aktion erneut.',
      'This player cannot be restored.': 'Dieser Spieler kann nicht wiederhergestellt werden.',
      'A quiz contains invalid data. Check and save the quiz again before creating a backup.': 'Ein Quiz enthält ungültige Daten. Überprüfe und speichere das Quiz erneut, bevor du eine Sicherung erstellst.',
      'Invalid JSON structure: expected an object with a "questions" array.': 'Ungültige JSON-Struktur: Erwartet wird ein Objekt mit einem Array „questions“.',
      'Unsupported file format. JSON is the only supported format.': 'Nicht unterstütztes Dateiformat. Es wird nur JSON unterstützt.',
      'The file does not contain valid JSON.': 'Die Datei enthält kein gültiges JSON.',
      'The quiz is missing a title.': 'Dem Quiz fehlt ein Titel.',
      'Invalid backup structure.': 'Ungültige Sicherungsstruktur.',
      'The file is not a Party Quiz backup.': 'Die Datei ist keine Party-Quiz-Sicherung.',
      'The backup is missing the quizzes array.': 'In der Sicherung fehlt das Quiz-Array.',
      'The backup contains invalid quiz or question data.': 'Die Sicherung enthält ungültige Quiz- oder Fragendaten.',
      'File too large': 'Datei zu groß',
      'Unexpected field': 'Unerwartetes Dateifeld',
      'Party Quiz — Host / Main screen': 'Party Quiz — Host / Hauptbildschirm',
      'Party Quiz — Player': 'Party Quiz — Spieler',
      'Scan the QR code to play': 'Scanne den QR-Code zum Mitspielen',
      'Scan with your phone': 'Mit dem Smartphone scannen',
      'Or open this address in your mobile browser:': 'Oder öffne diese Adresse im mobilen Browser:',
      'Live via Socket.io': 'Live über Socket.io',
      'View final standings & winner': 'Endstand und Gewinner anzeigen',
      'Full leaderboard (climbers & fallers)': 'Gesamtrangliste (Auf- und Absteiger)',
      'No players in the lobby yet. Scan the QR code on the left or click': 'Noch keine Spieler in der Lobby. Scanne den QR-Code links oder klicke auf',
      'No players.': 'Keine Spieler.',
      'No scores to show yet.': 'Noch keine Punkte zum Anzeigen.',
      'No connection to the quiz server. Start the app and reload the page.': 'Keine Verbindung zum Quizserver. Starte die App und lade die Seite neu.',
      'Action failed. Check your connection and try again.': 'Aktion fehlgeschlagen. Überprüfe deine Verbindung und versuche es erneut.',
      'Working...': 'Wird ausgeführt …',
      'Remove all players and their scores? This cannot be undone.': 'Alle Spieler und ihre Punkte entfernen? Dieser Vorgang kann nicht rückgängig gemacht werden.',
      'Questions ready to start.': 'Fragen bereit zum Start.',
      'Optional quiz name (leave blank to use the file name)': 'Optionaler Quizname (leer lassen, um den Dateinamen zu verwenden)',
      'Import multiple quizzes': 'Mehrere Quizze importieren',
      'Upload & import file': 'Datei hochladen und importieren',
      'Download a JSON backup. Replacing removes existing quizzes; merging keeps existing quizzes and skips duplicates.': 'Lade eine JSON-Sicherung herunter. Beim Ersetzen werden vorhandene Quizze gelöscht; beim Zusammenführen bleiben sie erhalten und Duplikate werden übersprungen.',
      'Important for Web Push on mobile browsers (HTTPS / Reverse Proxy)': 'Wichtig für Web Push in mobilen Browsern (HTTPS / Reverse Proxy)',
      'Even without HTTPS, Party Quiz automatically shows a real-time in-app push notification banner on the player screen via Socket.io!': 'Auch ohne HTTPS zeigt Party Quiz auf dem Spielerbildschirm automatisch ein Push-Benachrichtigungsbanner in Echtzeit über Socket.io an!',
      'External server / reverse proxy URL (for QR code & Web Push)': 'Externe Server-/Reverse-Proxy-URL (für QR-Code und Web Push)',
      'Detected local IP on SHS:': 'Erkannte lokale IP-Adresse auf dem SHS:',
      'Automatically generated VAPID public key (Homey.settings)': 'Automatisch generierter öffentlicher VAPID-Schlüssel (Homey.settings)',
      'Devices registered for Web Push:': 'Für Web Push registrierte Geräte:',
      'Send test Web Push to players': 'Test-Web-Push an Spieler senden',
      'Generate new VAPID keys': 'Neue VAPID-Schlüssel generieren',
      'Save server & HTTPS settings': 'Server- und HTTPS-Einstellungen speichern',
      'Local administration base URL': 'Lokale Basis-URL für die Verwaltung',
      'Optional. Use the URL from the computer or phone you use to open the administration.': 'Optional. Verwende die URL des Computers oder Smartphones, mit dem du die Verwaltung öffnest.',
      'Leave blank to use the detected local address.': 'Leer lassen, um die erkannte lokale Adresse zu verwenden.',
      'The first second (': 'Die erste Sekunde (',
      ') in which an answer is displayed always awards': ') in der eine Antwort angezeigt wird, bringt immer',
      'points. From second 2 until the maximum answer time': 'Punkte. Ab Sekunde 2 bis zur maximalen Antwortzeit',
      '(20 seconds by default), the score decreases linearly to': '(standardmäßig 20 Sekunden) sinkt die Punktzahl linear auf',
      'The backup is larger than 10 MB and cannot be restored.': 'Die Sicherung ist größer als 10 MB und kann nicht wiederhergestellt werden.',
      'Default quiz': 'Standardquiz',
      '🌐 App language': '🌐 App-Sprache',
      'Party Quiz language': 'Sprache von Party Quiz',
      'Choose a fixed language for quiz pages. Automatic follows Homey, or the browser if Homey language is unsupported. Refresh other open quiz pages after changing this setting.': 'Wähle eine feste Sprache für die Quizseiten. Automatisch wird die Homey-Sprache verwendet, andernfalls die Browsersprache. Aktualisiere andere geöffnete Quizseiten nach der Änderung.',
      'Automatic (Homey / browser)': 'Automatisch (Homey / Browser)',
      'Dutch': 'Niederländisch',
      'English': 'Englisch',
      'German': 'Deutsch',
      'French': 'Französisch',
      'Welcome': 'Willkommen',
      'Homey App Settings • CRUD Editor • JSON Import • VAPID': 'Homey-App-Einstellungen • CRUD-Editor • JSON-Import • VAPID',
      'Play': 'Spielen',
      'Quiz administration': 'Quizverwaltung',
      'Settings': 'Einstellungen',
      'Administration navigation': 'Verwaltungsnavigation',
      'Sign out': 'Abmelden',
      'Party Quiz — App Settings': 'Party Quiz — App-Einstellungen',
      'Server URL • HTTPS reverse proxy • Web Push (VAPID) • Sound': 'Server-URL • HTTPS-Reverse-Proxy • Web Push (VAPID) • Ton',
      'Open full Quiz Editor': 'Vollständigen Quiz-Editor öffnen',
      'Administrator password': 'Administratorkennwort',
      'Set a new password of at least 6 characters. The new password replaces the current password.': 'Lege ein neues Passwort mit mindestens 6 Zeichen fest. Das neue Passwort ersetzt das aktuelle Passwort.',
      'New administrator password': 'Neues Administratorkennwort',
      'Set or change password': 'Passwort festlegen oder ändern',
      'Web Push requires HTTPS': 'Web Push erfordert HTTPS',
      'Browsers only allow Service Workers and Web Push over HTTPS (or': 'Browser erlauben Service Worker und Web Push nur über HTTPS (oder',
      'Running Homey Self-Hosted Server behind a reverse proxy with a Let’s Encrypt certificate (Nginx Proxy Manager, Caddy, Synology Application Portal, or Traefik)? Enter the public HTTPS URL below. The QR code at': 'Betreibst du Homey Self-Hosted Server hinter einem Reverse Proxy mit Let’s-Encrypt-Zertifikat (Nginx Proxy Manager, Caddy, Synology Application Portal oder Traefik)? Gib unten die öffentliche HTTPS-URL ein. Der QR-Code unter',
      'and push subscriptions will use this URL automatically.': 'und Push-Abonnements verwenden diese URL automatisch.',
      'Server & Reverse Proxy': 'Server & Reverse Proxy',
      'Leave the URL blank to automatically use the local IP address of the Homey SHS': 'Lass die URL leer, um automatisch die lokale IP-Adresse des Homey SHS zu verwenden',
      'Public HTTPS base URL': 'Öffentliche HTTPS-Basis-URL',
      'Detected local address:': 'Erkannte lokale Adresse:',
      'loading…': 'wird geladen…',
      'Web server port (default 3456)': 'Webserver-Port (Standard: 3456)',
      'Changing the port? Restart the app using': 'Hast du den Port geändert? Starte die App neu mit',
      'or the Homey Developer Tools.': 'oder mit den Homey Developer Tools.',
      'VAPID contact subject': 'VAPID-Kontaktadresse',
      'Public VAPID key': 'Öffentlicher VAPID-Schlüssel',
      'Players registered for push:': 'Für Push registrierte Spieler:',
      'Send test notification': 'Testbenachrichtigung senden',
      'New VAPID keys': 'Neue VAPID-Schlüssel',
      'Game behavior & sound': 'Spielverhalten & Ton',
      'Enable sound effects on the host screen by default': 'Soundeffekte auf dem Host-Bildschirm standardmäßig aktivieren',
      'Loaded on startup and immediately in the lobby. An ongoing quiz is not changed.': 'Wird beim Start und direkt in der Lobby geladen. Ein laufendes Quiz bleibt unverändert.',
      'Scoring (fixed)': 'Punktevergabe (fest)',
      'Save settings': 'Einstellungen speichern',
      'Password saved.': 'Passwort gespeichert.',
      'Password saved. Sign in again.': 'Passwort gespeichert. Bitte melde dich erneut an.',
      'Saving…': 'Wird gespeichert…',
      'Settings saved in Homey.settings.': 'Einstellungen in Homey.settings gespeichert.',
      'Test notification from the Party Quiz app settings 🎉': 'Testbenachrichtigung aus den Party-Quiz-App-Einstellungen 🎉',
      'New VAPID keys generated.': 'Neue VAPID-Schlüssel erstellt.',
      'Load the settings first to open the web page.': 'Lade zuerst die Einstellungen, um die Webseite zu öffnen.',
      'The internal IP address is not available.': 'Die interne IP-Adresse ist nicht verfügbar.',
      'No administrator password has been set.': 'Es wurde noch kein Administratorkennwort festgelegt.',
      'The administrator password must contain 6 to 256 characters.': 'Das Administratorkennwort muss 6 bis 256 Zeichen lang sein.',
      'Invalid public HTTPS URL.': 'Ungültige öffentliche HTTPS-URL.',
      'The public base URL must start with https://.': 'Die öffentliche Basis-URL muss mit https:// beginnen.',
      'Invalid local administration URL.': 'Ungültige lokale Verwaltungs-URL.',
      'The local administration URL must be an http(s) base URL without a path.': 'Die lokale Verwaltungs-URL muss eine http(s)-Basis-URL ohne Pfad sein.',
      'The server port must be a whole number between 1 and 65535.': 'Der Server-Port muss eine ganze Zahl zwischen 1 und 65535 sein.',
      'Invalid sound setting.': 'Ungültige Toneinstellung.',
      'The VAPID subject must be a valid mailto: or HTTPS address.': 'Die VAPID-Kontaktadresse muss eine gültige mailto:- oder HTTPS-Adresse sein.',
      'Invalid default quiz.': 'Ungültiges Standardquiz.',
      'Default quiz not found.': 'Standardquiz nicht gefunden.',
      'Invalid origin.': 'Ungültiger Ursprung.',
      'JSON is required.': 'JSON ist erforderlich.',
      'Sign in as an administrator.': 'Melde dich als Administrator an.',
      'Sign in as a player first.': 'Melde dich zuerst als Spieler an.',
      'Invalid push provider.': 'Ungültiger Push-Anbieter.',
      'Invalid push subscription.': 'Ungültiges Push-Abonnement.',
      'Invalid player profile.': 'Ungültiges Spielerprofil.',
      'The player session could not be ended.': 'Die Spielersitzung konnte nicht beendet werden.',
      'This player has no push subscription.': 'Für diesen Spieler gibt es kein Push-Abonnement.',
      'Wait 10 seconds before sending another test notification.': 'Warte 10 Sekunden, bevor du eine weitere Testbenachrichtigung sendest.',
      'The test notification could not be sent. Check your push settings and try again.': 'Die Testbenachrichtigung konnte nicht gesendet werden. Überprüfe deine Push-Einstellungen und versuche es erneut.',
      'No backup file uploaded.': 'Keine Sicherungsdatei hochgeladen.',
      'Choose replace or merge mode.': 'Wähle den Ersetzen- oder Zusammenführen-Modus.',
      'Start a question before letting bots answer.': 'Starte zuerst eine Frage, bevor die Bots antworten.',
      'You have been removed from the quiz.': 'Du wurdest aus dem Quiz entfernt.',
      'Enter your name.': 'Gib deinen Namen ein.',
      'The quiz has no questions.': 'Das Quiz enthält keine Fragen.',
      'No active quiz selected.': 'Kein aktives Quiz ausgewählt.',
      'Player not found.': 'Spieler nicht gefunden.',
      'No questions found in the file.': 'In der Datei wurden keine Fragen gefunden.',
      'There is no connection to the server.': 'Es besteht keine Verbindung zum Server.'
    },
    fr: {
      'Welcome to Party Quiz!': 'Bienvenue dans Party Quiz !',
      'Play together, laugh together': 'Jouons ensemble, rions ensemble',
      'Ready to play? Choose your name and join the quiz.': 'Prêt à jouer ? Choisissez votre nom et rejoignez le quiz.',
      'Join the quiz': 'Rejoindre le quiz',
      'Administrator sign in': 'Connexion administrateur',
      'Sign in': 'Se connecter',
      'Players can join without an administrator password': 'Les joueurs peuvent participer sans mot de passe administrateur',
      'Set the initial password in Homey app settings or with an environment variable when running standalone.': 'Définissez le premier mot de passe dans les paramètres de l’application Homey ou avec une variable d’environnement en mode autonome.',
      'Choose your player profile': 'Choisissez votre profil de joueur',
      'Your name': 'Votre nom',
      'Choose your name to join': 'Choisissez votre nom pour participer',
      'End session': 'Terminer la session',
      'Cancel': 'Annuler',
      'Reconnecting': 'Reconnexion en cours',
      'Please wait while you are signed back in to the quiz.': 'Veuillez patienter pendant votre reconnexion au quiz.',
      'You are in the lobby!': 'Vous êtes dans le lobby !',
      'Answer sent!': 'Réponse envoyée !',
      'Waiting for the round to finish to see your score & position...': 'Attendez la fin de la manche pour voir votre score et votre classement…',
      'Correct answer!': 'Bonne réponse !',
      'Your position': 'Votre classement',
      'Gap to #1': 'Écart avec la première place',
      'In the lead! 🥇': 'En tête ! 🥇',
      'Total': 'Total',
      'Quiz completed!': 'Quiz terminé !',
      'Final leaderboard': 'Classement final',
      'Back to lobby / New round': 'Retour au lobby / Nouvelle manche',
      'TV & Living Room Main Screen': 'Écran principal du téléviseur et du salon',
      'Choose an avatar': 'Choisissez un avatar',
      'Choose your Homey tile color': 'Choisissez la couleur de votre tuile Homey',
      'Web Push notifications': 'Notifications Web Push',
      'Get your score, position & the Top 3 after each question': 'Recevez votre score, votre classement et le Top 3 après chaque question',
      'Answer within the': 'Répondez pendant la',
      'for the full': 'pour obtenir les',
      'points! The score decreases to 0 from seconds 2 to 20.': 'points maximum ! Le score diminue jusqu’à 0 entre 2 et 20 secondes.',
      'Test / Enable Web Push': 'Tester / activer Web Push',
      'Edit name': 'Modifier le nom',
      'You won the quiz!': 'Vous avez gagné le quiz !',
      'Sorry, that answer was incorrect!': 'Désolé, votre réponse est incorrecte !',
      'Too late! No answer': 'Trop tard ! Aucune réponse',
      'Loading question...': 'Chargement de la question…',
      'Administrator sign in - Party Quiz': 'Connexion administrateur - Party Quiz',
      'Invalid password, not configured, or too many attempts.': 'Mot de passe incorrect, non défini ou trop de tentatives.',
      'Sign-in failed': 'Échec de la connexion',
      'Password required': 'Mot de passe requis',
      'Too many attempts. Try again later.': 'Trop de tentatives. Veuillez réessayer plus tard.',
      'Invalid username or password.': 'Nom d’utilisateur ou mot de passe incorrect.',
      'Settings are locked.': 'Les paramètres sont verrouillés.',
      'Access denied.': 'Accès refusé.',
      'No quizzes available.': 'Aucun quiz disponible.',
      'Quiz not found.': 'Quiz introuvable.',
      'The quiz must contain at least one question.': 'Le quiz doit contenir au moins une question.',
      'The question must have exactly four answer options.': 'La question doit comporter exactement quatre choix de réponse.',
      'Unknown error.': 'Erreur inconnue.',
      'Administration & Editor': 'Administration et éditeur',
      'Add 4 demo players for an immediate test': 'Ajouter 4 joueurs de démonstration pour tester immédiatement',
      'Remove all players': 'Supprimer tous les joueurs',
      'Light / Dark': 'Clair / Sombre',
      'Players in lobby': 'Joueurs dans le lobby',
      'Start quiz now': 'Démarrer le quiz',
      'Time remaining': 'Temps restant',
      'POINTS AVAILABLE': 'POINTS DISPONIBLES',
      'ANSWERS RECEIVED': 'RÉPONSES REÇUES',
      'Make demo players answer': 'Faire répondre les joueurs de démonstration',
      'Close question & show standings': 'Fermer la question et afficher le classement',
      'Correct answer & standings': 'Bonne réponse et classement',
      'Next question': 'Question suivante',
      'Top 3 podium': 'Podium du Top 3',
      'Live standings': 'Classement en direct',
      'Full leaderboard (up and down)': 'Classement complet (progressions et reculs)',
      'Quiz editor (CRUD)': 'Éditeur de quiz (CRUD)',
      'Import & backup': 'Importation et sauvegarde',
      'Saved quizzes': 'Quiz enregistrés',
      '+ New': '+ Nouveau',
      'Edit quiz': 'Modifier le quiz',
      'Quiz title': 'Titre du quiz',
      'Description': 'Description',
      'Questions': 'Questions',
      '+ Add question': '+ Ajouter une question',
      'Delete': 'Supprimer',
      'Save quiz': 'Enregistrer le quiz',
      'Prepare in host lobby': 'Préparer dans le lobby de l’hôte',
      'Upload a quiz as JSON': 'Importer un quiz au format JSON',
      'Select JSON file': 'Sélectionner un fichier JSON',
      'Download JSON example': 'Télécharger un exemple JSON',
      'Backup of all saved quizzes': 'Sauvegarde de tous les quiz enregistrés',
      'Download backup': 'Télécharger la sauvegarde',
      'Backup file (.json)': 'Fichier de sauvegarde (.json)',
      'Replace (caution)': 'Remplacer (attention)',
      'Merge': 'Fusionner',
      'Import backup': 'Importer la sauvegarde',
      'Report a bug': 'Signaler un problème',
      'Request a feature': 'Suggérer une fonctionnalité',
      'Source code': 'Code source',
      'Support': 'Assistance',
      'No quizzes yet. Create one or import a file.': 'Aucun quiz pour le moment. Créez-en un ou importez un fichier.',
      'Select a quiz on the left or create a new one.': 'Sélectionnez un quiz à gauche ou créez-en un nouveau.',
      'Type the question here...': 'Saisissez la question ici…',
      'Answer option': 'Choix de réponse',
      'Mark as the correct answer': 'Marquer comme bonne réponse',
      'Correct': 'Bonne réponse',
      'Choose': 'Choisir',
      'New quiz': 'Nouveau quiz',
      'Description of your new quiz': 'Description de votre nouveau quiz',
      'New quiz created. Remember to click “💾 Save quiz”.': 'Nouveau quiz créé. N’oubliez pas de cliquer sur « 💾 Enregistrer le quiz ».',
      'No file uploaded.': 'Aucun fichier importé.',
      'Invalid JSON.': 'JSON non valide.',
      'Quiz deleted.': 'Quiz supprimé.',
      'Quiz saved.': 'Quiz enregistré.',
      'Settings saved.': 'Paramètres enregistrés.',
      'Dismiss': 'Fermer',
      'Push not allowed': 'Notifications push non autorisées',
      'Web Push activated': 'Web Push activé',
      'Web Push unavailable; use HTTPS and a supported browser': 'Web Push indisponible ; utilisez HTTPS et un navigateur compatible',
      'Loading failed:': 'Échec du chargement :',
      'Saving failed:': 'Échec de l’enregistrement :',
      'Import failed:': 'Échec de l’importation :',
      'Deletion failed:': 'Échec de la suppression :',
      'Backup download failed:': 'Échec du téléchargement de la sauvegarde :',
      'Backup restore failed:': 'Échec de la restauration :',
      'Loading settings failed:': 'Échec du chargement des paramètres :',
      'Sign out failed:': 'Échec de la déconnexion :',
      'The backup file does not contain valid JSON.': 'Le fichier de sauvegarde ne contient pas de JSON valide.',
      'The backup could not be saved. Check storage and try again.': 'La sauvegarde n’a pas pu être enregistrée. Vérifiez le stockage et réessayez.',
      'Settings must be a JSON object.': 'Les paramètres doivent être un objet JSON.',
      'The Homey Timeline message cannot be empty.': 'Le message de la chronologie Homey ne peut pas être vide.',
      'Homey Timeline notifications are unavailable.': 'Les notifications de la chronologie Homey sont indisponibles.',
      'The test notification could not be sent.': 'La notification de test n’a pas pu être envoyée.',
      'The quiz state has changed. Please try the action again.': 'L’état du quiz a changé. Veuillez réessayer.',
      'This player cannot be restored.': 'Ce joueur ne peut pas être restauré.',
      'A quiz contains invalid data. Check and save the quiz again before creating a backup.': 'Un quiz contient des données non valides. Vérifiez-le et enregistrez-le à nouveau avant de créer une sauvegarde.',
      'Invalid JSON structure: expected an object with a "questions" array.': 'Structure JSON non valide : un objet contenant un tableau « questions » est attendu.',
      'Unsupported file format. JSON is the only supported format.': 'Format de fichier non pris en charge. Seul le format JSON est accepté.',
      'The file does not contain valid JSON.': 'Le fichier ne contient pas de JSON valide.',
      'The quiz is missing a title.': 'Le titre du quiz est manquant.',
      'Invalid backup structure.': 'Structure de sauvegarde non valide.',
      'The file is not a Party Quiz backup.': 'Le fichier n’est pas une sauvegarde Party Quiz.',
      'The backup is missing the quizzes array.': 'Le tableau des quiz est manquant dans la sauvegarde.',
      'The backup contains invalid quiz or question data.': 'La sauvegarde contient des données de quiz ou de question non valides.',
      'File too large': 'Fichier trop volumineux',
      'Unexpected field': 'Champ inattendu',
      'Party Quiz — Host / Main screen': 'Party Quiz — Hôte / Écran principal',
      'Party Quiz — Player': 'Party Quiz — Joueur',
      'Scan the QR code to play': 'Scannez le code QR pour jouer',
      'Scan with your phone': 'Scannez avec votre téléphone',
      'Or open this address in your mobile browser:': 'Ou ouvrez cette adresse dans le navigateur de votre téléphone :',
      'Live via Socket.io': 'En direct via Socket.io',
      'View final standings & winner': 'Afficher le classement final et le gagnant',
      'Full leaderboard (climbers & fallers)': 'Classement complet (progressions et reculs)',
      'No players in the lobby yet. Scan the QR code on the left or click': 'Aucun joueur dans le lobby. Scannez le code QR à gauche ou cliquez sur',
      'No players.': 'Aucun joueur.',
      'No scores to show yet.': 'Aucun score à afficher pour le moment.',
      'No connection to the quiz server. Start the app and reload the page.': 'Aucune connexion au serveur de quiz. Démarrez l’application et rechargez la page.',
      'Action failed. Check your connection and try again.': 'Échec de l’action. Vérifiez votre connexion et réessayez.',
      'Working...': 'En cours…',
      'Remove all players and their scores? This cannot be undone.': 'Supprimer tous les joueurs et leurs scores ? Cette action est irréversible.',
      'Optional quiz name (leave blank to use the file name)': 'Nom du quiz facultatif (laissez vide pour utiliser le nom du fichier)',
      'Import multiple quizzes': 'Importer plusieurs quiz',
      'Upload & import file': 'Importer le fichier',
      'Download a JSON backup. Replacing removes existing quizzes; merging keeps existing quizzes and skips duplicates.': 'Téléchargez une sauvegarde JSON. Le remplacement supprime les quiz existants ; la fusion les conserve et ignore les doublons.',
      'Important for Web Push on mobile browsers (HTTPS / Reverse Proxy)': 'Important pour Web Push dans les navigateurs mobiles (HTTPS / proxy inverse)',
      'Even without HTTPS, Party Quiz automatically shows a real-time in-app push notification banner on the player screen via Socket.io!': 'Même sans HTTPS, Party Quiz affiche automatiquement une bannière de notification push en temps réel sur l’écran du joueur via Socket.io !',
      'External server / reverse proxy URL (for QR code & Web Push)': 'URL du serveur externe / proxy inverse (pour le code QR et Web Push)',
      'Detected local IP on SHS:': 'Adresse IP locale détectée sur SHS :',
      'Automatically generated VAPID public key (Homey.settings)': 'Clé VAPID publique générée automatiquement (Homey.settings)',
      'Devices registered for Web Push:': 'Appareils inscrits à Web Push :',
      'Send test Web Push to players': 'Envoyer un test Web Push aux joueurs',
      'Generate new VAPID keys': 'Générer de nouvelles clés VAPID',
      'Save server & HTTPS settings': 'Enregistrer les paramètres du serveur et HTTPS',
      'Local administration base URL': 'URL de base locale de l’administration',
      'Optional. Use the URL from the computer or phone you use to open the administration.': 'Facultatif. Utilisez l’URL de l’ordinateur ou du téléphone servant à accéder à l’administration.',
      'Leave blank to use the detected local address.': 'Laissez vide pour utiliser l’adresse locale détectée.',
      'The first second (': 'La première seconde (',
      ') in which an answer is displayed always awards': ') pendant laquelle une réponse est affichée rapporte toujours',
      'points. From second 2 until the maximum answer time': 'points. À partir de la deuxième seconde et jusqu’au temps de réponse maximal',
      '(20 seconds by default), the score decreases linearly to': '(20 secondes par défaut), le score diminue de façon linéaire jusqu’à',
      'The backup is larger than 10 MB and cannot be restored.': 'La sauvegarde dépasse 10 Mo et ne peut pas être restaurée.',
      'Default quiz': 'Quiz par défaut',
      '🌐 App language': '🌐 Langue de l’application',
      'Party Quiz language': 'Langue de Party Quiz',
      'Choose a fixed language for quiz pages. Automatic follows Homey, or the browser if Homey language is unsupported. Refresh other open quiz pages after changing this setting.': 'Choisissez une langue fixe pour les pages du quiz. Le mode automatique suit la langue de Homey, ou celle du navigateur si elle n’est pas prise en charge. Actualisez les autres pages du quiz ouvertes après ce changement.',
      'Automatic (Homey / browser)': 'Automatique (Homey / navigateur)',
      'Dutch': 'Néerlandais',
      'English': 'Anglais',
      'German': 'Allemand',
      'French': 'Français',
      'Homey App Settings • CRUD Editor • JSON Import • VAPID': 'Paramètres de l’application Homey • Éditeur CRUD • Import JSON • VAPID',
      'Welcome': 'Accueil',
      'Play': 'Jouer',
      'Quiz administration': 'Gestion des quiz',
      'Settings': 'Paramètres',
      'Administration navigation': 'Navigation de l’administration',
      'Sign out': 'Se déconnecter',
      'Party Quiz — App Settings': 'Party Quiz — Paramètres de l’application',
      'Server URL • HTTPS reverse proxy • Web Push (VAPID) • Sound': 'URL du serveur • Proxy inverse HTTPS • Web Push (VAPID) • Son',
      'Open full Quiz Editor': 'Ouvrir l’éditeur complet de quiz',
      'Administrator password': 'Mot de passe administrateur',
      'Set a new password of at least 6 characters. The new password replaces the current password.': 'Définissez un nouveau mot de passe d’au moins 6 caractères. Il remplacera le mot de passe actuel.',
      'New administrator password': 'Nouveau mot de passe administrateur',
      'Set or change password': 'Définir ou modifier le mot de passe',
      'Web Push requires HTTPS': 'Web Push nécessite HTTPS',
      'Browsers only allow Service Workers and Web Push over HTTPS (or': 'Les navigateurs n’autorisent les service workers et Web Push que via HTTPS (ou',
      'Running Homey Self-Hosted Server behind a reverse proxy with a Let’s Encrypt certificate (Nginx Proxy Manager, Caddy, Synology Application Portal, or Traefik)? Enter the public HTTPS URL below. The QR code at': 'Homey Self-Hosted Server fonctionne derrière un proxy inverse avec un certificat Let’s Encrypt (Nginx Proxy Manager, Caddy, Synology Application Portal ou Traefik) ? Saisissez ci-dessous l’URL HTTPS publique. Le code QR sur',
      'and push subscriptions will use this URL automatically.': 'et les abonnements push utiliseront automatiquement cette URL.',
      'Server & Reverse Proxy': 'Serveur et proxy inverse',
      'Leave the URL blank to automatically use the local IP address of the Homey SHS': 'Laissez l’URL vide pour utiliser automatiquement l’adresse IP locale de Homey SHS',
      'Public HTTPS base URL': 'URL HTTPS publique de base',
      'Detected local address:': 'Adresse locale détectée :',
      'loading…': 'chargement…',
      'Web server port (default 3456)': 'Port du serveur Web (3456 par défaut)',
      'Changing the port? Restart the app using': 'Vous avez modifié le port ? Redémarrez l’application avec',
      'or the Homey Developer Tools.': 'ou avec les outils de développement Homey.',
      'VAPID contact subject': 'Coordonnées VAPID',
      'Public VAPID key': 'Clé VAPID publique',
      'Players registered for push:': 'Joueurs inscrits aux notifications push :',
      'Send test notification': 'Envoyer une notification de test',
      'New VAPID keys': 'Nouvelles clés VAPID',
      'Game behavior & sound': 'Comportement du jeu et son',
      'Enable sound effects on the host screen by default': 'Activer les effets sonores sur l’écran de l’hôte par défaut',
      'Loaded on startup and immediately in the lobby. An ongoing quiz is not changed.': 'Chargé au démarrage et immédiatement dans le lobby. Un quiz en cours n’est pas modifié.',
      'Scoring (fixed)': 'Attribution des points (fixe)',
      'Save settings': 'Enregistrer les paramètres',
      'Password saved.': 'Mot de passe enregistré.',
      'Password saved. Sign in again.': 'Mot de passe enregistré. Veuillez vous reconnecter.',
      'Saving…': 'Enregistrement…',
      'Settings saved in Homey.settings.': 'Paramètres enregistrés dans Homey.settings.',
      'Test notification from the Party Quiz app settings 🎉': 'Notification de test depuis les paramètres de Party Quiz 🎉',
      'New VAPID keys generated.': 'Nouvelles clés VAPID générées.',
      'Load the settings first to open the web page.': 'Chargez d’abord les paramètres pour ouvrir la page Web.',
      'The internal IP address is not available.': 'L’adresse IP interne est indisponible.',
      'No administrator password has been set.': 'Aucun mot de passe administrateur n’a encore été défini.',
      'The administrator password must contain 6 to 256 characters.': 'Le mot de passe administrateur doit contenir entre 6 et 256 caractères.',
      'Invalid public HTTPS URL.': 'URL HTTPS publique non valide.',
      'The public base URL must start with https://.': 'L’URL publique de base doit commencer par https://.',
      'Invalid local administration URL.': 'URL d’administration locale non valide.',
      'The local administration URL must be an http(s) base URL without a path.': 'L’URL d’administration locale doit être une URL de base http(s), sans chemin.',
      'The server port must be a whole number between 1 and 65535.': 'Le port du serveur doit être un nombre entier compris entre 1 et 65535.',
      'Invalid sound setting.': 'Paramètre audio non valide.',
      'The VAPID subject must be a valid mailto: or HTTPS address.': 'Les coordonnées VAPID doivent être une adresse mailto: ou HTTPS valide.',
      'Invalid default quiz.': 'Quiz par défaut non valide.',
      'Default quiz not found.': 'Quiz par défaut introuvable.',
      'Invalid origin.': 'Origine non valide.',
      'JSON is required.': 'Le format JSON est requis.',
      'Sign in as an administrator.': 'Connectez-vous en tant qu’administrateur.',
      'Sign in as a player first.': 'Connectez-vous d’abord en tant que joueur.',
      'Invalid push provider.': 'Fournisseur push non valide.',
      'Invalid push subscription.': 'Abonnement push non valide.',
      'Invalid player profile.': 'Profil du joueur non valide.',
      'The player session could not be ended.': 'La session du joueur n’a pas pu être terminée.',
      'This player has no push subscription.': 'Ce joueur n’a aucun abonnement push.',
      'Wait 10 seconds before sending another test notification.': 'Patientez 10 secondes avant d’envoyer une autre notification de test.',
      'The test notification could not be sent. Check your push settings and try again.': 'La notification de test n’a pas pu être envoyée. Vérifiez vos paramètres push et réessayez.',
      'No backup file uploaded.': 'Aucun fichier de sauvegarde envoyé.',
      'Choose replace or merge mode.': 'Choisissez le mode remplacer ou fusionner.',
      'Start a question before letting bots answer.': 'Lancez une question avant de faire répondre les robots.',
      'You have been removed from the quiz.': 'Vous avez été retiré du quiz.',
      'Enter your name.': 'Saisissez votre nom.',
      'The quiz has no questions.': 'Le quiz ne contient aucune question.',
      'No active quiz selected.': 'Aucun quiz actif n’est sélectionné.',
      'Player not found.': 'Joueur introuvable.',
      'No questions found in the file.': 'Aucune question trouvée dans le fichier.',
      'There is no connection to the server.': 'Aucune connexion au serveur.'
    }
  };

  for (const [source, translated] of Object.entries(translations)) {
    if (source.includes('&amp;')) {
      translations[source.replace(/&amp;/g, '&')] = translated.replace(/&amp;/g, '&');
    }
  }

  const sharedTranslations = {
    'Welcome to Party Quiz': ['Willkommen bei Party Quiz', 'Bienvenue dans Party Quiz'],
    'Your session will end and your profile will be removed from every open tab. Your score will remain on the leaderboard and cannot be restored.': [
      'Deine Sitzung wird beendet und dein Profil aus allen geöffneten Tabs entfernt. Deine Punkte bleiben in der Rangliste und können nicht wiederhergestellt werden.',
      'Votre session prendra fin et votre profil sera supprimé de tous les onglets ouverts. Votre score restera dans le classement et ne pourra pas être récupéré.'
    ],
    'Your session is saved automatically—even if you accidentally refresh your browser!': [
      'Deine Sitzung wird automatisch gespeichert – auch wenn du versehentlich den Browser aktualisierst!',
      'Votre session est automatiquement enregistrée, même si vous actualisez votre navigateur par erreur !'
    ],
    'Get your score, position &amp; the Top 3 after each question': [
      'Erhalte nach jeder Frage deine Punkte, Platzierung und die Top 3',
      'Recevez votre score, votre classement et le Top 3 après chaque question'
    ],
    'Turn up your phone volume: you will hear a sound at the results if you were the fastest to answer correctly.': [
      'Drehe die Lautstärke deines Smartphones auf: Bei der Auswertung hörst du einen Ton, wenn du am schnellsten richtig geantwortet hast.',
      'Augmentez le volume de votre téléphone : un son retentira si vous avez été le plus rapide à répondre correctement.'
    ],
    'Look at the main screen (': ['Sieh auf den Hauptbildschirm (', 'Regardez l’écran principal ('],
    '). The four answer tiles will appear here as soon as the host starts!': [
      '). Sobald der Host startet, erscheinen hier die vier Antwortfelder !',
      '). Les quatre choix de réponse apparaîtront ici dès que l’hôte démarrera !'
    ],
    '⚡ Speed bonus tip:': ['⚡ Tipp zum Geschwindigkeitsbonus:', '⚡ Astuce pour le bonus de rapidité :'],
    '⚡ Within the first second! If correct, you will get the full 1000 points!': [
      '⚡ In der ersten Sekunde! Bei einer richtigen Antwort erhältst du die vollen 1000 Punkte!',
      '⚡ Dans la première seconde ! Si votre réponse est correcte, vous remportez les 1000 points !'
    ],
    'Waiting for the round to finish to see your score &amp; position...': [
      'Warte, bis die Runde beendet ist, um deine Punkte und Platzierung zu sehen …',
      'Attendez la fin de la manche pour voir votre score et votre classement…'
    ],
    '🔔 Test notification sent to all registered players.': [
      '🔔 Testbenachrichtigung an alle registrierten Spieler gesendet.',
      '🔔 Notification de test envoyée à tous les joueurs inscrits.'
    ],
    'reset button': ['Zurücksetzen-Schaltfläche', 'bouton de réinitialisation'],
    'Enter the question here...': ['Gib hier die Frage ein …', 'Saisissez la question ici…'],
    'A short description for the main screen': ['Kurze Beschreibung für den Hauptbildschirm', 'Brève description pour l’écran principal'],
    '🔊 Sound On': ['🔊 Ton ein', '🔊 Son activé'],
    '🔇 Sound Off': ['🔇 Ton aus', '🔇 Son désactivé'],
    'Sound on': ['Ton ein', 'Son activé'],
    'Sound off': ['Ton aus', 'Son désactivé'],
    'Web Push is not active': ['Web Push ist nicht aktiv', 'Web Push n’est pas actif'],
    'Reset failed': ['Zurücksetzen fehlgeschlagen', 'Échec de la réinitialisation'],
    'Ending session failed': ['Sitzungsbeendigung fehlgeschlagen', 'Échec de la fin de session'],
    'Ending player session failed': ['Beenden der Spielersitzung fehlgeschlagen', 'Échec de la fin de session du joueur'],
    'Session end confirmation is missing': ['Bestätigung zum Sitzungsende fehlt', 'Confirmation de fin de session manquante'],
    'Unknown API path': ['Unbekannter API-Pfad', 'Chemin d’API inconnu'],
    '❌ Test notification failed:': ['❌ Testbenachrichtigung fehlgeschlagen:', '❌ Échec de la notification de test :'],
    '❌ Reset failed:': ['❌ Zurücksetzen fehlgeschlagen:', '❌ Échec de la réinitialisation :'],
    'Action failed:': ['Aktion fehlgeschlagen:', 'Échec de l’action :'],
    'TV &amp; Living Room Main Screen': ['TV- und Wohnzimmer-Hauptbildschirm', 'Écran principal TV et salon'],
    'or': ['oder', 'ou'],
    'First second =': ['Erste Sekunde =', 'Première seconde ='],
    '1000 points': ['1000 Punkte', '1000 points'],
    ', then decreasing to 0 from seconds 2 to 20!': [', danach sinkt die Punktzahl ab Sekunde 2 bis 20 auf 0!', ', puis le score diminue jusqu’à 0 entre 2 et 20 secondes !'],
    '1st sec = 1000 pts, sec 2–20 ↘ 0': ['1. Sek. = 1000 Pkt., Sek. 2–20 ↘ 0', '1re sec. = 1000 pts, sec. 2–20 ↘ 0'],
    'first second': ['erste Sekunde', 'première seconde'],
    '1000 points! The score decreases to 0 from seconds 2 to 20.': ['1000 Punkte! Ab Sekunde 2 bis 20 sinkt die Punktzahl auf 0.', '1000 points ! Le score diminue jusqu’à 0 entre 2 et 20 secondes.'],
    'Look at the main screen': ['Sieh auf den Hauptbildschirm', 'Regardez l’écran principal'],
    'First download one of the sample files below, add your own questions, and upload the file directly to Party Quiz.': [
      'Lade zuerst eine der Beispieldateien herunter, füge eigene Fragen hinzu und lade die Datei direkt in Party Quiz hoch.',
      'Téléchargez d’abord un exemple ci-dessous, ajoutez vos questions et importez directement le fichier dans Party Quiz.'
    ],
    'Modern mobile browsers (iOS Safari, Android Chrome) only allow Service Workers and the': [
      'Moderne mobile Browser (iOS Safari, Android Chrome) erlauben Service Worker und die',
      'Les navigateurs mobiles récents (iOS Safari, Android Chrome) n’autorisent les service workers et l’'
    ],
    'only over a secure': ['nur über eine sichere', 'que via une connexion sécurisée'],
    '(or via': ['(oder über', '(ou via'],
    '). Running the Homey Self-Hosted Server (SHS) on Proxmox, Docker, or a Synology NAS? Set up a reverse proxy (for example with': [
      '). Betreibst du Homey Self-Hosted Server (SHS) auf Proxmox, Docker oder einem Synology NAS? Richte einen Reverse Proxy ein (zum Beispiel mit',
      '). Votre Homey Self-Hosted Server (SHS) fonctionne sur Proxmox, Docker ou un NAS Synology ? Configurez un proxy inverse (par exemple avec'
    ],
    'with a Let’s Encrypt certificate) that points to this Homey app port, and enter the HTTPS URL below. The QR code on': [
      'mit einem Let’s-Encrypt-Zertifikat), der auf diesen Homey-App-Port verweist, und gib unten die HTTPS-URL ein. Der QR-Code unter',
      'avec un certificat Let’s Encrypt) pointant vers le port de cette application Homey, puis saisissez l’URL HTTPS ci-dessous. Le code QR sur'
    ],
    'Running the Homey Self-Hosted Server behind a reverse proxy with a Let’s Encrypt certificate (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Enter the public HTTPS URL below. The QR code at': [
      'Homey Self-Hosted Server läuft hinter einem Reverse Proxy mit Let’s-Encrypt-Zertifikat (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Gib unten die öffentliche HTTPS-URL ein. Der QR-Code unter',
      'Homey Self-Hosted Server fonctionne derrière un proxy inverse avec un certificat Let’s Encrypt (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik) ? Saisissez ci-dessous l’URL HTTPS publique. Le code QR sur'
    ],
    'will then use this URL automatically!': ['verwendet dann automatisch diese URL!', 'utilisera alors automatiquement cette URL !'],
    '). Running the Homey Self-Hosted Server behind a reverse proxy with a Let’s Encrypt certificate (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Enter the public HTTPS URL below. The QR code at': [
      '). Homey Self-Hosted Server läuft hinter einem Reverse Proxy mit Let’s-Encrypt-Zertifikat (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Gib unten die öffentliche HTTPS-URL ein. Der QR-Code unter',
      '). Homey Self-Hosted Server fonctionne derrière un proxy inverse avec un certificat Let’s Encrypt (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik) ? Saisissez ci-dessous l’URL HTTPS publique. Le code QR sur'
    ],
    '). Running the Homey Self-Hosted Server behind a reverse proxy with a Let’s Encrypt certificate (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Enter the public HTTPS URL below. The QR code on': [
      '). Homey Self-Hosted Server läuft hinter einem Reverse Proxy mit Let’s-Encrypt-Zertifikat (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Gib unten die öffentliche HTTPS-URL ein. Der QR-Code unter',
      '). Homey Self-Hosted Server fonctionne derrière un proxy inverse avec un certificat Let’s Encrypt (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik) ? Saisissez ci-dessous l’URL HTTPS publique. Le code QR sur'
    ],
    'Leave the URL blank to use the local IP address of the Homey SHS automatically (for example,': [
      'Lass die URL leer, um automatisch die lokale IP-Adresse des Homey SHS zu verwenden (zum Beispiel',
      'Laissez l’URL vide pour utiliser automatiquement l’adresse IP locale de Homey SHS (par exemple'
    ],
    'VAPID keys are generated automatically on first launch and securely stored in': [
      'VAPID-Schlüssel werden beim ersten Start automatisch erstellt und sicher gespeichert in',
      'Les clés VAPID sont générées automatiquement au premier démarrage et stockées en toute sécurité dans'
    ],
    'as the maximum score. From second 2 until the answer time limit (20 seconds by default), the score decreases linearly to': [
      'als Höchstpunktzahl. Ab Sekunde 2 sinkt die Punktzahl bis zum Ende der Antwortzeit (standardmäßig 20 Sekunden) linear auf',
      'au maximum. À partir de la deuxième seconde et jusqu’à la fin du délai (20 secondes par défaut), le score diminue de façon linéaire jusqu’à'
    ],
    '🔔 Tip: Allow': ['🔔 Tipp: Erlaube', '🔔 Conseil : autorisez'],
    'on your phone to receive your score and the Top 3 as a push notification after each round!': [
      'auf deinem Smartphone, um nach jeder Runde deine Punktzahl und die Top 3 als Push-Benachrichtigung zu erhalten!',
      'sur votre téléphone pour recevoir votre score et le Top 3 par notification push après chaque manche !'
    ],
    'Speed bonus tip:': ['Tipp zum Geschwindigkeitsbonus:', 'Astuce pour le bonus de rapidité :'],
    '! The score decreases to 0 from seconds 2 to 20.': ['! Ab Sekunde 2 bis 20 sinkt die Punktzahl auf 0.', '! Le score diminue jusqu’à 0 entre 2 et 20 secondes.'],
    'Time limit (seconds)': ['Zeitlimit (Sekunden)', 'Limite de temps (secondes)'],
    'Max points (speed bonus: 1000 in sec 1 → 0 in sec 20)': ['Max. Punkte (Geschwindigkeitsbonus: 1000 in Sek. 1 → 0 in Sek. 20)', 'Points max. (bonus de rapidité : 1000 à la sec. 1 → 0 à la sec. 20)'],
    'Replacing removes existing quizzes; merging keeps existing quizzes and skips duplicates.': [
      'Beim Ersetzen werden vorhandene Quizze gelöscht; beim Zusammenführen bleiben sie erhalten und Duplikate werden übersprungen.',
      'Le remplacement supprime les quiz existants ; la fusion les conserve et ignore les doublons.'
    ],
    'Final score:': ['Endpunktzahl:', 'Score final :'],
    'Save failed:': ['Speichern fehlgeschlagen:', 'Échec de l’enregistrement :'],
    'Delete failed:': ['Löschen fehlgeschlagen:', 'Échec de la suppression :'],
    'Restoring backup failed:': ['Wiederherstellung fehlgeschlagen:', 'Échec de la restauration :'],
    'Unknown API path:': ['Unbekannter API-Pfad:', 'Chemin d’API inconnu :'],
    '📺 Open host (/host)': ['📺 Host öffnen (/host)', '📺 Ouvrir l’hôte (/host)'],
    '📱 Open player (/play)': ['📱 Spieler öffnen (/play)', '📱 Ouvrir le joueur (/play)'],
    'Questions (': ['Fragen (', 'Questions ('],
    'HTTPS connection': ['HTTPS-Verbindung', 'Connexion HTTPS'],
    'Built-in fallback:': ['Integrierter Fallback:', 'Solution de repli intégrée :'],
    '0 points': ['0 Punkte', '0 point'],
    'Party Quiz — Administration & Quiz Editor': ['Party Quiz — Verwaltung und Quiz-Editor', 'Party Quiz — Administration et éditeur de quiz'],
    'Support': ['Unterstützung', 'Assistance'],
    'New VAPID keys generated and saved in Homey.settings.': ['Neue VAPID-Schlüssel erstellt und in Homey.settings gespeichert.', 'Nouvelles clés VAPID générées et enregistrées dans Homey.settings.'],
    '🔔 Web Push failed: Invalid push provider.': ['🔔 Web Push fehlgeschlagen: Ungültiger Push-Anbieter.', '🔔 Échec de Web Push : fournisseur push non valide.'],
    '🔕 Push denied; change permission in your browser': ['🔕 Push abgelehnt; ändere die Berechtigung in deinem Browser', '🔕 Notifications push refusées ; modifiez l’autorisation dans votre navigateur'],
    'Sign out failed. Check your connection and try again.': ['Abmelden fehlgeschlagen. Überprüfe deine Verbindung und versuche es erneut.', 'Échec de la déconnexion. Vérifiez votre connexion et réessayez.'],
    'Administration &amp; Quiz Editor': ['Verwaltung und Quiz-Editor', 'Administration et éditeur de quiz'],
    'Current administrator password': ['Aktuelles Administratorkennwort', 'Mot de passe administrateur actuel'],
    'Unlock settings': ['Einstellungen entsperren', 'Déverrouiller les paramètres'],
    '🌐 Server & Reverse Proxy': ['🌐 Server und Reverse Proxy', '🌐 Serveur et proxy inverse'],
    '🤖 +4 Demo Players': ['🤖 +4 Demospieler', '🤖 +4 joueurs de démonstration'],
    '⏱️ Scoring:': ['⏱️ Punktevergabe:', '⏱️ Attribution des points :'],
    'then decreasing to 0 from seconds 2 to 20!': ['danach sinkt die Punktzahl ab Sekunde 2 bis 20 auf 0!', 'puis le score diminue jusqu’à 0 entre 2 et 20 secondes !'],
    '🤖 Let demo players answer': ['🤖 Demospieler antworten lassen', '🤖 Faire répondre les joueurs de démonstration'],
    '⏭️ Close question &amp; show standings': ['⏭️ Frage schließen und Zwischenstand anzeigen', '⏭️ Fermer la question et afficher le classement'],
    '✅ Correct answer &amp; standings': ['✅ Richtige Antwort und Zwischenstand', '✅ Bonne réponse et classement'],
    '🏆 View final standings &amp; winner': ['🏆 Endstand und Gewinner anzeigen', '🏆 Afficher le classement final et le gagnant'],
    '📊 Full leaderboard (climbers &amp; fallers)': ['📊 Gesamtrangliste (Auf- und Absteiger)', '📊 Classement complet (progressions et reculs)'],
    'Web Push sent 🔔': ['Web Push gesendet 🔔', 'Web Push envoyé 🔔'],
    'Previous place:': ['Vorheriger Platz:', 'Classement précédent :'],
    '• no change': ['• unverändert', '• inchangé'],
    '⚡ FIRST SECOND: 1000 PT GUARANTEED!': ['⚡ ERSTE SEKUNDE: 1000 PUNKTE GARANTIERT!', '⚡ PREMIÈRE SECONDE : 1000 POINTS GARANTIS !'],
    '⏱️ Score now decreases from 1000 to 0 (sec 2–20)': ['⏱️ Punktzahl sinkt jetzt von 1000 auf 0 (Sek. 2–20)', '⏱️ Le score diminue maintenant de 1000 à 0 (sec. 2–20)'],
    'Action failed.': ['Aktion fehlgeschlagen.', 'Échec de l’action.'],
    'no change': ['unverändert', 'inchangé'],
    '📥 Import &amp; backup': ['📥 Import und Sicherung', '📥 Importation et sauvegarde'],
    '1000 points in the first second, then decreasing to 0 from seconds 2 to 20.': [
      '1000 Punkte in der ersten Sekunde, danach sinkt die Punktzahl ab Sekunde 2 bis 20 auf 0.',
      '1000 points pendant la première seconde, puis le score diminue jusqu’à 0 entre 2 et 20 secondes.'
    ],
    '🚀 Upload &amp; import file': ['🚀 Datei hochladen und importieren', '🚀 Importer le fichier'],
    'Running Homey Self-Hosted Server (SHS) on Proxmox, Docker, or a Synology NAS? Set up a reverse proxy (for example with': [
      'Betreibst du Homey Self-Hosted Server (SHS) auf Proxmox, Docker oder einem Synology NAS? Richte einen Reverse Proxy ein (zum Beispiel mit',
      'Votre Homey Self-Hosted Server (SHS) fonctionne sur Proxmox, Docker ou un NAS Synology ? Configurez un proxy inverse (par exemple avec'
    ],
    '💡 Built-in fallback:': ['💡 Integrierter Fallback:', '💡 Solution de repli intégrée :'],
    'External server / reverse proxy URL (for QR code &amp; Web Push)': [
      'Externe Server-/Reverse-Proxy-URL (für QR-Code und Web Push)',
      'URL du serveur externe / proxy inverse (pour le code QR et Web Push)'
    ],
    'VAPID contact subject (mailto: or https:)': ['VAPID-Kontaktadresse (mailto: oder https:)', 'Coordonnées VAPID (mailto: ou https:)'],
    '💾 Save server &amp; HTTPS settings': ['💾 Server- und HTTPS-Einstellungen speichern', '💾 Enregistrer les paramètres du serveur et HTTPS'],
    'Untitled quiz': ['Unbenanntes Quiz', 'Quiz sans titre'],
    '📺 Quiz is ready in the lobby. Open /host to start!': ['📺 Das Quiz steht in der Lobby bereit. Öffne /host zum Starten!', '📺 Le quiz est prêt dans le lobby. Ouvrez /host pour le démarrer !'],
    '❌ Select a file first.': ['❌ Wähle zuerst eine Datei aus.', '❌ Sélectionnez d’abord un fichier.'],
    '❌ Select a backup file.': ['❌ Wähle eine Sicherungsdatei aus.', '❌ Sélectionnez un fichier de sauvegarde.'],
    'Preview:': ['Vorschau:', 'Aperçu :'],
    'quizzes to import,': ['Quizze zum Importieren,', 'quiz à importer,'],
    'existing quizzes,': ['vorhandene Quizze,', 'quiz existants,'],
    'duplicates,': ['Duplikate,', 'doublons,'],
    'ID conflicts.': ['ID-Konflikte.', 'conflits d’identifiants.'],
    'This will replace all existing quizzes. Are you sure?': ['Dadurch werden alle vorhandenen Quizze ersetzt. Möchtest du fortfahren?', 'Tous les quiz existants seront remplacés. Voulez-vous continuer ?'],
    'Confirm import in merge mode?': ['Import im Zusammenführungsmodus bestätigen?', 'Confirmer l’importation en mode fusion ?'],
    'Confirm import in replace mode?': ['Import im Ersetzungsmodus bestätigen?', 'Confirmer l’importation en mode remplacement ?'],
    '✅ Server URL & HTTPS settings saved.': ['✅ Server- und HTTPS-Einstellungen gespeichert.', '✅ Paramètres du serveur et HTTPS enregistrés.'],
    'Generate new VAPID keys? Existing push subscriptions will be invalidated.': ['Neue VAPID-Schlüssel generieren? Bestehende Push-Abonnements werden ungültig.', 'Générer de nouvelles clés VAPID ? Les abonnements push existants seront invalidés.'],
    '🔄 New VAPID keys generated and saved in Homey.settings.': ['🔄 Neue VAPID-Schlüssel erstellt und in Homey.settings gespeichert.', '🔄 Nouvelles clés VAPID générées et enregistrées dans Homey.settings.'],
    'Test from the Party Quiz administration panel — the Top 3 updates live! 🏆': ['Test aus der Party-Quiz-Verwaltung – die Top 3 werden live aktualisiert! 🏆', 'Test depuis le panneau d’administration Party Quiz — le Top 3 est actualisé en direct ! 🏆'],
    '🔔 Test Web Push sent to all registered players.': ['🔔 Test-Web-Push an alle registrierten Spieler gesendet.', '🔔 Notification Web Push de test envoyée à tous les joueurs inscrits.'],
    'QUESTION': ['FRAGE', 'QUESTION'],
    'OF': ['VON', 'SUR'],
    'Please try again.': ['Bitte versuche es erneut.', 'Veuillez réessayer.'],
    'Profile not cleared': ['Profil nicht gelöscht', 'Profil non effacé'],
    'Clear the player profile using the reset button.': ['Lösche das Spielerprofil über die Zurücksetzen-Schaltfläche.', 'Effacez le profil du joueur à l’aide du bouton de réinitialisation.'],
    'Player': ['Spieler', 'Joueur'],
    'You are being reconnected. Please try again afterward.': ['Du wirst erneut verbunden. Bitte versuche es danach noch einmal.', 'Reconnexion en cours. Veuillez réessayer ensuite.'],
    'Answer not sent': ['Antwort nicht gesendet', 'Réponse non envoyée'],
    'Answer locked in at': ['Antwort abgegeben um', 'Réponse enregistrée à'],
    'Within the first second! If correct, you will get the full 1000 points!': ['In der ersten Sekunde! Bei einer richtigen Antwort erhältst du die vollen 1000 Punkte!', 'Dans la première seconde ! Si votre réponse est correcte, vous remportez les 1000 points !'],
    'Waiting for the question to close to see the result...': ['Warte, bis die Frage geschlossen wird, um das Ergebnis zu sehen …', 'Attendez la fermeture de la question pour voir le résultat…'],
    'Final standings: Place': ['Endstand: Platz', 'Classement final : place'],
    'points this round': ['Punkte in dieser Runde', 'points cette manche'],
    'points earned!': ['Punkte erhalten!', 'points gagnés !'],
    'up': ['gestiegen', 'en hausse'],
    'down': ['gefallen', 'en baisse'],
    '• Position unchanged': ['• Platzierung unverändert', '• Classement inchangé'],
    '🥇 You are in first place!': ['🥇 Du bist auf dem ersten Platz!', '🥇 Vous êtes en première place !'],
    'Total:': ['Gesamt:', 'Total :'],
    '🏆 Final Top 3': ['🏆 Endgültige Top 3', '🏆 Top 3 final'],
    '🏆 Current Top 3': ['🏆 Aktuelle Top 3', '🏆 Top 3 actuel'],
    'Full final leaderboard': ['Vollständige Endrangliste', 'Classement final complet'],
    'Full leaderboard': ['Gesamtrangliste', 'Classement complet'],
    '(You)': ['(Du)', '(Vous)'],
    'Sign in again to activate push.': ['Melde dich erneut an, um Push zu aktivieren.', 'Reconnectez-vous pour activer les notifications push.'],
    'Service worker did not become active in time.': ['Der Service Worker wurde nicht rechtzeitig aktiv.', 'Le service worker ne s’est pas activé à temps.'],
    'Could not retrieve the public push key.': ['Der öffentliche Push-Schlüssel konnte nicht abgerufen werden.', 'Impossible de récupérer la clé push publique.'],
    'Public push key is missing.': ['Der öffentliche Push-Schlüssel fehlt.', 'La clé push publique est manquante.'],
    'Could not remove the old push subscription.': ['Das alte Push-Abonnement konnte nicht entfernt werden.', 'Impossible de supprimer l’ancien abonnement push.'],
    'Could not save the push subscription.': ['Das Push-Abonnement konnte nicht gespeichert werden.', 'Impossible d’enregistrer l’abonnement push.'],
    'Session ended': ['Sitzung beendet', 'Session terminée'],
    'Clear your local profile to join again.': ['Lösche dein lokales Profil, um erneut teilzunehmen.', 'Effacez votre profil local pour participer à nouveau.'],
    'The session could not be ended.': ['Die Sitzung konnte nicht beendet werden.', 'La session n’a pas pu être terminée.'],
    'No connection to the quiz server. Start the app and try again.': ['Keine Verbindung zum Quizserver. Starte die App und versuche es erneut.', 'Aucune connexion au serveur de quiz. Démarrez l’application et réessayez.'],
    'at the top!': ['an der Spitze!', 'en tête !'],
    'Remove player': ['Spieler entfernen', 'Supprimer le joueur'],
    'Removed from the quiz': ['Aus dem Quiz entfernt', 'Retiré du quiz'],
    'The host removed you from the quiz.': ['Der Host hat dich aus dem Quiz entfernt.', 'L’hôte vous a retiré du quiz.'],
    'The host removed you. Also clear your player profile using the reset button.': ['Der Host hat dich entfernt. Lösche außerdem dein Spielerprofil über die Zurücksetzen-Schaltfläche.', 'L’hôte vous a retiré du quiz. Effacez également votre profil de joueur avec le bouton de réinitialisation.'],
    'Enter your name and create a new profile to join again.': ['Gib deinen Namen ein und erstelle ein neues Profil, um erneut teilzunehmen.', 'Saisissez votre nom et créez un nouveau profil pour participer à nouveau.'],
    'Clear your player profile in your browser settings before starting again.': ['Lösche dein Spielerprofil in den Browsereinstellungen, bevor du erneut startest.', 'Effacez votre profil de joueur dans les paramètres du navigateur avant de recommencer.'],
    '⚡ You were the fastest!': ['⚡ Du warst am schnellsten!', '⚡ Vous avez été le plus rapide !'],
    'You were the first to answer correctly.': ['Du hast als Erster richtig geantwortet.', 'Vous avez été le premier à répondre correctement.'],
    'You were the first to answer correctly. Check your phone volume.': ['Du hast als Erster richtig geantwortet. Überprüfe die Lautstärke deines Smartphones.', 'Vous avez été le premier à répondre correctement. Vérifiez le volume de votre téléphone.'],
    'Test notification failed.': ['Testbenachrichtigung fehlgeschlagen.', 'Échec de la notification de test.'],
    'Test notification failed': ['Testbenachrichtigung fehlgeschlagen', 'Échec de la notification de test'],
    'Test notification sent': ['Testbenachrichtigung gesendet', 'Notification de test envoyée'],
    'Check the notification on your phone.': ['Überprüfe die Benachrichtigung auf deinem Smartphone.', 'Vérifiez la notification sur votre téléphone.'],
    'The server is not responding. Please try again.': ['Der Server antwortet nicht. Bitte versuche es erneut.', 'Le serveur ne répond pas. Veuillez réessayer.'],
    'Could not remove player profile': ['Spielerprofil konnte nicht entfernt werden', 'Impossible de supprimer le profil du joueur'],
    'Enter your name': ['Gib deinen Namen ein', 'Saisissez votre nom'],
    'Password is required.': ['Das Passwort ist erforderlich.', 'Le mot de passe est obligatoire.'],
    'Scoring': ['Punktevergabe', 'Attribution des points'],
    'Local': ['Lokal', 'Local'],
    'Backup import failed.': ['Import der Sicherung fehlgeschlagen.', 'Échec de l’importation de la sauvegarde.'],
    'Server URL & HTTPS settings saved.': ['Server- und HTTPS-Einstellungen gespeichert.', 'Paramètres du serveur et HTTPS enregistrés.'],
    'Not found.': ['Nicht gefunden.', 'Introuvable.'],
    'The answer is no longer available.': ['Die Antwort ist nicht mehr verfügbar.', 'La réponse n’est plus disponible.'],
    'No administrator password has been set. Set the initial password in the app settings.': ['Es wurde noch kein Administratorkennwort festgelegt. Lege das erste Passwort in den App-Einstellungen fest.', 'Aucun mot de passe administrateur n’a été défini. Définissez-le dans les paramètres de l’application.'],
    'No administrator password has been set. Set the initial password in the app settings.': ['Es wurde noch kein Administratorkennwort festgelegt. Lege das erste Passwort in den App-Einstellungen fest.', 'Aucun mot de passe administrateur n’a été défini. Définissez le premier mot de passe dans les paramètres de l’application.'],
    'The administrator password is incorrect.': ['Das Administratorkennwort ist falsch.', 'Le mot de passe administrateur est incorrect.'],
    'Provide a title and at least one question.': ['Gib einen Titel und mindestens eine Frage an.', 'Indiquez un titre et au moins une question.'],
    'No quiz found.': ['Kein Quiz gefunden.', 'Aucun quiz trouvé.'],
    'This player session cannot be ended.': ['Diese Spielersitzung kann nicht beendet werden.', 'Cette session de joueur ne peut pas être terminée.'],
    'Could not remove player.': ['Spieler konnte nicht entfernt werden.', 'Impossible de supprimer le joueur.'],
    'Could not remove players.': ['Spieler konnten nicht entfernt werden.', 'Impossible de supprimer les joueurs.'],
    'unknown': ['unbekannt', 'inconnu'],
    'For example': ['Zum Beispiel', 'Par exemple'],
    'For example, Sophie': ['Zum Beispiel Sophie', 'Par exemple Sophie'],
    'For example, Friday night drinks quiz': ['Zum Beispiel: Quizabend am Freitag', 'Par exemple : quiz apéro du vendredi soir'],
    'For example, 2026 Family Christmas Quiz': ['Zum Beispiel: Familien-Weihnachtsquiz 2026', 'Par exemple : quiz de Noël en famille 2026'],
    'For example, https://quiz.myhomey.com (leave blank for automatic detection)': ['Zum Beispiel https://quiz.myhomey.com (leer lassen für automatische Erkennung)', 'Par exemple https://quiz.myhomey.com (laisser vide pour la détection automatique)'],
    'https://quiz.my-domain.com': ['https://quiz.meine-domain.de', 'https://quiz.mon-domaine.fr'],
    'Scoring:': ['Punktevergabe:', 'Attribution des points :'],
    'First second': ['Erste Sekunde', 'Première seconde'],
    'Max points': ['Max. Punkte', 'Points max.'],
    'Add question': ['Frage hinzufügen', 'Ajouter une question'],
    'Temporary error. Please try again.': ['Vorübergehender Fehler. Bitte versuche es erneut.', 'Erreur temporaire. Veuillez réessayer.'],
    'Too many attempts. Try again in': ['Zu viele Versuche. Bitte erneut versuchen in', 'Trop de tentatives. Veuillez réessayer dans']
  };
  for (const [phrase, values] of Object.entries(sharedTranslations)) {
    for (const [index, locale] of ['de', 'fr'].entries()) {
      if (!Object.prototype.hasOwnProperty.call(localizedTranslations[locale], phrase)) {
        localizedTranslations[locale][phrase] = values[index];
      }
    }
  }

  for (const dictionary of Object.values(localizedTranslations)) {
    for (const [source, translated] of Object.entries(dictionary)) {
      if (source.includes('&amp;')) {
        dictionary[source.replace(/&amp;/g, '&')] = translated.replace(/&amp;/g, '&');
      }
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

  function translateEnglish(value) {
    if (!value) return value;
    value = value.replace(/\s+/g, ' ').trim();
    if (translations[value]) return translations[value];
    let match = value.match(/^❌ (.+)$/);
    if (match) {
      const message = translateEnglish(match[1]);
      if (message !== match[1]) return `❌ ${message}`;
    }
    match = value.match(/^🔔 Web Push mislukt: (.+)$/);
    if (match) return `🔔 Web Push failed: ${translateEnglish(match[1])}`;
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
      return `❌ ${actions[match[1]]}: ${translateEnglish(match[2])}`;
    }
    match = value.match(/^❌ (.+): (.+)$/);
    if (match) {
      const action = translateEnglish(`${match[1]}:`);
      return action === `${match[1]}:` ? value : `${action} ${match[2]}`;
    }
    match = value.match(/^Eindscore: (.+) punten in "(.+)" — Homey Flow 'player_won' geactiveerd!$/);
    if (match) return `Final score: ${match[1]} points in "${match[2]}" — Homey Flow 'player_won' activated!`;
    match = value.match(/^🏆 (.+) heeft gewonnen!$/);
    if (match) return `🏆 ${match[1]} won!`;
    match = value.match(/^❌ (.+) mislukt: (.+)$/);
    if (match) {
      const action = translateEnglish(`${match[1]} mislukt:`);
      return `❌ ${action} ${match[2]}`;
    }
    return value;
  }

  function translate(value) {
    if (language === 'nl' || !value) return value;
    const english = translateEnglish(value);
    if (language === 'en') return english;
    const dictionary = localizedTranslations[language];
    if (dictionary[english]) return dictionary[english];
    let match = english.match(/^❌ (.+)$/);
    if (match) {
      const message = dictionary[match[1]];
      if (message) return `❌ ${message}`;
    }
    match = english.match(/^❌ (.+ failed): (.+)$/);
    if (match) {
      const action = (dictionary[`${match[1]}:`] || match[1]).replace(/:$/, '');
      const detail = dictionary[match[2]] || match[2];
      return `❌ ${action}: ${detail}`;
    }
    match = english.match(/^([^\p{L}\p{N}]+)(.+)$/u);
    if (match && dictionary[match[2].trim()]) {
      return `${match[1]}${dictionary[match[2].trim()]}`;
    }
    match = english.match(/^Too many attempts\. Try again in (\d+) minutes\.$/);
    if (match) {
      return language === 'de'
        ? `Zu viele Versuche. Bitte versuche es in ${match[1]} Minuten erneut.`
        : `Trop de tentatives. Veuillez réessayer dans ${match[1]} minutes.`;
    }
    match = english.match(/^Questions? (\d+)(?:: (.+))?$/);
    if (match) {
      const label = match[2] ? `${match[1]}: ${match[2]}` : match[1];
      return language === 'de' ? `Frage ${label}` : `Question ${label}`;
    }
    match = english.match(/^(\d+) questions?$/);
    if (match) return language === 'de' ? `${match[1]} Fragen` : `${match[1]} questions`;
    match = english.match(/^(\d+) players removed\.$/);
    if (match) return language === 'de'
      ? `${match[1]} Spieler entfernt.`
      : `${match[1]} joueurs supprimés.`;
    match = english.match(/^Place #(\d+)$/);
    if (match) return language === 'de' ? `Platz #${match[1]}` : `Place n° ${match[1]}`;
    match = english.match(/^Previous place: #(\d+)$/);
    if (match) return language === 'de'
      ? `Vorheriger Platz: #${match[1]}`
      : `Place précédente : n° ${match[1]}`;
    match = english.match(/^Final standings: Place #(\d+)$/);
    if (match) return language === 'de'
      ? `Endstand: Platz #${match[1]}`
      : `Classement final : place n° ${match[1]}`;
    match = english.match(/^\+(\d+) points earned!$/);
    if (match) return language === 'de'
      ? `+${match[1]} Punkte erhalten!`
      : `+${match[1]} points gagnés !`;
    match = english.match(/^\+(\d+) points(?: this round)?$/);
    if (match) return language === 'de'
      ? `+${match[1]} Punkte${english.endsWith('this round') ? ' in dieser Runde' : ''}`
      : `+${match[1]} points${english.endsWith('this round') ? ' cette manche' : ''}`;
    match = english.match(/^Total: (.+) pts?$/);
    if (match) return language === 'de' ? `Gesamt: ${match[1]} Punkte` : `Total : ${match[1]} points`;
    match = english.match(/^Answer option (\d+)$/);
    if (match) return language === 'de'
      ? `Antwortmöglichkeit ${match[1]}`
      : `Choix de réponse ${match[1]}`;
    match = english.match(/^Question (\d+) (must contain exactly four string options|has an invalid correct answer|has an invalid time limit|has an invalid points value|is missing its text)\.$/);
    if (match) {
      const german = {
        'must contain exactly four string options': 'muss genau vier Textantworten enthalten',
        'has an invalid correct answer': 'hat eine ungültige richtige Antwort',
        'has an invalid time limit': 'hat ein ungültiges Zeitlimit',
        'has an invalid points value': 'hat eine ungültige Punktzahl',
        'is missing its text': 'enthält keinen Fragetext'
      };
      const french = {
        'must contain exactly four string options': 'doit contenir exactement quatre choix textuels',
        'has an invalid correct answer': 'a une bonne réponse non valide',
        'has an invalid time limit': 'a une limite de temps non valide',
        'has an invalid points value': 'a une valeur de points non valide',
        'is missing its text': 'ne contient pas de texte'
      };
      return `Question ${match[1]} ${language === 'de' ? german[match[2]] : french[match[2]]}.`;
    }
    match = english.match(/^Unsupported backup schema version: (.+)\.$/);
    if (match) return language === 'de'
      ? `Nicht unterstützte Sicherungsschemaversion: ${match[1]}.`
      : `Version de schéma de sauvegarde non prise en charge : ${match[1]}.`;
    match = english.match(/^Asset "(.+)" is missing portable data\.$/);
    if (match) return language === 'de'
      ? `Dem Asset „${match[1]}“ fehlen portable Daten.`
      : `Les données portables de la ressource « ${match[1]} » sont manquantes.`;
    match = english.match(/^(.+) \((\d+) questions?\)$/);
    if (match) return language === 'de'
      ? `${match[1]} (${match[2]} Fragen)`
      : `${match[1]} (${match[2]} questions)`;
    return english;
  }

  function translateTextNodes(root) {
    if (language === 'nl') return;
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
      const requestedLanguage = navigator.language || '';
      const response = await fetch(`/api/i18n?language=${encodeURIComponent(requestedLanguage)}`, { cache: 'no-store' });
      if (response.ok) language = (await response.json()).language;
    } catch (err) {
      const match = (navigator.language || '').toLowerCase().match(/^(nl|en|de|fr)(?:-|$)/);
      language = match ? match[1] : 'en';
    }
    if (!['nl', 'en', 'de', 'fr'].includes(language)) language = 'en';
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
