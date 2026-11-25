import { Navigate, useParams } from "react-router-dom";
import ServiceTemplate from "../components/ServiceTemplate/ServiceTemplate";
import { servicesCatalog } from "../data/servicesCatalog";

export default function ServiceDetail() {
  const { serviceSlug } = useParams();
  const service = servicesCatalog[serviceSlug];

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return <ServiceTemplate {...service} />;
}
