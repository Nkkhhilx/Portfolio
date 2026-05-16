import { Loader } from "@/components/ui/loader";
import { PortfolioShell } from "@/components/layout/portfolio-shell";

export default function Home() {
  return (
    <Loader>
      <PortfolioShell />
    </Loader>
  );
}
