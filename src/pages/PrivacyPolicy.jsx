import {
  FaUserShield,
  FaDatabase,
  FaBullseye,
  FaBalanceScale,
  FaShareAlt,
  FaClock,
  FaCookie,
  FaUserCheck,
  FaEnvelope,
  FaHeartbeat,
  FaChartBar,
} from "react-icons/fa";
import LegalBlock, { LegalPage } from "../components/LegalBlock";
import siteConfig from "../config/site.config";
import { usePageTitle } from "../utils/usePageTitle";
import { formatAddress } from "../utils/address";

const sectionIcons = {
  data: FaDatabase,
  purpose: FaBullseye,
  "legal-basis": FaBalanceScale,
  processors: FaShareAlt,
  retention: FaClock,
  cookies: FaCookie,
  rights: FaUserCheck,
  health: FaHeartbeat,
  audience: FaChartBar,
};

export default function PrivacyPolicy() {
  const { company, address, legal } = siteConfig;
  const { title, sections: baseSections, additionalSections = [] } = siteConfig.privacyPolicy;
  const sections = [...baseSections, ...additionalSections];
  usePageTitle(`${title} — ${company.name}`);

  return (
    <LegalPage title={title}>
      <LegalBlock icon={FaUserShield} title="Responsable du traitement">
        <p>
          <strong>{company.name}</strong>, {formatAddress(legal?.address ?? address)}.
        </p>
      </LegalBlock>

      {sections.map((section) => (
        <LegalBlock key={section.id} icon={sectionIcons[section.id]} title={section.title}>
          {section.items ? (
            <ul className="list-disc list-inside space-y-2">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>{section.content}</p>
          )}
        </LegalBlock>
      ))}

      <LegalBlock icon={FaEnvelope} title="Contact">
        <p>
          Pour toute question relative à vos données personnelles, contactez-nous à :{" "}
          <a href={`mailto:${company.mail}`} className="text-primary-dark underline">
            {company.mail}
          </a>
        </p>
      </LegalBlock>
    </LegalPage>
  );
}
