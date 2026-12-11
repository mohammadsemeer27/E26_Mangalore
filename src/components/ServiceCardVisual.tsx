import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ServiceCategory, ServiceSubcategory } from '../data/servicesData';

interface ServiceCardVisualProps {
  category: ServiceCategory;
  subcategory: ServiceSubcategory;
  index: number;
}

// 68 distinct creative images — one dedicated asset per service across the 7 CEO matrix categories
const SERVICE_IMAGE_MAP: Record<string, string> = {
  // 01. Web, Mobile & Custom Software Solutions (9)
  'website-development': '/images/services/web_corporate.jpg',
  'custom-software-development': '/images/services/user_custom_software.jpg',
  'mobile-app-development': '/images/services/mob_flutter.jpg',
  'e-commerce-development': '/images/services/web_ecommerce.jpg',
  'web-application-development': '/images/services/web_portals.jpg',
  'enterprise-software-solutions': '/images/services/user_enterprise_software.jpg',
  'erp-crm-development': '/images/services/user_erp_crm.jpg',
  'saas-product-development': '/images/services/user_saas_product.jpg',
  'vulnerability-patching': '/images/services/user_vulnerability_patching.jpg',

  // 02. AI, Data & Intelligent Automation (7)
  'ai-automation': '/images/services/ai_lead.jpg',
  'ai-ml-solutions': '/images/services/ai_rag.jpg',
  'ai-chatbots-assistants': '/images/services/ai_voice.jpg',
  'business-process-automation': '/images/services/user_bpa.jpg',
  'data-analytics-bi': '/images/services/infra_support.jpg',
  'data-science-predictive': '/images/services/ai_webhooks.jpg',
  'ai-powered-business': '/images/services/srv_ai_cluster.jpg',

  // 03. Digital Marketing & Branding (7)
  'digital-marketing': '/images/services/srv_digital_marketing.png',
  'seo': '/images/services/user_seo.jpg',
  'social-media-marketing': '/images/services/mob_store.jpg',
  'branding-visual-identity': '/images/services/user_brand_identity.jpg',
  'graphic-design-creative': '/images/services/user_graphic_design.jpg',
  'video-editing-motion': '/images/services/user_motion_video.jpg',
  'performance-marketing-ads': '/images/services/web_funnels.jpg',

  // 04. Cybersecurity & Information Security Services (12)
  'cyber-consulting': '/images/services/user_cyber_consulting.png',
  'vapt': '/images/services/user_vapt.jpg',
  'web-api-security': '/images/services/user_web_api_security.jpg',
  'network-firewall': '/images/services/user_network_firewall.jpg',
  'endpoint-antivirus': '/images/services/user_endpoint_security.jpg',
  'soc-solutions': '/images/services/srv_soc_room.jpg',
  'siem': '/images/services/srv_siem_grafana.jpg',
  'iam': '/images/services/user_iam.jpg',
  'email-anti-phishing': '/images/services/user_email_phishing.webp',
  'dlp': '/images/services/user_dlp.jpg',
  'incident-forensics': '/images/services/user_incident_forensics.jpg',
  'compliance-risk': '/images/services/user_compliance_risk.png',

  // 05. IT Infrastructure, Networking & System Integration (14)
  'it-infra-design': '/images/services/user_it_infra_design.jpg',
  'network-setup': '/images/services/user_network_setup.jpg',
  'server-installation': '/images/services/user_server_installation.jpg',
  'cloud-infra-migration': '/images/services/srv_cloud_infra.jpg',
  'structured-cabling': '/images/services/user_structured_cabling.jpg',
  'firewall-network-integration': '/images/services/user_firewall_integration.jpg',
  'cctv-surveillance': '/images/services/infra_cctv.jpg',
  'biometric-access': '/images/services/user_biometric_access.jpg',
  'hardware-software-integration': '/images/services/infra_server.jpg',
  'it-asset-management': '/images/services/user_it_asset_mgmt.png',
  'data-center-setup': '/images/services/user_data_center.jpg',
  'backup-disaster-recovery': '/images/services/user_backup_disaster_recovery.jpeg',
  'video-conferencing-av': '/images/services/user_video_conf.jpg',
  'it-support-maintenance': '/images/services/user_it_support.jpg',

  // 06. Business & Digital Solutions (9)
  'api-third-party': '/images/services/srv_api_integration.png',
  'domain-business-email': '/images/services/user_domain_email.jpg',
  'ui-ux-design': '/images/services/web_redesign.jpg',
  'website-maintenance': '/images/services/web_speed.jpg',
  'payment-gateway': '/images/services/user_payment_gateway.webp',
  'hospital-clinic-ms': '/images/services/biz_hospital.jpg',
  'restaurant-pos': '/images/services/erp_pos.jpg',
  'digital-transformation': '/images/services/user_digital_transformation.jpg',
  'custom-crm-lead': '/images/services/erp_crm.jpg',

  // 07. Additional System Integration Services (10)
  'smart-office-automation': '/images/services/user_smart_office.jpg',
  'iot-integration': '/images/services/user_iot_integration.jpg',
  'attendance-workforce': '/images/services/user_attendance_workforce.jpg',
  'visitor-management': '/images/services/user_visitor_management.jpg',
  'intercom-video-door': '/images/services/user_video_intercom.jpg',
  'pa-paging-systems': '/images/services/srv_pa_audio.jpg',
  'access-control-turnstile': '/images/services/user_turnstile_access.jpg',
  'enterprise-wifi': '/images/services/user_enterprise_wifi.jpg',
  'network-monitoring': '/images/services/user_network_monitoring.jpg',
  'it-infra-audit': '/images/services/user_infra_audit.jpg',
};

