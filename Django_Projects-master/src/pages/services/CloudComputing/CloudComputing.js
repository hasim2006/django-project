import ServiceTemplate from "../../../components/ServiceTemplate/ServiceTemplate";
import { servicesCatalog } from "../../../data/servicesCatalog";

export default function CloudComputing() {
  return <ServiceTemplate {...servicesCatalog["cloud-computing"]} />;
}
