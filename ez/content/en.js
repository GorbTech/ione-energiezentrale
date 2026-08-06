/* ============================================================
   iONE EnergieZentrale — page copy, English.

   Every string on the page lives here. To add German, copy this
   file to de.js, translate the values, keep the keys, and register
   it in i18n.js. Nothing in the components hard-codes prose.
   ============================================================ */

window.EZ_CONTENT_EN = {
  meta: {
    locale: 'en',
    localeName: 'English',
    title: 'iONE EnergieZentrale — one home energy system',
    description:
      'Heating, cooling, hot water, storage and intelligent energy management — one home energy system. Comfortable climate all year round.',
  },

  brand: { mark: 'iONE', product: 'EnergieZentrale' },

  /* Two sentences that appear in more than one place. Kept once so that
     editing the disclaimer cannot leave a second, older copy behind. */
  legal: {
    indicative:
      'Indicative example. Final pricing depends on the building, installation requirements, financing approval, energy use and available public support.',
    dataPromise:
      'We use your information only to prepare and manage your requested project. We do not sell customer data.',
  },

  nav: {
    label: 'Main navigation',
    languageLabel: 'Language',
    links: [
      { href: '#system', label: 'System' },
      { href: '#how-it-works', label: 'How it works' },
      { href: '#configure', label: 'Configure' },
      { href: '#installers', label: 'For installers' },
      { href: '#technology', label: 'Technology' },
    ],
    cta: 'Configure my home',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },

  hero: {
    kicker: 'Home energy center',
    titleLines: ['Comfortable climate', 'all year round.'],
    /* Set in capitals by the stylesheet, not here, so a translation can opt
       out and a screen reader still gets ordinary words. */
    lead:
      'Heating, cooling, hot water, energy storage, intelligent energy management and payment optimization.',
    diagram: {
      caption: 'Energy flow, coordinated by one controller',
      /* Room set-points are what the system actually holds: warm where you
         live, cooler where you sleep, and a summer band that stays close to
         the outside rather than fighting it. */
      rooms: [
        { label: 'Living', winter: 21, summer: 25 },
        { label: 'Bedroom', winter: 18, summer: 24 },
        { label: 'Bathroom', winter: 23, summer: 25 },
      ],
      roomsNote: 'Room set-points for winter; in summer the system holds 24–26 °C. Per room, per season.',
      /* Two vessels, two jobs: the buffer carries heating water at the flow
         temperature the emitters need, the cylinder holds domestic hot water
         higher so a shower works and the hygiene cycle can run. */
      /* One enclosure: cells, hybrid inverter, MPPT and the controller. */
      batterySub: 'storage · inverter · MPPT',
      thermalTemp: '45 °C',
      dhwTemp: '50 °C',
      /* What comes out of the tap; the store is held higher so there is a
         reserve and so the hygiene cycle can run. */
      waterTemp: '40 °C',
      nodes: {
        grid: 'Grid',
        pv: 'Solar',
        battery: 'iONE Core',
        heatpump: 'Heat pump',
        thermal: 'Thermal storage',
        dhw: 'Hot-water tank',
        rooms: 'Rooms',
        water: 'Hot water',
        controller: 'iONE Intelligence',
        app: 'App',
        appSub: 'iOS · Android',
        api: 'APIs',
        apiSub: 'PVGIS · geocoding · catalogue',
        service: 'Service',
        serviceSub: 'faults · predictive maintenance',
      },
      legend: [
        { key: 'electric', label: 'Electricity' },
        { key: 'thermal', label: 'Heat' },
        { key: 'signal', label: 'Data' },
      ],
    },
  },


  /* ---- the consultant ------------------------------------------------ */
  chat: {
    launcher: 'Ask about your house',
    close: 'Close',
    title: 'Ask about your house',
    intro:
      'Answers come from the same model that prices the configurator, so a figure here is calculated rather than guessed.',
    examples: [
      'I have a 1978 house near Munich with an old gas boiler. Is it worth changing?',
      'How large a heat pump would a 160 m\u00b2 house need?',
      'What does the German subsidy actually cover?',
    ],
    placeholder: 'Your question',
    inputLabel: 'Your question for the iONE consultant',
    send: 'Ask',
    thinking: 'Calculating\u2026',
    computed: 'calculated by the engine',
    note: 'An estimate from a model, never a quotation. Nothing you type is stored.',
    errors: {
      generic: 'The consultant could not be reached. Please try again.',
      too_many_requests: 'Too many questions at once. Please wait a minute.',
      daily_cap_reached: 'The consultant has reached its daily budget. Please try again tomorrow.',
      assistant_unavailable: 'The consultant is unavailable at the moment.',
      question_too_long: 'That question is too long \u2014 please shorten it.',
    },
  },

  /* ---- 3. Category shift ------------------------------------------- */
  category: {
    kicker: 'A different category',
    body:
      'iONE EnergieZentrale combines heating equipment, storage, tariffs, controls and service into a single coordinated energy system.',
    columns: [
      {
        variant: 'traditional',
        label: 'Traditional',
        items: [
          'Separate heating system',
          'Separate battery',
          'Separate controls',
          'Multiple suppliers',
          'Unclear total cost',
          'Reactive service',
        ],
      },
      {
        variant: 'ione',
        label: 'iONE',
        items: [
          'One Home Energy Center',
          'Integrated storage',
          'Intelligent control',
          'One digital experience',
          'Transparent monthly estimate',
          'Predictive monitoring',
        ],
      },
    ],
  },

  /* ---- 4. Product system -------------------------------------------- */
  system: {
    kicker: 'The system',
    title: 'One system. Multiple energy layers.',
    /* Not rendered at the moment — the section shows the layer picker alone.
       Kept so putting it back is a markup change, not a hunt for the file. */
    image: {
      webp: '/assets/img/ione-all-in-one.webp',
      fallback: '/assets/img/ione-all-in-one.jpg',
      alt:
        'The iONE system: heat pump, battery, hot water, integral hydronic tank, remote monitoring, grid, solar panels and dynamic tariffs around the iONE Intelligence layer',
    },
    specsLabel: 'Key data',
    lead:
      'Eleven layers and one operating logic. Select a layer to see what it is for, how it works and what it is made of.',
    /* Every layer reads the same way: what it is for, how it does it, and
       the hard data underneath. No layer claims a number we cannot show. */
    center: {
      id: 'intelligence',
      name: 'iONE Intelligence',
      short: 'The operating layer',
      claim: 'The decisions live outside the house, so the house does not need a brain of its own.',
      body:
        'It reads the weather forecast, the household\u2019s own consumption pattern and the price of electricity, then decides when the battery charges, when water is heated and how heating and cooling are staged. It reaches every component over a single data link and keeps working on the last plan it issued if that link drops. Room set-points are an input to the decision, never a variable in it.',
      specsLabel: 'Signals it reads',
      specs: [
        'Temperatures',
        'Compressor performance',
        'Water flow',
        'Electricity consumption',
        'Battery status',
        'Operating modes',
        'Weather forecast',
        'Tariff signals',
        'Fault and maintenance data',
      ],
    },
    /* Order follows the energy: what supplies, what stores, what generates
       heat, what distributes it, what decides, who watches. Names are the
       names used on the schematic in the hero \u2014 one thing, one word. */
    nodes: [
      {
        id: 'grid',
        name: 'Grid',
        short: 'Supply',
        claim: 'A supplier of last resort rather than the default one.',
        body:
          'The house takes from the grid only what the roof and the battery cannot cover, and it sends nothing back: production goes to the house first, then into storage, and the inverter throttles once storage is full. The connection therefore stays an ordinary consumption point, and the yield calculation never depends on a feed-in tariff somebody can change.',
        specs: ['Three-phase connection', 'Import only', 'No export, no feed-in dependency'],
      },
      {
        id: 'solar',
        name: 'Solar panels',
        short: 'Generation',
        claim: 'Sized to the roof you have, not to a national average.',
        body:
          'Modules of 720 W laid out across the surfaces the configurator derives from the shape, orientation and pitch of the building. Annual yield is calculated for each surface separately from PVGIS data for the postcode, so an east\u2013west roof is not sold as if it faced south. Where the array would produce more than the house and battery can absorb, the configurator says so instead of quietly adding panels.',
        specs: ['720 W per module', 'Yield per surface, PVGIS', '0 % VAT under \u00a712 (3) UStG'],
      },
      {
        id: 'core',
        name: 'iONE Core',
        short: 'Storage, inverter, MPPT, control',
        claim: 'Four devices in one enclosure \u2014 which is why it is not called a battery.',
        body:
          'Battery, hybrid inverter, MPPT solar charge controller and the controller itself share one housing, one commissioning and one warranty conversation. 32 kWh of LFP cells behind a three-phase 12 kW inverter is enough to carry a day of household and heat-pump consumption out of the expensive hours. Because the MPPT is already inside, panels connect straight to it \u2014 no second inverter and no rewiring when solar is added later.',
        specs: [
          '32 kWh usable, LFP',
          '314 Ah prismatic cells',
          '12 kW inverter, three-phase',
          'MPPT integrated',
          '0 % VAT when supplied with PV',
        ],
      },
      {
        id: 'heatpump',
        name: 'Heat pump',
        short: 'Heat generation',
        claim: 'Sized to the building\u2019s calculated load, not to the boiler it replaces.',
        body:
          'A modulating DC-inverter monoblock on propane, three-phase, outdoors. It runs at the lowest flow temperature the emitters allow \u2014 about 35 \u00b0C on underfloor circuits, higher where radiators stay \u2014 because every degree of flow temperature is paid for in efficiency, and the seasonal figures in your estimate are taken from the model actually selected rather than from a brochure average.',
        specs: [
          'R290 propane, natural refrigerant',
          'Monoblock, DC inverter',
          '380\u2013420 V / 50 Hz / three-phase',
          'Four output classes, 6.6\u201312.7 kW',
          'Earns the BEG efficiency bonus',
        ],
      },
      {
        id: 'hydronic',
        name: 'Integral hydronic tank',
        short: 'Hydraulics',
        claim: 'The plant room arrives as one cabinet.',
        body:
          'Pumps, valves, sensors and the controller that decides which circuit receives the heat come pre-assembled and pre-wired. On site the work is connecting pipes and a cable rather than building a hydraulic scheme from parts, which is what makes the next installation the same as the last one \u2014 and what makes a fixed installation price possible at all.',
        specs: ['CGH-06HR150', 'CAREL controller', 'Pre-assembled, pre-wired'],
      },
      {
        id: 'thermal',
        name: 'Thermal storage',
        short: 'Heat buffer',
        claim: 'Heat made when electricity is cheap, spent when the house asks for it.',
        body:
          'A 200-litre buffer sits between the heat pump and the heating circuits at about 45 \u00b0C. It lets the pump run while the sun is on the roof or the price is low and the house draw hours later, and it decouples the pump from the circuits so the compressor does not short-cycle when the heat demand is small \u2014 short cycling being what wears a compressor out long before its hours are up.',
        specs: ['200 l', '\u2248 45 \u00b0C', 'Charged by the heat pump only'],
      },
      {
        id: 'dhw',
        name: 'Hot-water tank',
        short: 'Domestic hot water',
        claim: 'A shower that works, on a schedule the system chooses.',
        body:
          'Domestic hot water is stored apart from the heating buffer and held higher, so the hygiene cycle can run at the temperature the standard requires and a full bath does not empty the heating side. When the tank is reheated is the system\u2019s decision: normally on solar surplus, otherwise in the cheapest hours before morning.',
        specs: ['\u2248 50 \u00b0C stored', '\u2248 40 \u00b0C at the tap', 'Reheated on surplus or on price'],
      },
      {
        id: 'climate',
        name: 'Heating and cooling',
        short: 'Comfort delivery',
        claim: 'The circuit that heats in winter cools in summer.',
        body:
          'Underfloor circuits and fan coils do both; radiators can only heat, because a cooled radiator condenses onto the floor. Fan coils are the only emitter we supply \u2014 where a house already has underfloor heating or radiators we connect to what is there rather than rebuilding it, and the configurator asks which case you are in before it prices anything.',
        specs: [
          'Fan coils supplied by us',
          'Existing circuits connected as they are',
          'Radiators heat only',
          'Set-points per room, per season',
        ],
      },
      {
        id: 'tariff',
        name: 'Dynamic electricity tariffs',
        short: 'Market signal',
        claim: 'The price becomes a schedule instead of a surprise at the end of the month.',
        body:
          'On an hourly tariff the operating layer moves the flexible loads \u2014 battery charging, hot water, the buffer \u2014 into the cheap hours and out of the expensive ones. What is not flexible stays where it is. Comfort is not the adjustable part of the bill.',
        specs: ['Hourly price signal', 'Flexible loads shifted', 'Set-points never traded'],
      },
      {
        id: 'app',
        name: 'App',
        short: 'Your interface',
        claim: 'One screen for the whole house.',
        body:
          'Set-points room by room, what the system is doing at this moment and why, and the month so far measured against the estimate you were given. The app talks to the operating layer rather than to the equipment, so the house behaves the same way whether anyone is watching it or not.',
        specs: ['iOS and Android', 'Per-room set-points', 'Month against the estimate'],
      },
      {
        id: 'service',
        name: 'Service and monitoring',
        short: 'Operations',
        claim: 'The visit is planned before the house gets cold.',
        body:
          'Every component reports to the operating layer, and the layer reports to the service company responsible for the site. Two kinds of message travel that link: what has failed, with the component and the address already attached, and what is about to fail \u2014 a compressor drawing more current than it did, a buffer losing heat faster than it did last winter.',
        specs: ['Fault with component and address', 'Deviation caught before failure', 'Planned rather than emergency visits'],
      },
    ],
  },

  /* ---- 5. Configurator ------------------------------------------------ */
  configurator: {
    kicker: 'Configure',
    /* A section name, not an address to the reader: the three things it
       produces. Set in capitals by the stylesheet, as in the hero. */
    title: 'Equipment · Cost · Payment',
    /* Stated as what happens, not as a list of what does not. */
    lead:
      'Thirteen questions. The model sizes the system, prices it from the catalogue and turns it into a monthly figure. Contact details come last, and only to keep the result.',
    stepLabel: 'Step',
    of: 'of',
    back: 'Back',
    next: 'Next',
    finish: 'Show my configuration',
    restart: 'Start again',
    answersTitle: 'Your answers',
    change: 'Change',
    clear: 'Clear',
    notAnswered: 'not answered',
    panelTitle: 'Preliminary configuration',
    panelHint: 'Updates as you answer.',
    panelEmpty: 'The configuration appears here from the first answer.',
    estimateTag: 'Estimate',
    steps: [
      {
        id: 'postcode',
        short: 'Postcode',
        question: 'LOCATION',
        help: 'The postcode sets the climate assumptions. Nothing else is derived from it.',
        placeholder: 'e.g. 10999',
        inputLabel: 'Postcode',
      },
      {
        id: 'houseType',
        short: 'House type',
        question: 'What kind of house is it?',
        options: [
          { value: 'detached', label: 'Detached' },
          { value: 'semi', label: 'Semi-detached' },
          { value: 'terraced', label: 'Terraced' },
          { value: 'apartment', label: 'Apartment or other' },
        ],
      },
      {
        id: 'floorArea',
        short: 'Heated area',
        question: 'How large is the heated floor area?',
        help: 'Heated living space, m².',
        unit: 'm²',
        inputLabel: 'Heated floor area in square metres',
      },
      {
        id: 'constructionEra',
        short: 'Built',
        question: 'Approximately when was it built?',
        options: [
          { value: 'pre1979', label: 'Before 1979' },
          { value: '1979_1994', label: '1979 – 1994' },
          { value: '1995_2009', label: '1995 – 2009' },
          { value: 'post2010', label: '2010 or later' },
        ],
      },
      {
        id: 'insulation',
        short: 'Insulation',
        question: 'How well insulated is the building?',
        options: [
          { value: 'original', label: 'Original / limited insulation' },
          { value: 'partly', label: 'Partly renovated' },
          { value: 'good', label: 'Well insulated' },
          { value: 'new', label: 'New or highly efficient building' },
        ],
      },
      {
        id: 'currentHeating',
        short: 'Heating today',
        question: 'What heats the house today?',
        options: [
          { value: 'gas_old', label: 'Gas boiler, over 20 years old' },
          { value: 'gas', label: 'Gas boiler, up to 20 years old' },
          { value: 'oil', label: 'Oil' },
          { value: 'electric', label: 'Direct electricity' },
          { value: 'pellets', label: 'Pellets / wood' },
          { value: 'coal', label: 'Coal' },
          { value: 'heatpump', label: 'Existing heat pump' },
        ],
      },
      {
        id: 'existingEmitters',
        short: 'Heat is given off by',
        question: 'What gives off the heat in the rooms today?',
        options: [
          { value: 'underfloor', label: 'Underfloor heating' },
          { value: 'radiators', label: 'Radiators' },
          { value: 'fancoils', label: 'Fan coils' },
          { value: 'mixed', label: 'Mixed' },
        ],
      },
      {
        id: 'emitterPlan',
        short: 'Emitters',
        showIf: [{ field: 'existingEmitters', in: ['underfloor', 'radiators', 'mixed'] }],
        question: 'Do we connect to that, or add fan coils?',
        help:
          'Fan coils are the only emitter we supply — we do not lay floors or fit radiators. Connecting to what you have is usually cheaper; fan coils add cooling in summer, which radiators cannot do.',
        options: [
          { value: 'keep', label: 'Connect to what is there' },
          { value: 'fancoils', label: 'Add fan coils' },
        ],
      },
      {
        id: 'solarPv',
        short: 'Solar PV',
        question: 'Is there solar PV on the property?',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          {
            value: 'planned',
            label: 'Planned',
            info: {
              title: 'Two things follow from this',
              body:
                'Tax: under §12 (3) UStG the delivery and installation of a photovoltaic system and its storage for a residential building are taxed at 0 %. Your battery therefore leaves our quote without VAT — the amount is shown in the calculation as “Battery at 0 % VAT”.',
              body2:
                'Hardware: we supply the battery with an integrated MPPT charge controller. When the panels arrive they connect straight to it — no second inverter, no rewiring, no improvisation on site.',
            },
          },
        ],
      },
      {
        id: 'roofShape',
        short: 'Roof shape',
        showIf: [{ field: 'solarPv', in: ['planned'] }],
        question: 'What shape is the roof?',
        help: 'It decides how many surfaces there are and which way each one looks.',
        options: [
          { value: 'gable', label: 'Two slopes (gable)' },
          { value: 'hip', label: 'Four slopes (hip)' },
          { value: 'single', label: 'One slope' },
          { value: 'flat', label: 'Flat roof' },
        ],
      },
      {
        id: 'roofAspect',
        short: 'Roof faces',
        showIf: [{ field: 'solarPv', in: ['planned'] }],
        question: 'Which way does the main slope face?',
        help:
          'With two or four slopes we take the others from this one — a gable facing east also has a west side, and we calculate both.',
        options: [
          { value: 'south', label: 'South' },
          { value: 'south_east', label: 'South-east' },
          { value: 'south_west', label: 'South-west' },
          { value: 'east', label: 'East' },
          { value: 'west', label: 'West' },
          { value: 'north', label: 'North' },
          { value: 'flat', label: 'Flat roof' },
        ],
      },
      {
        id: 'roofPitch',
        short: 'Roof pitch',
        showIf: [
          { field: 'solarPv', in: ['planned'] },
          { field: 'roofShape', in: ['gable', 'hip', 'single'] },
        ],
        question: 'How steep is it?',
        options: [
          { value: 'flat', label: 'Flat or nearly flat' },
          { value: 'shallow', label: 'Shallow, about 20°' },
          { value: 'standard', label: 'Standard, about 35°' },
          { value: 'steep', label: 'Steep, about 45°' },
        ],
      },
      {
        id: 'buildingSize',
        short: 'Building size',
        showIf: [{ field: 'solarPv', in: ['planned'] }],
        question: 'How large is the house on the ground?',
        help:
          'Outside dimensions of the building, in metres. From this and the roof shape we work out how many panels physically fit.',
        fields: [
          { id: 'buildingLength', label: 'Length, m' },
          { id: 'buildingWidth', label: 'Width, m' },
        ],
      },
      {
        id: 'panelCount',
        short: 'Panels',
        showIf: [{ field: 'solarPv', in: ['planned'] }],
        question: 'How many panels?',
        help:
          'Our panel is 720 W. The array size is also what decides the MPPT — the charge controller can only be picked once the number of panels is known.',
        unit: 'panels',
        inputLabel: 'Number of solar panels',
      },
      {
        id: 'installationIncluded',
        short: 'Installation',
        question: 'Should we arrange the installation?',
        help:
          'On a new build the site team often fits it, and in a renovation you may have your own trades. Then we quote the equipment only.',
        options: [
          { value: 'yes', label: 'Yes, arrange certified installation' },
          { value: 'no', label: 'No, my own trades install it' },
        ],
      },
      {
        id: 'ownerOccupied',
        short: 'Owner-occupied',
        question: 'Do you live in the home yourself?',
        help:
          'Two of the German subsidy bonuses are reserved for owners who occupy the property.',
        options: [
          { value: 'yes', label: 'Yes, I live here' },
          { value: 'no', label: 'No, it is let or a second home' },
        ],
      },
      {
        id: 'incomeUnder40k',
        short: 'Income bonus',
        question: 'Is the household’s taxable income up to €40,000 a year?',
        help:
          'This unlocks a further 30 % under the German scheme. Answer only if you want it included — we do not store it unless you save the configuration.',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          { value: 'unknown', label: 'Rather not say' },
        ],
      },
      {
        id: 'currentMonthlySpend',
        short: 'Energy spend today',
        question: 'What does energy cost the household today?',
        help: 'Heating and electricity together, € per month. Leave empty and we will model it.',
        unit: '€ / month',
        inputLabel: 'Current energy spend per month in euro',
      },
    ],
    result: {
      systemHeading: 'Recommended configuration',
      costHeading: 'Indicative economics',
      comparisonHeading: 'Monthly comparison',
      labels: {
        heatPump: 'Heat-pump class',
        designLoad: 'Calculated heat load',
        thermalStorage: 'Thermal storage',
        battery: 'Battery',
        fanCoils: 'Fan coils',
        flowTemp: 'Design flow temperature',
        scop: 'Seasonal performance factor',
        equipment: 'Equipment',
        installation: 'Installation',
        publicSupport: 'Preliminary public support',
        financing: 'Financing payment',
        energy: 'Energy cost',
        monthlyTotal: 'Combined monthly energy budget',
        current: 'Your current cost',
        withIone: 'With iONE',
        vatNote: 'All prices include VAT.',
        demoPrices: 'Demonstration prices — the product catalogue is not connected yet.',
        catalogPrices: 'Priced from the current product catalogue.',
        installEstimated: 'Installation is not priced in the catalogue yet — shown as an estimated range.',
        installExcluded:
          'Equipment only. Our engineer still inspects the finished installation and commissions the system before it is connected, so the warranty applies.',
        installSurvey:
          'Installation is provisional: the final scope is set by an on-site survey, and a building can hold surprises.',
        commissioning: 'Acceptance visit and commissioning',
        vatRelief: 'PV part at 0 % VAT (battery, panels, MPPT)',
        solarPanels: 'Solar panels',
        arrayKw: 'Array power',
        mppt: 'MPPT charge controller',
        mpptPending: 'to be selected',
        panelSize: 'Panel',
        recommend: 'We recommend',
        recommendUnit: 'panels',
        roofFits: 'Fits on this roof',
        roofSurfaces: 'Panels per surface',
        roofLimited: 'The roof holds fewer panels than asked for — the number has been reduced to what fits.',
        aspectNames: {
          '0': 'south',
          '45': 'south-west',
          '90': 'west',
          '135': 'north-west',
          '180': 'north',
          '-45': 'south-east',
          '-90': 'east',
          '-135': 'north-east',
        },
        recommendWhy:
          'the largest array this house can still absorb — beyond it the inverter would throttle more than 15 % of the output.',
        solarYield: 'Yield at this postcode',
        pvProduction: 'Array production',
        pvSelfUsed: 'Used in the house',
        pvCurtailed: 'Not harvested (battery full)',
        pvNoExport:
          'The system does not feed the grid. Production goes to the house first, then to the battery; once the battery is full the inverter throttles.',
        pvOversized:
          'More than a quarter of this array could not be used. Fewer panels would cover almost the same share of your consumption for less money.',
        pvSource: 'Yield from PVGIS (European Commission, JRC) for',
        pvMounting: 'fixed mounting, optimal tilt',
        notPriced: 'In the configuration but not priced yet:',
        monthlyInstalment: 'Monthly instalment',
        supportSelfClaim: 'Public support you claim yourself',
        supportBreakdown: 'How the support rate is reached',
        supportEligible: 'Eligible cost (BEG)',
        supportExcluded: 'Not eligible: battery and inverter',
        supportCapped: 'Eligible cost is capped at €30,000 for one dwelling.',
        supportScheme:
          'German BEG heating subsidy (KfW 458). Rates add up and are capped at 70 %. An estimate, not a decision — the application is assessed on its own.',
        electricityAside: 'Electricity for the system is estimated separately at',
        todayAside: 'today your energy costs',
        saleNote:
          'Equipment sale: the full price is financed and the public support is not deducted — you apply for it yourself and it is paid to you. Our engineer inspects and commissions the installation so the warranty applies.',
        partialCatalog: 'Still priced from the demonstration model:',
        kindNames: {
          heat_pump: 'heat pump',
          thermal_storage: 'thermal storage',
          battery: 'battery',
          fan_coil: 'fan coils',
          solar_panel: 'solar panels',
          mppt: 'MPPT charge controller',
          controller: 'controller',
        },
        sizeCapped: 'The building needs more capacity than the largest catalogued unit — a technical review is required.',
        saving: 'Estimated saving',
        increase: 'Estimated increase',
        perMonth: '/ month',
      },
      assumptionsToggle: 'Assumptions used in this estimate',
      modelNote:
        'Produced by a local demonstration model. Bank scoring, subsidy calculation and tariff data are not connected yet.',
      save: 'Save my configuration',
    },
    contact: {
      heading: 'Save this configuration',
      body:
        'We will keep this configuration and come back with a technically confirmed proposal.',
      fields: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone (optional)',
      },
      submit: 'Save configuration',
      cancel: 'Not yet',
      success: 'Configuration saved. We will be in touch.',
      error: 'The configuration could not be saved. Please try again.',
    },
  },

  /* ---- 6. Monthly economics -------------------------------------------- */
  economics: {
    kicker: 'Monthly economics',
    title: 'Compare the monthly energy budget — not only the equipment price.',
    lead:
      'An illustrative 120 m² semi-detached home, well insulated, underfloor heating, with solar PV on the roof.',
    toggle: { current: 'Current system', ione: 'iONE system' },
    current: {
      label: 'Current home',
      items: ['Heating', 'Household electricity', 'No cooling', 'Unpredictable maintenance'],
    },
    ione: {
      label: 'iONE example',
      items: ['Equipment financing', 'Optimized electricity', 'Heating and cooling', 'Digital monitoring'],
    },
    resultPrefix: 'Approximately',
    resultSuffix: '/month in an illustrative case',
  },

  /* ---- 7. Delivery and partners ------------------------------------------ */
  installers: {
    kicker: 'Delivery and partners',
    title: 'Installed and supported locally.',
    body:
      'iONE coordinates independent qualified installation and service companies through a standardized digital workflow.',
    /* The delivery chain, from the configuration the household fills in to the
       service call nobody had to make yet. */
    steps: [
      'Digital property configuration',
      'Technical confirmation',
      'Financing and support workflow',
      'Delivery',
      'Certified installation',
      'Commissioning',
      'Continuous monitoring',
      'Predictive service notification',
    ],
    note: 'Regional rollout begins with selected qualified partners.',
    partnersKicker: 'For installation companies',
    partnersTitle: 'A better operating model for installation companies.',
    partnersBody:
      'We provide a standardized system, digital workflow and a new service model.',
    /* Commissioning and diagnostics are steps 6 and 8 above; they are not
       repeated here. */
    items: [
      'Standardized system configurations',
      'Clear installation scope',
      'Predictable payment process',
      'Potential recurring service portfolio',
      'Training and technical support',
    ],
    cta: 'Installer information',
    modal: {
      heading: 'Installer information',
      body:
        'Tell us about your company and we will send the technical and commercial documentation for the partner programme.',
      fields: {
        company: 'Company',
        name: 'Contact person',
        email: 'Email',
        region: 'Region',
      },
      submit: 'Request information',
      cancel: 'Close',
      success: 'Thank you. The documentation request has been recorded.',
      error: 'The request could not be sent. Please try again.',
    },
  },

  /* ---- 8. Technology and sourcing ---------------------------------------- */
  technology: {
    kicker: 'Technology',
    title: 'European integration. Global technology access.',
    body:
      'iONE is designed as an independent technology platform. Certified components may be sourced from European and global manufacturing partners, while integration, software, financing, installation coordination and customer operations are managed for the European market.',
    criteria:
      'Hardware is selected according to technical performance, certification, connectivity, serviceability and commercial competitiveness.',
    layers: [
      { id: 'manufacturing', label: 'Certified manufacturing partners', note: 'Audited component sources' },
      { id: 'integration', label: 'European integration layer', note: 'System architecture and assembly' },
      { id: 'software', label: 'European cloud, German servers', note: 'Operations and data' },
      { id: 'financing', label: 'European financing', note: 'Monthly payment structure' },
      { id: 'installers', label: 'Local installation partners', note: 'Delivery and service' },
      { id: 'customer', label: 'European customer experience', note: 'One contract, one interface' },
    ],
    evaluation: 'Selected technology relationships are currently under evaluation.',
  },

  /* ---- 9. Footer -------------------------------------------------------------- */
  footer: {
    tagline: 'Independent European home-energy platform.',
    domain: 'iONE.energy',
    columns: [
      {
        heading: 'Product',
        links: [
          { href: '#system', label: 'System' },
          { href: '#configure', label: 'Configure' },
          { href: '#technology', label: 'Technology' },
        ],
      },
      {
        heading: 'Partners',
        links: [{ href: '#installers', label: 'Installers' }],
      },
      {
        heading: 'Legal',
        links: [
          { href: '/privacy', label: 'Privacy' },
          { href: '/imprint', label: 'Imprint' },
        ],
      },
    ],
    legal: 'G.T. GmbH · Berlin',
  },
};
