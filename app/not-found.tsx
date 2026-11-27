import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="links-page">
      <div className="links-wrap">
        <LogoMark size={72} />
        <h1>Page not found</h1>
        <p className="muted center">The page you were looking for isn’t here.</p>
        <a href="/" className="link-btn link-btn-primary">Back to home</a>
      </div>
    </main>
  );
}
