import ServiceTemplate from "../../../components/ServiceTemplate/ServiceTemplate";
import { servicesCatalog } from "../../../data/servicesCatalog";

export default function ArtificialIntelligence() {
  return <ServiceTemplate {...servicesCatalog["artificial-intelligence"]} />;
}
