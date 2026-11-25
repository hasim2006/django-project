import ServiceTemplate from "../../../components/ServiceTemplate/ServiceTemplate";
import { servicesCatalog } from "../../../data/servicesCatalog";

export default function SAPServices() {
  return <ServiceTemplate {...servicesCatalog["sap-services"]} />;
}
