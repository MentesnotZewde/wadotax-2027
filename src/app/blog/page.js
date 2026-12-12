import Blog from "./Blog";
import Skyline from "./Skyline";
export const metadata = {
  title: "Canadian tax guides and insights",
  description:
    "Explore Canadian tax filing deadlines, personal taxes, self-employment and GST/HST guides from WadoTax.",
};
export default function BlogPage() {
  return (
    <Blog>
      <Skyline />
    </Blog>
  );
}
