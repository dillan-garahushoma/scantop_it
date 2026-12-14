import { useEffect } from 'react';
import { createFileRoute, Link, useLocation } from '@tanstack/react-router';
import { ChevronDown } from 'lucide-react';
import { SERVICES } from '@/lib/site-data';
import { SERVICE_PRESENTATION, serviceEnquiry } from '@/lib/service-presentation';
import ContactBand from '@/components/home/ContactBand';
export const Route = createFileRoute('/_site/services')({
  head: () => ({
    meta: [{
      title: 'Technical services — Scantop IT Solutions, Harare'
    }, {
      name: 'description',
      content: 'IT support, managed support, networking, repairs, backup, CCTV, cybersecurity and software licensing from Scantop IT Solutions.'
    }]
  }),
  component: ServicesPage
});
const RELATED = {
  support: 'computers-laptops',
  managed: 'servers-storage',
  network: 'networking',
  surveillance: 'cctv-surveillance',
  backup: 'servers-storage',
  repair: 'components-upgrades',
  cybersecurity: 'software-licensing',
  licensing: 'software-licensing'
};
function ServicesPage() {
  const hash = useLocation({
    select: location => location.hash
  });
  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash);
    if (target?.tagName === 'DETAILS') {
      target.open = true;
      requestAnimationFrame(() => target.scrollIntoView({
        block: 'start',
        behavior: 'instant'
      }));
    }
  }, [hash]);
  return <div className="services-page-v2"><section className="editorial-hero-v2"><div><h1>Technical expertise.<br />Applied to your IT.</h1><p>For the equipment you depend on, the problem in front of you and the environment you are building.</p><div className="v2-actions"><Link to="/enquiry" search={{
            intent: 'service'
          }} className="v2-pill v2-primary">Discuss a requirement</Link><Link to="/support" className="v2-pill">Report a fault</Link></div></div><figure><img src="/assets/editorial/architecture-1536.webp" srcSet="/assets/editorial/architecture-768.webp 768w, /assets/editorial/architecture-1536.webp 1536w" sizes="(max-width:767px) 100vw, 50vw" width="1536" height="1024" alt="Illustrative study of workplace equipment connected to infrastructure." fetchPriority="high" /><figcaption>Illustrative infrastructure study</figcaption></figure></section><section className="shell service-modes-v2"><article><h2>Help when you need it.</h2><p>A fault, repair, installation or advice before a purchase. Discuss the work and agree the scope for a specific engagement.</p></article><article><h2>An ongoing IT partner.</h2><p>Maintenance and technical assistance through an agreed support arrangement shaped around your organisation.</p><Link to="/enquiry" search={{
          intent: 'managed',
          service: 'managed'
        }}>Discuss ongoing support</Link></article></section><section className="shell service-directory-v2" aria-labelledby="services-title"><div><h2 id="services-title">Where we<br />can help.</h2><p>Choose a capability for its scope and the details useful to getting started.</p><p className="service-terms">Inclusions, response times and coverage hours are agreed per engagement.</p></div><div className="service-accordion-v2">{SERVICES.map(s => {
          const p = SERVICE_PRESENTATION[s.id];
          return <details id={s.id} key={s.id} open={s.id === 'network'}><summary>{s.name}<ChevronDown className="service-disclosure-icon" size={20} strokeWidth={1.5} aria-hidden="true"/></summary><div className="service-expanded-v2"><figure><img src={s.image} width="1024" height="1024" loading="lazy" alt={p.alt} /><figcaption>Illustrative service scenario</figcaption></figure><div><p>{s.response}</p><ul>{s.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul><p><strong>To get started:</strong> {p.prepare}</p><div className="v2-actions"><Link to="/enquiry" search={serviceEnquiry(s)} className="btn-secondary">{p.action}</Link><Link to="/products/$categorySlug/" params={{
                    categorySlug: RELATED[s.id]
                  }}>Related equipment</Link></div></div></div></details>;
        })}</div></section><ContactBand /></div>;
}
