from pathlib import Path
p=Path('src/lib/enquiry-model.js');s=p.read_text();a=s.index('  return [labels[payload.type]');s=s[:a]+'''  const details = [
    ['Name', payload.name], ['Organisation', payload.organisation],
    ['Email', payload.email], ['Phone', payload.phone],
    ['Preferred reply', payload.preferred], ['Service', payload.service],
    ['Category', payload.category], ['Device / system', payload.device],
    ['Began', payload.startedAt], ['Impact', payload.impact],
    ['Team / devices', payload.teamSize], ['Locations', payload.locations],
  ].filter(([, value]) => Boolean(value)).map(([label, value]) => `${label}: ${value}`);
  const equipment = (payload.items || []).map(item =>
    `${item.quantity} × ${item.name}${item.productId ? ' [' + item.productId + ']' : ' [requirement; specification to confirm]'}`
  );
  return [labels[payload.type] || 'Enquiry', 'UNSENT — prepared locally', '',
    ...details, ...equipment, ...(payload.notes ? [`Quote notes: ${payload.notes}`] : []),
    ...(payload.message ? ['', payload.message] : []),
  ].join('\\n');
}
''';p.write_text(s,encoding='utf-8')
p=Path('src/routes/_site/services.jsx');s=p.read_text(encoding='utf-8-sig').replace("import { SERVICES }", "import { ChevronDown } from 'lucide-react';\nimport { SERVICES }").replace('<summary>{s.name}</summary>','<summary>{s.name}<ChevronDown className="service-disclosure-icon" size={20} strokeWidth={1.5} aria-hidden="true"/></summary>');p.write_text(s,encoding='utf-8')
p=Path('src/styles/redevelopment-v2.css');s=p.read_text();a=s.index('.service-accordion-v2 summary:after');b=s.index('.service-expanded-v2 {',a);s=s[:a]+'''.service-disclosure-icon {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  transition: transform 160ms ease-out;
}

.service-accordion-v2 details[open] > summary .service-disclosure-icon {
  transform: translateY(-50%) rotate(180deg);
}

'''+s[b:];p.write_text(s,encoding='utf-8')
