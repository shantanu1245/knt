import { StatusPage } from "@/components/layout/status-page";

export default function RootNotFound() {
  return (
    <main id="main">
      <StatusPage code="404" title="This path leads off the garden map." description="The page you were looking for has moved or no longer exists." />
    </main>
  );
}
