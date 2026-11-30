import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { CLIENT } from '../../data/siteFlags';

const SERVICES: [string, string][] = [
  ['AI agents', '/ai-automations'],
  ['Voice AI', '/ai-voice-agent'],
  ['Custom SaaS', '/saas-mvp-development'],
  ['ERP & enterprise', '/erp-software-pakistan'],
  ['Mobile apps', '/mobile-app-development-pakistan'],
];

const SOCIAL: [string, string][] = [
  ['Instagram', 'https://www.instagram.com/dualsync.agency/'],
  ['Behance', 'https://www.behance.net/muhammadhaseeb162'],
  ['LinkedIn', 'https://www.linkedin.com/company/dualsync-agency/'],
];

/** Site footer, shared by every page including Home. */
const Footer: React.FC = () => (
  <footer className="v3-foot">
    <div className="sx-wrap">
      <div className="v3-foot-top">
        <div className="v3-foot-intro">
          <Link to="/" className="v3-foot-brand" aria-label="DualSync home">DualSync</Link>
          <p>An AI &amp; SaaS engineering studio in Rawalpindi, Pakistan, founder-led, built by the people who write the code.</p>
        </div>
        <div className="v3-foot-contact">
          <a href="mailto:contact@dualsyncagency.com" className="v3-foot-mail">contact@dualsyncagency.com</a>
          <a href="https://wa.me/923107951063?text=Hi%20DualSync%2C%20I%27d%20like%20to%20discuss%20a%20project." className="v3-foot-wa" target="_blank" rel="noopener noreferrer"><Icon name="chat" />WhatsApp +92 310 7951063</a>
          <div className="v3-foot-facts">
            <span><Icon name="clock" />A founder replies within one business day</span>
            <span><Icon name="globe" />Rawalpindi, working worldwide</span>
          </div>
        </div>
      </div>

      <nav className="v3-foot-cols" aria-label="Footer">
        <div>
          <div className="v3-foot-h">Services</div>
          {SERVICES.map(([label, path]) => (
            <Link key={path} to={path}>{label}</Link>
          ))}
        </div>
        <div>
          <div className="v3-foot-h">Work</div>
          <Link to="/projects">All work</Link>
          <Link to="/pafood-case-study">{CLIENT.footerCaseStudy}</Link>
          <Link to="/erp-software-pakistan">ERP software in Pakistan</Link>
          <Link to="/ai-automations">AI agents &amp; automation</Link>
          <Link to="/order-booker-app">Order booker app</Link>
          <Link to="/mobile-app-development-pakistan">Mobile apps</Link>
          <Link to="/saas-mvp-development">SaaS MVP</Link>
          <Link to="/erp-software-price-pakistan">ERP price guide</Link>
          <Link to="/ai-voice-agent">AI voice receptionist</Link>
          <Link to="/whatsapp-automation">WhatsApp AI assistant</Link>
          <Link to="/whatsapp-business-api-pakistan">WhatsApp Business API</Link>
          <Link to="/n8n-automation-pakistan">n8n automation</Link>
          <Link to="/ai-receptionist-pakistan">AI receptionist</Link>
          <Link to="/process">How we work</Link>
        </div>
        <div>
          <div className="v3-foot-h">Guides</div>
          <Link to="/journal">All journal notes</Link>
          <Link to="/journal/offline-field-sales-apps-comparison">Offline field sales apps</Link>
          <Link to="/journal/ai-receptionist-what-to-look-for">AI receptionist checklist</Link>
          <Link to="/journal/ai-voice-agent-cost-models">Voice agent cost models</Link>
          <Link to="/journal/whatsapp-chatbot-lead-generation">WhatsApp lead chatbots</Link>
          <Link to="/journal/whatsapp-business-api-pricing">WhatsApp API pricing</Link>
          <Link to="/journal/flutter-vs-react-native-field-apps">Flutter vs React Native</Link>
          <Link to="/journal/no-code-vs-custom-development">No-code vs custom</Link>
          <Link to="/journal/manufacturing-erp-cost-factors">ERP cost drivers</Link>
          <Link to="/journal/custom-erp-vs-off-the-shelf">Custom vs off-the-shelf ERP</Link>
        </div>
        <div>
          <div className="v3-foot-h">Company</div>
          <Link to="/about">Team</Link>
          <Link to="/journal">Journal</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          {SOCIAL.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          ))}
        </div>
      </nav>
    </div>

    <div className="sx-wordmark v3-foot-mark" aria-hidden="true">Dual<span className="sx-green">Sync</span></div>
    <div className="sx-wrap v3-foot-base">
      <span>© {new Date().getFullYear()} DualSync. All rights reserved.</span>
      <nav className="v3-foot-legal" aria-label="Legal">
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/terms">Terms of Use</Link>
        <Link to="/contact">Start a project</Link>
      </nav>
    </div>
  </footer>
);

export default Footer;