type MotionFlavor = 'scanner' | 'aurora' | 'telemetry';

const CATEGORY_MOTION_FLAVOR: Record<string, MotionFlavor> = {
  'web-software': 'aurora',
  'ai-data-automation': 'scanner',
  'digital-marketing-branding': 'aurora',
  'cybersecurity-infosec': 'scanner',
  'it-infrastructure-integration': 'telemetry',
  'business-digital-solutions': 'telemetry',
  'additional-system-integration': 'telemetry',
};

export const ServiceCardVisual: React.FC<ServiceCardVisualProps> = ({
  category,
  subcategory,
  index,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const src = SERVICE_IMAGE_MAP[subcategory.id] ?? '/images/services/web_corporate.jpg';
  const flavor: MotionFlavor = CATEGORY_MOTION_FLAVOR[category.id] ?? 'aurora';

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Floating badge with staggered timing
      const badge = el.querySelector('.e26-vis-badge');
      if (badge) {
        gsap.to(badge, {
          y: -5,
          duration: 2.2 + (index % 4) * 0.35,
          delay: (index % 5) * 0.18,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Laser scanner beam sweep for Cybersecurity & AI categories
      const scanBeam = el.querySelector('.e26-fx-scan');
      if (scanBeam) {
        gsap.fromTo(
          scanBeam,
          { yPercent: -120, opacity: 0 },
          {
            yPercent: 480,
            opacity: 0.85,
            duration: 3.4 + (index % 3) * 0.6,
            delay: (index % 6) * 0.45,
            repeat: -1,
            repeatDelay: 1.6,
            ease: 'power1.inOut',
          }
        );
      }

      // Drifting ambient aurora orbs for Web, Software & Marketing
      const orbs = gsap.utils.toArray<HTMLElement>('.e26-fx-orb', el);
      orbs.forEach((orb, idx) => {
        gsap.to(orb, {
          x: idx % 2 === 0 ? 18 : -16,
          y: idx % 2 === 0 ? -14 : 14,
          scale: idx % 2 === 0 ? 1.18 : 0.88,
          duration: 3.8 + idx * 0.9,
          delay: (index % 4) * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // Live pulse ring for Infrastructure, Business & System Integrations
      const pulseRing = el.querySelector('.e26-fx-pulse');
      if (pulseRing) {
        gsap.fromTo(
          pulseRing,
          { scale: 0.8, opacity: 0.8 },
          {
            scale: 2.1,
            opacity: 0,
            duration: 2.2,
            delay: (index % 5) * 0.35,
            repeat: -1,
            ease: 'power2.out',
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [index, subcategory.id, flavor]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      className="relative h-full w-full overflow-hidden bg-zinc-900"
      style={
        {
          '--mx': '50%',
          '--my': '50%',
        } as React.CSSProperties
      }
    >
      <img
        src={src}
        alt={subcategory.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Atmospheric Vignette for Depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/20 transition-opacity duration-500 group-hover:from-black/45" />

      {/* Interactive Pointer-Tracking Radial Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(240px circle at var(--mx) var(--my), ${category.accentColor}38, transparent 70%)`,
        }}
      />

      {/* Flavor 1: Telemetry Scan Beam (AI & Cybersecurity) */}
      {flavor === 'scanner' && (
        <div
          className="e26-fx-scan pointer-events-none absolute inset-x-0 top-0 h-16"
          style={{
            background: `linear-gradient(to bottom, transparent, ${category.accentColor}44, transparent)`,
            borderBottom: `1px solid ${category.accentColor}88`,
          }}
        />
      )}

      {/* Flavor 2: Floating Bokeh Aurora Orbs (Web & Marketing) */}
      {flavor === 'aurora' && (
        <>
          <div
            className="e26-fx-orb pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full opacity-35 blur-2xl"
            style={{ backgroundColor: category.accentColor }}
          />
          <div
            className="e26-fx-orb pointer-events-none absolute -bottom-8 left-8 h-24 w-24 rounded-full bg-white/25 opacity-30 blur-2xl"
          />
        </>
      )}

      {/* Flavor 3: Subtle Corner Focus Reticle (Infrastructure & Integration) */}
      {flavor === 'telemetry' && (
        <div className="pointer-events-none absolute inset-3 opacity-0 transition-all duration-500 group-hover:inset-2.5 group-hover:opacity-100">
          <span
            className="absolute left-0 top-0 h-3 w-3 rounded-tl border-l-2 border-t-2"
            style={{ borderColor: category.accentColor }}
          />
          <span
            className="absolute right-0 top-0 h-3 w-3 rounded-tr border-r-2 border-t-2"
            style={{ borderColor: category.accentColor }}
          />
          <span
            className="absolute bottom-0 left-0 h-3 w-3 rounded-bl border-b-2 border-l-2"
            style={{ borderColor: category.accentColor }}
          />
          <span
            className="absolute bottom-0 right-0 h-3 w-3 rounded-br border-b-2 border-r-2"
            style={{ borderColor: category.accentColor }}
          />
        </div>
      )}

      {/* Top-Left Floating Tag Chip */}
      <div className="e26-vis-badge pointer-events-none absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md transition-transform duration-300 group-hover:translate-x-0.5">
        <span className="relative flex h-2 w-2 items-center justify-center">
          {flavor === 'telemetry' && (
            <span
              className="e26-fx-pulse absolute inline-flex h-full w-full rounded-full"
              style={{ backgroundColor: category.accentColor }}
            />
          )}
          <span
            className="relative h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: category.accentColor }}
          />
        </span>
        {subcategory.tags[0] ?? category.shortTitle}
      </div>

      {/* Top-Right Sequence Index Pill Revealed on Hover */}
      <div className="pointer-events-none absolute right-3.5 top-3.5 translate-y-1 rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest text-white/85 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Crisp Diagonal Light Sheen Sweep on Hover */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </div>
  );
};
