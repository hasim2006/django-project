import ServiceTemplate from "../../../components/ServiceTemplate/ServiceTemplate";
import { servicesCatalog } from "../../../data/servicesCatalog";

export default function MachineLearning() {
  return <ServiceTemplate {...servicesCatalog["machine-learning"]} />;
}
