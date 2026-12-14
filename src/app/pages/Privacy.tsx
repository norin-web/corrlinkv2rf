import LegalPage from "../components/LegalPage";
import { privacyDoc } from "../content/legal";

export default function Privacy() {
  return <LegalPage doc={privacyDoc} otherTo="/terms" otherLabel="Terms of Use" />;
}
