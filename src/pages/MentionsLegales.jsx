import { Link } from "react-router-dom";
import { FaUser, FaServer, FaCopyright, FaLock, FaCookie, FaBalanceScale, FaIdBadge } from "react-icons/fa";
import LegalBlock, { LegalPage } from "../components/LegalBlock";
import siteConfig from "../config/site.config";
import { usePageTitle } from "../utils/usePageTitle";
import { formatAddress } from "../utils/address";

export default function MentionsLegales() {
  const { company, address, legal, footer } = siteConfig;
  const { host } = legal;
  usePageTitle(`Mentions légales — ${company.name}`);
  const mailLink = (
    <a href={`mailto:${company.mail}`} className="text-primary-dark underline">
      {company.mail}
    </a>
  );

  return (
    <LegalPage title="Mentions légales">
      <LegalBlock icon={FaUser} title="Éditeur du site">
        <p>
          <strong>{company.name}</strong>
          {legal.form && ` — ${legal.form}`}
          {legal.capital && ` au capital de ${legal.capital}`}
        </p>
        <p>
          {/* legal.address : adresse complète réservée aux pages légales (ex. domicile non affiché ailleurs) */}
          {/* Entrepreneur individuel : « Adresse » (domicile) plutôt que « Siège social » */}
          {/individuel|micro|\bEI\b/i.test(legal.form ?? "") ? "Adresse" : "Siège social"} :{" "}
          {formatAddress(legal.address ?? address)}
        </p>
        {legal.siret && <p>SIRET : {legal.siret}</p>}
        {legal.vat && <p>TVA intracommunautaire : {legal.vat}</p>}
        <p>Téléphone : {company.phone}</p>
        <p>E-mail : {mailLink}</p>
        {legal.director && <p>Directeur de la publication : {legal.director}</p>}
      </LegalBlock>

      {legal.profession && (
        <LegalBlock icon={FaIdBadge} title="Profession réglementée">
          <p>Profession : {legal.profession.title}</p>
          <p>
            {legal.profession.registrationLabel ?? "N° d'enregistrement"} : {legal.registrationNumber ?? "à compléter"}
          </p>
          {legal.profession.rules && <p>Règles professionnelles : {legal.profession.rules}</p>}
        </LegalBlock>
      )}

      <LegalBlock icon={FaServer} title="Hébergement">
        <p>{host.name}</p>
        {host.address && <p>{host.address}</p>}
        {host.phone && <p>Téléphone : {host.phone}</p>}
        {host.email && <p>Contact : {host.email}</p>}
      </LegalBlock>

      <LegalBlock icon={FaCopyright} title="Propriété intellectuelle">
        <p>
          L'ensemble des contenus présents sur ce site (textes, images, logos…) est protégé par le droit
          d'auteur. Toute reproduction ou utilisation sans autorisation préalable est interdite.
        </p>
      </LegalBlock>

      <LegalBlock icon={FaLock} title="Données personnelles">
        <p>
          Les données transmises via le formulaire de contact sont utilisées uniquement pour : {legal.dataPurpose}.
          Pour en savoir plus et exercer vos droits, consultez notre{" "}
          <Link to={footer.legalLinks.privacy.path} className="text-primary-dark underline">
            politique de confidentialité
          </Link>{" "}
          ou écrivez-nous à {mailLink}.
        </p>
      </LegalBlock>

      <LegalBlock icon={FaCookie} title="Cookies">
        <p>Ce site n'utilise aucun cookie de suivi, de mesure d'audience ou publicitaire.</p>
      </LegalBlock>

      <LegalBlock icon={FaBalanceScale} title="Responsabilité">
        <p>
          L'éditeur ne peut être tenu responsable des dommages directs ou indirects résultant de l'accès ou de
          l'utilisation de ce site, ni du contenu des sites externes vers lesquels il renvoie.
        </p>
      </LegalBlock>
    </LegalPage>
  );
}
