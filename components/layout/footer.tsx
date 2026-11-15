export function Footer() {
  return (
    <footer className="border-t border-border/60 py-8">
      <div className="container flex flex-col items-center justify-between gap-2 text-sm text-muted-foreground md:flex-row">
        <p>&copy; {new Date().getFullYear()} Sandeep Singh</p>
        <p>Shopify Developer &amp; Shopify Engineer</p>
      </div>
    </footer>
  );
}
