import ServiceTemplate from "../../../components/ServiceTemplate/ServiceTemplate";
import { servicesCatalog } from "../../../data/servicesCatalog";

export default function Salesforce() {
  return <ServiceTemplate {...servicesCatalog.salesforce} />;
}
