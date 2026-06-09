export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-ink py-10 text-center text-[13px] text-muted">
      <div className="mx-auto max-w-[1140px] px-6">
        © {year} צמד ברזל · יזמות ונדל״ן · כל הזכויות שמורות
      </div>
    </footer>
  );
}
