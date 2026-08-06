/* ============================================================
   iONE EnergieZentrale — Seitentexte, Deutsch.

   Nur die Werte, die von der englischen Fassung abweichen. Was hier
   fehlt, kommt aus en.js: i18n.js legt diese Datei darüber. Eine
   unvollständige Sprachdatei ist deshalb ab der ersten Zeile
   brauchbar — und genau das macht die nächste Sprache billig.

   Fachbegriffe folgen dem deutschen Heizungsbau, nicht der
   Wort-für-Wort-Übersetzung: Jahresarbeitszahl statt SCOP,
   Vorlauftemperatur, Heizlast, Pufferspeicher, Gebläsekonvektor.
   ============================================================ */

window.EZ_CONTENT_DE = {
  meta: {
    locale: 'de',
    localeName: 'Deutsch',
    title: 'iONE EnergieZentrale — die Energiezentrale für Ihr Haus',
    description:
      'Heizen, Kühlen, Warmwasser, Stromspeicher und intelligentes Energiemanagement in einem System. Wärmepumpe, Speicher, Photovoltaik und ein monatliches Energiebudget — mit Förderung nach BEG.',
  },

  legal: {
    indicative:
      'Beispielrechnung. Der endgültige Preis hängt vom Gebäude, vom Installationsaufwand, von der Finanzierungszusage, vom Energieverbrauch und von der tatsächlich bewilligten Förderung ab.',
    dataPromise:
      'Wir verwenden Ihre Angaben ausschließlich zur Vorbereitung und Abwicklung Ihres Projekts. Kundendaten werden nicht verkauft.',
  },

  nav: {
    label: 'Hauptnavigation',
    languageLabel: 'Sprache',
    links: [
      { href: '#system', label: 'System' },
      { href: '#how-it-works', label: 'Wie es funktioniert' },
      { href: '#configure', label: 'Konfigurieren' },
      { href: '#installers', label: 'Für Fachbetriebe' },
      { href: '#technology', label: 'Technologie' },
    ],
    cta: 'Haus konfigurieren',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
  },

  hero: {
    kicker: 'Hausenergiezentrale',
    titleLines: ['Angenehmes Klima', 'das ganze Jahr.'],
    lead:
      'Heizen, Kühlen, Warmwasser, Stromspeicher, intelligentes Energiemanagement und optimierte Zahlungen.',
    diagram: {
      caption: 'Energiefluss, von einer Ebene koordiniert',
      rooms: [
        { label: 'Wohnen', winter: 21, summer: 25 },
        { label: 'Schlafen', winter: 18, summer: 24 },
        { label: 'Bad', winter: 23, summer: 25 },
      ],
      roomsNote:
        'Raumsollwerte für den Winter; im Sommer hält das System 24–26 °C. Pro Raum, pro Jahreszeit.',
      batterySub: 'Speicher · Wechselrichter · MPPT',
      nodes: {
        grid: 'Netz',
        pv: 'Photovoltaik',
        battery: 'iONE Core',
        heatpump: 'Wärmepumpe',
        thermal: 'Pufferspeicher',
        dhw: 'Warmwasserspeicher',
        rooms: 'Räume',
        water: 'Warmwasser',
        controller: 'iONE Intelligence',
        app: 'App',
        appSub: 'iOS · Android',
        api: 'APIs',
        apiSub: 'PVGIS · Geokodierung · Katalog',
        service: 'Service',
        serviceSub: 'Störungen · vorausschauende Wartung',
      },
      legend: [
        { key: 'electric', label: 'Strom' },
        { key: 'thermal', label: 'Wärme' },
        { key: 'signal', label: 'Daten' },
      ],
    },
  },


  chat: {
    launcher: 'Frage zu Ihrem Haus',
    close: 'Schlie\u00dfen',
    title: 'Frage zu Ihrem Haus',
    intro:
      'Die Antworten kommen aus demselben Modell, das den Konfigurator rechnet \u2014 eine Zahl hier ist berechnet, nicht geraten.',
    examples: [
      'Haus von 1978 bei M\u00fcnchen, alter Gaskessel. Lohnt sich der Wechsel?',
      'Wie gro\u00df m\u00fcsste die W\u00e4rmepumpe f\u00fcr 160 m\u00b2 sein?',
      'Was deckt die BEG-F\u00f6rderung tats\u00e4chlich ab?',
    ],
    placeholder: 'Ihre Frage',
    inputLabel: 'Ihre Frage an den iONE Berater',
    send: 'Fragen',
    thinking: 'Wird berechnet\u2026',
    computed: 'vom Modell berechnet',
    note: 'Eine Sch\u00e4tzung aus einem Modell, kein Angebot. Ihre Eingaben werden nicht gespeichert.',
    errors: {
      generic: 'Der Berater ist nicht erreichbar. Bitte erneut versuchen.',
      too_many_requests: 'Zu viele Fragen auf einmal. Bitte eine Minute warten.',
      daily_cap_reached: 'Das Tagesbudget des Beraters ist erreicht. Bitte morgen erneut versuchen.',
      assistant_unavailable: 'Der Berater ist derzeit nicht verf\u00fcgbar.',
      question_too_long: 'Die Frage ist zu lang \u2014 bitte k\u00fcrzen.',
    },
  },

  category: {
    kicker: 'Eine andere Kategorie',
    body:
      'Die iONE EnergieZentrale führt Heiztechnik, Speicher, Tarife, Regelung und Service zu einem einzigen aufeinander abgestimmten Energiesystem zusammen.',
    columns: [
      {
        variant: 'traditional',
        label: 'Bisher üblich',
        items: [
          'Heizung einzeln',
          'Speicher einzeln',
          'Regelung einzeln',
          'Mehrere Lieferanten',
          'Unklare Gesamtkosten',
          'Service erst nach dem Ausfall',
        ],
      },
      {
        variant: 'ione',
        label: 'iONE',
        items: [
          'Eine Energiezentrale',
          'Speicher integriert',
          'Intelligente Regelung',
          'Ein digitaler Zugang',
          'Nachvollziehbare Monatsrate',
          'Vorausschauende Überwachung',
        ],
      },
    ],
  },

  system: {
    kicker: 'Das System',
    title: 'Ein System. Mehrere Energieebenen.',
    /* Derzeit nicht dargestellt; der Text bleibt, damit die Rückkehr des
       Bildes eine Markup-Änderung bleibt. */
    image: {
      alt:
        'Das iONE System: Wärmepumpe, Speicher, Warmwasser, Hydraulikmodul, Fernüberwachung, Netz, Photovoltaik und dynamische Tarife rund um die Ebene iONE Intelligence',
    },
    specsLabel: 'Eckdaten',
    lead:
      'Elf Ebenen und eine Betriebslogik. Wählen Sie eine Ebene, um zu sehen, wofür sie da ist, wie sie arbeitet und woraus sie besteht.',
    center: {
      name: 'iONE Intelligence',
      short: 'Die Betriebsebene',
      claim: 'Die Entscheidungen liegen außerhalb des Hauses — das Haus braucht kein eigenes Gehirn.',
      body:
        'Sie liest die Wettervorhersage, das Verbrauchsverhalten des Haushalts und den Strompreis und entscheidet daraus, wann der Speicher lädt, wann Warmwasser bereitet wird und wie Heizen und Kühlen gestaffelt werden. Sie erreicht jede Komponente über eine einzige Datenverbindung und arbeitet nach dem zuletzt ausgegebenen Plan weiter, wenn diese Verbindung abreißt. Raumsollwerte sind eine Eingangsgröße dieser Entscheidung, niemals eine Stellschraube darin.',
      specsLabel: 'Diese Signale liest sie',
      specs: [
        'Temperaturen',
        'Verdichterverhalten',
        'Volumenstrom',
        'Stromverbrauch',
        'Speicherzustand',
        'Betriebsarten',
        'Wettervorhersage',
        'Tarifsignale',
        'Stör- und Wartungsdaten',
      ],
    },
    nodes: [
      {
        name: 'Netz',
        short: 'Bezug',
        claim: 'Lieferant der letzten Instanz statt erste Adresse.',
        body:
          'Aus dem Netz kommt nur, was Dach und Speicher nicht decken, und zurück geht nichts: Der Ertrag geht zuerst ins Haus, dann in den Speicher, und der Wechselrichter regelt ab, sobald der Speicher voll ist. Der Anschluss bleibt damit ein gewöhnlicher Verbrauchspunkt, und die Wirtschaftlichkeit hängt an keiner Einspeisevergütung, die sich ändern lässt.',
        specs: ['Dreiphasiger Anschluss', 'Nur Bezug', 'Keine Einspeisung, keine Abhängigkeit davon'],
      },
      {
        name: 'Photovoltaik',
        short: 'Erzeugung',
        claim: 'Ausgelegt auf Ihr Dach, nicht auf einen Bundesdurchschnitt.',
        body:
          'Module mit 720 W, verteilt auf die Dachflächen, die der Konfigurator aus Form, Ausrichtung und Neigung des Gebäudes ableitet. Der Jahresertrag wird für jede Fläche einzeln aus PVGIS-Daten für die Postleitzahl berechnet — ein Ost-West-Dach wird also nicht verkauft, als zeige es nach Süden. Würde die Anlage mehr erzeugen, als Haus und Speicher aufnehmen können, sagt der Konfigurator das, statt still weitere Module hinzuzurechnen.',
        specs: ['720 W je Modul', 'Ertrag je Dachfläche, PVGIS', '0 % USt. nach §12 (3) UStG'],
      },
      {
        name: 'iONE Core',
        short: 'Speicher, Wechselrichter, MPPT, Regelung',
        claim: 'Vier Geräte in einem Gehäuse — deshalb heißt es nicht Batterie.',
        body:
          'Speicher, Hybrid-Wechselrichter, MPPT-Laderegler und die Regelung selbst teilen sich ein Gehäuse, eine Inbetriebnahme und ein Garantiegespräch. 32 kWh LFP-Zellen hinter einem dreiphasigen 12-kW-Wechselrichter reichen, um einen Tagesverbrauch von Haushalt und Wärmepumpe aus den teuren Stunden zu verschieben. Da der MPPT bereits innen sitzt, werden Module direkt angeschlossen — kein zweiter Wechselrichter, keine Neuverkabelung, wenn Photovoltaik später dazukommt.',
        specs: [
          '32 kWh nutzbar, LFP',
          'Prismatische Zellen, 314 Ah',
          'Wechselrichter 12 kW, dreiphasig',
          'MPPT integriert',
          '0 % USt. zusammen mit PV',
        ],
      },
      {
        name: 'Wärmepumpe',
        short: 'Wärmeerzeugung',
        claim: 'Ausgelegt auf die berechnete Heizlast, nicht auf das Typenschild des alten Kessels.',
        body:
          'Ein modulierender DC-Inverter-Monoblock mit Propan, dreiphasig, im Freien. Sie fährt die niedrigste Vorlauftemperatur, die die Heizflächen zulassen — bei Fußbodenheizung etwa 35 °C, höher dort, wo Heizkörper bleiben —, denn jedes Grad Vorlauftemperatur wird mit Effizienz bezahlt. Die Jahreswerte in Ihrer Rechnung stammen aus dem tatsächlich ausgewählten Gerät und nicht aus einem Prospektmittelwert.',
        specs: [
          'R290 Propan, natürliches Kältemittel',
          'Monoblock, DC-Inverter',
          '380–420 V / 50 Hz / dreiphasig',
          'Vier Leistungsklassen, 6,6–12,7 kW',
          'Erfüllt den BEG-Effizienzbonus',
        ],
      },
      {
        name: 'Hydraulikmodul',
        short: 'Hydraulik',
        claim: 'Der Technikraum kommt als ein Schrank.',
        body:
          'Pumpen, Ventile, Fühler und die Regelung, die entscheidet, welcher Kreis die Wärme bekommt, sind vormontiert und vorverdrahtet. Vor Ort werden Leitungen und ein Kabel angeschlossen, statt ein hydraulisches Schema aus Einzelteilen zu bauen. Genau das macht die nächste Installation gleich der letzten — und einen festen Installationspreis überhaupt erst möglich.',
        specs: ['CGH-06HR150', 'CAREL-Regelung', 'Vormontiert, vorverdrahtet'],
      },
      {
        name: 'Pufferspeicher',
        short: 'Wärmepuffer',
        claim: 'Wärme wird erzeugt, wenn Strom günstig ist, und abgegeben, wenn das Haus sie braucht.',
        body:
          'Ein 200-Liter-Puffer sitzt zwischen Wärmepumpe und Heizkreisen bei rund 45 °C. Er lässt die Pumpe laufen, während die Sonne auf dem Dach steht oder der Preis niedrig ist, und das Haus Stunden später davon zehren. Und er entkoppelt die Pumpe von den Kreisen, damit der Verdichter bei kleiner Wärmeanforderung nicht taktet — Takten ist das, was einen Verdichter verschleißt, lange bevor seine Betriebsstunden erreicht sind.',
        specs: ['200 l', 'ca. 45 °C', 'Wird ausschließlich von der Wärmepumpe geladen'],
      },
      {
        name: 'Warmwasserspeicher',
        short: 'Trinkwarmwasser',
        claim: 'Eine Dusche, die funktioniert — zu einem Zeitpunkt, den das System wählt.',
        body:
          'Trinkwarmwasser wird getrennt vom Heizungspuffer und wärmer bevorratet, damit das Hygieneprogramm bei der Temperatur laufen kann, die die Norm verlangt, und ein Vollbad die Heizseite nicht leert. Wann nachgeheizt wird, entscheidet das System: in der Regel bei Solarüberschuss, sonst in den günstigsten Stunden vor dem Morgen.',
        specs: ['ca. 50 °C bevorratet', 'ca. 40 °C an der Zapfstelle', 'Nachheizen nach Überschuss oder Preis'],
      },
      {
        name: 'Heizen und Kühlen',
        short: 'Wärmeübergabe',
        claim: 'Derselbe Kreis, der im Winter heizt, kühlt im Sommer.',
        body:
          'Fußbodenkreise und Gebläsekonvektoren können beides; Heizkörper können nur heizen, weil ein gekühlter Heizkörper auf den Boden kondensiert. Gebläsekonvektoren sind die einzige Heizfläche, die wir liefern — wo bereits Fußbodenheizung oder Heizkörper vorhanden sind, schließen wir daran an, statt sie zu ersetzen, und der Konfigurator fragt vor jeder Preisangabe, welcher Fall vorliegt.',
        specs: [
          'Gebläsekonvektoren von uns',
          'Vorhandene Kreise werden übernommen',
          'Heizkörper heizen nur',
          'Sollwerte pro Raum, pro Jahreszeit',
        ],
      },
      {
        name: 'Dynamische Stromtarife',
        short: 'Marktsignal',
        claim: 'Der Preis wird zum Fahrplan statt zur Überraschung am Monatsende.',
        body:
          'Bei einem stündlichen Tarif verschiebt die Betriebsebene die flexiblen Lasten — Speicherladung, Warmwasser, Puffer — in die günstigen und aus den teuren Stunden. Was nicht flexibel ist, bleibt, wo es ist. Komfort ist nicht der verstellbare Teil der Rechnung.',
        specs: ['Stündliches Preissignal', 'Flexible Lasten werden verschoben', 'Sollwerte bleiben unangetastet'],
      },
      {
        name: 'App',
        short: 'Ihre Oberfläche',
        claim: 'Ein Bildschirm für das ganze Haus.',
        body:
          'Sollwerte Raum für Raum, was das System gerade tut und warum, und der laufende Monat gegen die Schätzung, die Sie erhalten haben. Die App spricht mit der Betriebsebene, nicht mit den Geräten — das Haus verhält sich also gleich, ob jemand hinsieht oder nicht.',
        specs: ['iOS und Android', 'Sollwerte je Raum', 'Monat gegen die Schätzung'],
      },
      {
        name: 'Service und Überwachung',
        short: 'Betrieb',
        claim: 'Der Einsatz wird geplant, bevor das Haus kalt wird.',
        body:
          'Jede Komponente meldet an die Betriebsebene, und die Betriebsebene meldet an den Fachbetrieb, der für die Anlage zuständig ist. Zwei Arten von Nachricht gehen über diese Verbindung: was ausgefallen ist, mit Komponente und Adresse, und was auszufallen droht — ein Verdichter, der mehr Strom zieht als früher, ein Puffer, der schneller auskühlt als im letzten Winter.',
        specs: ['Störung mit Komponente und Adresse', 'Abweichung vor dem Ausfall', 'Geplante statt Notfalleinsätze'],
      },
    ],
  },

  configurator: {
    kicker: 'Konfigurieren',
    title: 'Anlage · Kosten · Rate',
    lead:
      'Dreizehn Fragen. Das Modell legt die Anlage aus, bepreist sie aus dem Katalog und rechnet sie in eine Monatsrate um. Kontaktdaten kommen zuletzt, und nur, um das Ergebnis zu sichern.',
    stepLabel: 'Schritt',
    of: 'von',
    back: 'Zurück',
    next: 'Weiter',
    finish: 'Konfiguration anzeigen',
    restart: 'Neu beginnen',
    answersTitle: 'Ihre Angaben',
    change: 'Ändern',
    clear: 'Löschen',
    notAnswered: 'nicht angegeben',
    panelTitle: 'Vorläufige Konfiguration',
    panelHint: 'Aktualisiert sich mit jeder Antwort.',
    panelEmpty: 'Ab der ersten Antwort erscheint hier die Konfiguration.',
    estimateTag: 'Schätzung',
    steps: [
      {
        short: 'Postleitzahl',
        question: 'STANDORT',
        help: 'Die Postleitzahl legt die Klimaannahmen fest. Mehr wird daraus nicht abgeleitet.',
        placeholder: 'z. B. 10999',
        inputLabel: 'Postleitzahl',
      },
      {
        short: 'Gebäudeart',
        question: 'Um was für ein Haus handelt es sich?',
        options: [
          { label: 'Freistehendes Einfamilienhaus' },
          { label: 'Doppelhaushälfte' },
          { label: 'Reihenhaus' },
          { label: 'Wohnung oder anderes' },
        ],
      },
      {
        short: 'Beheizte Fläche',
        question: 'Wie groß ist die beheizte Fläche?',
        help: 'Beheizte Wohnfläche in m².',
        unit: 'm²',
        inputLabel: 'Beheizte Fläche in Quadratmetern',
      },
      {
        short: 'Baujahr',
        question: 'Wann wurde ungefähr gebaut?',
        options: [
          { label: 'Vor 1979' },
          { label: '1979 – 1994' },
          { label: '1995 – 2009' },
          { label: '2010 oder später' },
        ],
      },
      {
        short: 'Dämmung',
        question: 'Wie gut ist das Gebäude gedämmt?',
        options: [
          { label: 'Ursprünglich / kaum gedämmt' },
          { label: 'Teilweise saniert' },
          { label: 'Gut gedämmt' },
          { label: 'Neubau oder Effizienzhaus' },
        ],
      },
      {
        short: 'Heizung heute',
        question: 'Womit wird heute geheizt?',
        options: [
          { label: 'Gaskessel, über 20 Jahre alt' },
          { label: 'Gaskessel, bis 20 Jahre alt' },
          { label: 'Öl' },
          { label: 'Direktstrom' },
          { label: 'Pellets / Holz' },
          { label: 'Kohle' },
          { label: 'Vorhandene Wärmepumpe' },
        ],
      },
      {
        short: 'Wärmeübergabe',
        question: 'Was gibt die Wärme heute in den Räumen ab?',
        options: [
          { label: 'Fußbodenheizung' },
          { label: 'Heizkörper' },
          { label: 'Gebläsekonvektoren' },
          { label: 'Gemischt' },
        ],
      },
      {
        short: 'Heizflächen',
        question: 'Daran anschließen oder Gebläsekonvektoren ergänzen?',
        help:
          'Gebläsekonvektoren sind die einzige Heizfläche, die wir liefern — Fußböden verlegen und Heizkörper setzen wir nicht. Vorhandene Kreise übernehmen wir, wie sie sind.',
        options: [{ label: 'An Vorhandenes anschließen' }, { label: 'Gebläsekonvektoren ergänzen' }],
      },
      {
        short: 'Photovoltaik',
        question: 'Gibt es eine Photovoltaikanlage?',
        options: [
          { label: 'Ja' },
          { label: 'Nein' },
          {
            label: 'Geplant',
            info: {
              title: 'Daraus folgen zwei Dinge',
              body:
                'Steuer: Nach §12 (3) UStG werden Lieferung und Installation einer Photovoltaikanlage samt Speicher für ein Wohngebäude mit 0 % besteuert. Ihr Speicher verlässt unser Angebot deshalb ohne Umsatzsteuer — der Betrag erscheint in der Rechnung als „Speicher zu 0 % USt.“.',
              body2:
                'Technik: Wir liefern den Speicher mit integriertem MPPT-Laderegler. Kommen die Module später, werden sie direkt angeschlossen — kein zweiter Wechselrichter, keine Neuverkabelung, keine Improvisation auf der Baustelle.',
            },
          },
        ],
      },
      {
        short: 'Dachform',
        question: 'Welche Form hat das Dach?',
        help: 'Sie bestimmt, wie viele Flächen es gibt und wohin jede zeigt.',
        options: [
          { label: 'Zwei Flächen (Satteldach)' },
          { label: 'Vier Flächen (Walmdach)' },
          { label: 'Eine Fläche (Pultdach)' },
          { label: 'Flachdach' },
        ],
      },
      {
        short: 'Ausrichtung',
        question: 'Wohin zeigt die Hauptfläche?',
        help:
          'Bei zwei oder vier Flächen leiten wir die übrigen daraus ab — ein Satteldach nach Osten hat auch eine Westseite, und wir rechnen beide.',
        options: [
          { label: 'Süden' },
          { label: 'Südosten' },
          { label: 'Südwesten' },
          { label: 'Osten' },
          { label: 'Westen' },
          { label: 'Norden' },
          { label: 'Flachdach' },
        ],
      },
      {
        short: 'Dachneigung',
        question: 'Wie steil ist es?',
        options: [
          { label: 'Flach oder nahezu flach' },
          { label: 'Flach geneigt, etwa 20°' },
          { label: 'Üblich, etwa 35°' },
          { label: 'Steil, etwa 45°' },
        ],
      },
      {
        short: 'Grundfläche',
        question: 'Wie groß ist das Haus im Grundriss?',
        help:
          'Außenmaße des Gebäudes in Metern. Daraus und aus der Dachform ergibt sich, wie viele Module physisch passen.',
        fields: [{ label: 'Länge, m' }, { label: 'Breite, m' }],
      },
      {
        short: 'Module',
        question: 'Wie viele Module?',
        help:
          'Unser Modul hat 720 W. Die Anlagengröße entscheidet zugleich über den MPPT — der Laderegler lässt sich erst wählen, wenn die Modulzahl feststeht.',
        unit: 'Module',
        inputLabel: 'Anzahl der Photovoltaikmodule',
      },
      {
        short: 'Installation',
        question: 'Sollen wir die Installation übernehmen?',
        help:
          'Im Neubau montiert oft das Baustellenteam, in der Sanierung haben Sie vielleicht eigene Handwerker. Dann bieten wir nur die Anlage an.',
        options: [
          { label: 'Ja, zertifizierte Installation organisieren' },
          { label: 'Nein, eigene Handwerker installieren' },
        ],
      },
      {
        short: 'Selbstnutzung',
        question: 'Bewohnen Sie das Haus selbst?',
        help: 'Zwei Boni der deutschen Förderung sind selbstnutzenden Eigentümern vorbehalten.',
        options: [
          { label: 'Ja, ich wohne hier' },
          { label: 'Nein, vermietet oder Zweitwohnsitz' },
        ],
      },
      {
        short: 'Einkommensbonus',
        question: 'Liegt das zu versteuernde Haushaltseinkommen bei bis zu 40.000 € im Jahr?',
        help:
          'Das schaltet weitere 30 % der deutschen Förderung frei. Antworten Sie nur, wenn es berücksichtigt werden soll — gespeichert wird die Angabe erst, wenn Sie die Konfiguration sichern.',
        options: [{ label: 'Ja' }, { label: 'Nein' }, { label: 'Lieber nicht angeben' }],
      },
      {
        short: 'Energiekosten heute',
        question: 'Was kostet Energie den Haushalt heute?',
        help: 'Heizung und Strom zusammen, € pro Monat. Leer lassen, dann schätzen wir.',
        unit: '€ / Monat',
        inputLabel: 'Heutige Energiekosten pro Monat in Euro',
      },
    ],
    result: {
      systemHeading: 'Empfohlene Konfiguration',
      costHeading: 'Wirtschaftlichkeit, orientierend',
      comparisonHeading: 'Monatlicher Vergleich',
      labels: {
        heatPump: 'Leistungsklasse Wärmepumpe',
        designLoad: 'Berechnete Heizlast',
        thermalStorage: 'Pufferspeicher',
        battery: 'Speicher',
        fanCoils: 'Gebläsekonvektoren',
        flowTemp: 'Auslegungs-Vorlauftemperatur',
        scop: 'Jahresarbeitszahl',
        equipment: 'Anlage',
        installation: 'Installation',
        publicSupport: 'Vorläufige Förderung',
        financing: 'Finanzierungsrate',
        energy: 'Energiekosten',
        monthlyTotal: 'Monatliches Energiebudget gesamt',
        current: 'Ihre heutigen Kosten',
        withIone: 'Mit iONE',
        vatNote: 'Alle Preise inklusive Umsatzsteuer.',
        demoPrices: 'Demonstrationspreise — der Produktkatalog ist noch nicht angebunden.',
        catalogPrices: 'Bepreist aus dem aktuellen Produktkatalog.',
        installEstimated:
          'Die Installation ist im Katalog noch nicht bepreist — sie erscheint als geschätzter Anteil der Anlagenkosten.',
        installExcluded:
          'Nur Anlage. Unser Techniker prüft die fertige Installation dennoch und nimmt sie ab, damit die Garantie greift.',
        installSurvey:
          'Die Installation ist vorläufig: Den endgültigen Umfang legt eine Begehung vor Ort fest, denn Leitungswege und Zustand des Bestands sind aus der Ferne nicht zu beurteilen.',
        commissioning: 'Abnahme und Inbetriebnahme',
        vatRelief: 'PV-Anteil zu 0 % USt. (Speicher, Module, MPPT)',
        solarPanels: 'Photovoltaikmodule',
        arrayKw: 'Anlagenleistung',
        mppt: 'MPPT-Laderegler',
        mpptPending: 'wird noch gewählt',
        panelSize: 'Modul',
        recommend: 'Wir empfehlen',
        recommendUnit: 'Module',
        roofFits: 'Passt auf dieses Dach',
        roofSurfaces: 'Module je Fläche',
        roofLimited:
          'Auf das Dach passen weniger Module als angefragt — die Anzahl wurde entsprechend verringert.',
        aspectNames: {
          0: 'Süden',
          45: 'Südwesten',
          90: 'Westen',
          135: 'Nordwesten',
          180: 'Norden',
          '-45': 'Südosten',
          '-90': 'Osten',
          '-135': 'Nordosten',
        },
        recommendWhy:
          'die größte Anlage, die dieses Haus noch aufnehmen kann — darüber hinaus würde der Wechselrichter abregeln, statt den Ertrag zu nutzen',
        solarYield: 'Ertrag an dieser Postleitzahl',
        pvProduction: 'Anlagenertrag',
        pvSelfUsed: 'Im Haus genutzt',
        pvCurtailed: 'Nicht geerntet (Speicher voll)',
        pvNoExport:
          'Die Anlage speist nicht ins Netz ein. Der Ertrag geht zuerst ins Haus, dann in den Speicher; ist dieser voll, regelt der Wechselrichter ab.',
        pvOversized:
          'Mehr als ein Viertel dieser Anlage ließe sich nicht nutzen. Weniger Module wären wirtschaftlicher.',
        pvSource: 'Ertrag aus PVGIS (Europäische Kommission, JRC) für',
        pvMounting: 'feste Aufständerung, optimale Neigung',
        notPriced: 'In der Konfiguration enthalten, aber noch nicht bepreist:',
        monthlyInstalment: 'Monatsrate',
        supportSelfClaim: 'Förderung, die Sie selbst beantragen',
        supportBreakdown: 'So kommt der Fördersatz zustande',
        supportEligible: 'Förderfähige Kosten (BEG)',
        supportExcluded: 'Nicht förderfähig: Speicher und Wechselrichter',
        supportCapped: 'Die förderfähigen Kosten sind je Wohneinheit auf 30.000 € begrenzt.',
        supportScheme:
          'Heizungsförderung nach BEG (KfW 458). Die Sätze addieren sich und sind auf 70 % gedeckelt.',
        electricityAside: 'Der Strom für die Anlage wird gesondert geschätzt mit',
        todayAside: 'heute kostet Sie Energie',
        saleNote:
          'Verkauf ohne Installation: Der volle Preis wird finanziert, die Förderung ist nicht abgezogen — Sie beantragen sie selbst und sie wird an Sie ausgezahlt. Unser Techniker prüft und nimmt die Anlage ab, damit die Garantie greift.',
        partialCatalog: 'Weiterhin aus dem Demonstrationsmodell bepreist:',
        kindNames: {
          heat_pump: 'Wärmepumpe',
          thermal_storage: 'Pufferspeicher',
          battery: 'Speicher',
          fan_coil: 'Gebläsekonvektoren',
          solar_panel: 'Photovoltaikmodule',
          mppt: 'MPPT-Laderegler',
          controller: 'Regelung',
        },
        sizeCapped:
          'Das Gebäude braucht mehr Leistung als das größte Gerät im Katalog — eine technische Prüfung ist erforderlich.',
        saving: 'Geschätzte Ersparnis',
        increase: 'Geschätzte Mehrkosten',
        perMonth: '/ Monat',
      },
      assumptionsToggle: 'Annahmen dieser Schätzung',
      modelNote:
        'Erstellt von einem lokalen Demonstrationsmodell. Bankprüfung und Tarifdaten sind noch nicht angebunden.',
      save: 'Konfiguration sichern',
    },
    contact: {
      heading: 'Diese Konfiguration sichern',
      body:
        'Wir bewahren die Konfiguration auf und melden uns mit einem technisch geprüften Angebot.',
      fields: { name: 'Name', email: 'E-Mail', phone: 'Telefon (optional)' },
      submit: 'Konfiguration sichern',
      cancel: 'Noch nicht',
      success: 'Konfiguration gesichert. Wir melden uns.',
      error: 'Die Konfiguration konnte nicht gesichert werden. Bitte erneut versuchen.',
    },
  },

  economics: {
    kicker: 'Monatliche Wirtschaftlichkeit',
    title: 'Vergleichen Sie das monatliche Energiebudget — nicht nur den Anlagenpreis.',
    lead:
      'Beispielhaft ein gut gedämmtes Doppelhaus mit 120 m², Fußbodenheizung und Photovoltaik auf dem Dach.',
    toggle: { current: 'Heutiges System', ione: 'iONE System' },
    current: {
      label: 'Heute',
      items: ['Heizung', 'Haushaltsstrom', 'Keine Kühlung', 'Unvorhersehbare Wartung'],
    },
    ione: {
      label: 'iONE Beispiel',
      items: ['Finanzierung der Anlage', 'Optimierter Strom', 'Heizen und Kühlen', 'Digitale Überwachung'],
    },
    resultPrefix: 'Rund',
    resultSuffix: '/Monat im Beispielfall',
  },

  installers: {
    kicker: 'Lieferung und Partner',
    title: 'Vor Ort installiert und betreut.',
    body:
      'iONE koordiniert unabhängige, qualifizierte Installations- und Servicebetriebe über einen einheitlichen digitalen Ablauf.',
    steps: [
      'Digitale Konfiguration',
      'Technische Prüfung',
      'Finanzierung und Förderung',
      'Lieferung',
      'Zertifizierte Installation',
      'Inbetriebnahme',
      'Laufende Überwachung',
      'Vorausschauende Servicemeldung',
    ],
    note: 'Der Start erfolgt mit ausgewählten regionalen Fachbetrieben.',
    partnersKicker: 'Für Fachbetriebe',
    partnersTitle: 'Ein besseres Geschäftsmodell für Installationsbetriebe.',
    partnersBody:
      'Ein standardisiertes System, ein digitaler Ablauf und ein neues Servicemodell.',
    items: [
      'Standardisierte Anlagenkonfigurationen',
      'Klar abgegrenzter Leistungsumfang',
      'Verlässlicher Zahlungsablauf',
      'Wachsendes wiederkehrendes Servicegeschäft',
      'Schulung und technische Unterstützung',
    ],
    cta: 'Informationen für Fachbetriebe',
    modal: {
      heading: 'Informationen für Fachbetriebe',
      body:
        'Erzählen Sie uns von Ihrem Betrieb, und wir senden Ihnen die technischen und kaufmännischen Unterlagen zum Partnerprogramm.',
      fields: { company: 'Firma', name: 'Ansprechpartner', email: 'E-Mail', region: 'Region' },
      submit: 'Unterlagen anfordern',
      cancel: 'Schließen',
      success: 'Vielen Dank. Ihre Anfrage ist eingegangen.',
      error: 'Die Anfrage konnte nicht gesendet werden. Bitte erneut versuchen.',
    },
  },

  technology: {
    kicker: 'Technologie',
    title: 'Europäische Integration. Zugang zu globaler Technik.',
    body:
      'iONE ist als unabhängige Technologieplattform angelegt. Zertifizierte Komponenten können von europäischen und globalen Fertigungspartnern kommen, während Integration, Software, Finanzierung, Installationskoordination und Kundenbetreuung für den europäischen Markt geführt werden.',
    criteria:
      'Ausgewählt wird nach technischer Leistung, europäischer Zertifizierung, dokumentierter Anbindbarkeit, Servicefähigkeit, langfristiger Verfügbarkeit und Wirtschaftlichkeit.',
    layers: [
      { label: 'Zertifizierte OEM-Partner', note: 'Geprüfte Komponentenquellen' },
      { label: 'Integration und Validierung', note: 'Systemarchitektur, Prüfung und Qualitätssicherung' },
      { label: 'Europäische Cloud', note: 'Betrieb und Daten' },
      { label: 'Europäische Finanzierung', note: 'Anlage wird zur Monatsrate' },
      { label: 'Regionale Fachbetriebe', note: 'Installation, Inbetriebnahme, Service' },
      { label: 'Ein Kundenprodukt', note: 'Ein Vertrag, eine Plattform, eine Monatsrate' },
    ],
    evaluation:
      'Die Plattform ist darauf ausgelegt, qualifizierte Technik mehrerer OEM-Hersteller zu integrieren. Strategische Technologiepartnerschaften werden derzeit geprüft.',
  },

  footer: {
    tagline: 'Unabhängige europäische Plattform für Hausenergie.',
    columns: [
      {
        heading: 'Produkt',
        links: [
          { label: 'System' },
          { label: 'Konfigurieren' },
          { label: 'Technologie' },
        ],
      },
      { heading: 'Partner', links: [{ label: 'Fachbetriebe' }] },
      { heading: 'Rechtliches', links: [{ label: 'Datenschutz' }, { label: 'Impressum' }] },
    ],
    legal: 'G.T. GmbH · Berlin',
  },
};
