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
    evaluation: 'The platform is designed to integrate qualified technologies from multiple OEM manufacturers. Strategic technology relationships are currently under evaluation.',
    oem: {
      statementLabel: 'The opportunity',
      statement: 'A manufacturer does not need another European reseller. It needs a complete route from certified hardware to financed, installed and continuously operated homes.',
      chainLabel: 'OEM-to-customer operating chain',
      roles: [
        {
          id: 'oem',
          icon: 'HeatPump',
          label: 'Certified OEM',
          note: 'Manufactures the hardware and protects its technical advantage.',
          points: ['Heat pumps', 'Battery systems', 'Hydronic equipment']
        },
        {
          id: 'validation',
          icon: 'Check',
          label: 'European validation',
          note: 'Turns individual devices into one repeatable system architecture.',
          points: ['Certification review', 'Integration testing', 'Quality control']
        },
        {
          id: 'ione',
          icon: 'Intelligence',
          label: 'iONE Intelligence',
          note: 'Coordinates energy, equipment, customer and service operations.',
          points: ['Optimization', 'Fleet monitoring', 'Predictive diagnostics']
        },
        {
          id: 'market',
          icon: 'Climate',
          label: 'European market',
          note: 'Delivers one understandable product instead of a collection of boxes.',
          points: ['Monthly financing', 'Regional installation', 'One customer experience']
        }
      ],
      partnerKicker: 'OEM partner keeps',
      partnerTitle: 'The manufacturing business.',
      partnerKeeps: [
        'Product engineering',
        'Factory and supply chain',
        'Hardware margin',
        'Technology roadmap',
        'European product certification',
        'Long-term component availability'
      ],
      ioneKicker: 'iONE builds',
      ioneTitle: 'The European operating model.',
      ioneBuilds: [
        'Customer configuration',
        'System integration',
        'Financing workflow',
        'Installation coordination',
        'Software and optimization',
        'Monitoring and service operations'
      ],
      requirementsKicker: 'Platform entry criteria',
      requirementsTitle: 'What connected hardware must provide.',
      requirements: [
        'European certification',
        'Documented communication interface',
        'Remote operating telemetry',
        'Fault and diagnostic data',
        'Stable commercial terms',
        'Long-term technical support'
      ]
    }
  });
})();
