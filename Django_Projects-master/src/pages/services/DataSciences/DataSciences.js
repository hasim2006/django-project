import ServiceTemplate from "../../../components/ServiceTemplate/ServiceTemplate";
import { servicesCatalog } from "../../../data/servicesCatalog";

export default function DataSciences() {
  return <ServiceTemplate {...servicesCatalog["data-sciences"]} />;
}
