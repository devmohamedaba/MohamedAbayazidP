import { Link } from "react-router-dom";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-5 text-center">
      <Seo title="Page not found | Mohamed Abayazid" description="This page doesn't exist." path="/404" noindex />
      <p className="text-7xl font-bold text-accent">404</p>
      <p className="mb-8 mt-3 text-lg text-soft">This page doesn't exist.</p>
      <Link to="/" className="btn-primary">
        Back to home
      </Link>
    </div>
  );
}
