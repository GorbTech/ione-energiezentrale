/* Manufacturer review copy layer. Product logic and calculations are unchanged. */
(function () {
  const t = window.EZ_CONTENT_EN;
  if (!t) return;

  Object.assign(t.installers, {
    kicker: 'European delivery network',
    title: 'A complete route from factory to operating home.',
    body: 'iONE turns certified equipment into a financed, installed and continuously monitored European energy service.',
    steps: [
      'Customer configuration',
      'Technical validation',
      'Financing structure',
      'Certified OEM supply',
      'Regional installation',
      'Commissioning',
      'Continuous monitoring',
      'Predictive service'
    ],
    note: 'The first rollout is built around selected regional installation companies and a standardized equipment architecture.',
    partnersKicker: 'For installation companies',
    partnersTitle: 'More installations. Less uncertainty.',
    partnersBody: 'A standardized system, confirmed scope, predictable payment and remote diagnostics make each project easier to deliver and support.',
    items: [
      'Standardized system configurations',
      'Clear installation and commissioning scope',
      'Predictable payment process',
      'Remote diagnostics before a service visit',
      'A growing recurring service portfolio'
    ]
  });

  Object.assign(t.technology, {
    kicker: 'Open European platform',
    title: 'Global hardware. One European operating model.',
    body: 'iONE combines certified OEM equipment, European integration, software, financing and regional installation into one product for the homeowner. Manufacturers keep their technology and production. iONE builds the operating model around it.',
    criteria: 'Equipment is selected for performance, European certification, documented connectivity, serviceability, long-term availability and commercial competitiveness.',
    layers: [
      { id: 'manufacturing', label: 'Certified OEM partners', note: 'Heat pumps, storage and energy hardware' },
      { id: 'integration', label: 'Integration and validation', note: 'System architecture, testing and quality control' },
      { id: 'software', label: 'iONE Intelligence', note: 'Optimization, monitoring and fleet operations' },
      { id: 'financing', label: 'European financing structure', note: 'Equipment converted into a monthly customer budget' },
      { id: 'installers', label: 'Regional installation network', note: 'Deployment, commissioning and predictive service' },
      { id: 'customer', label: 'One customer product', note: 'One contract, one platform, one monthly payment' }
    ],
    evaluation: 'The platform is designed to integrate qualified technologies from multiple OEM manufacturers. Strategic technology relationships are currently under evaluation.'
  });
})();
