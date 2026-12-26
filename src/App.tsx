import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { useReveal } from './hooks/useReveal';
import type { Page } from './pages';

export function App({ page }: { page: Page }) {
  useReveal();
  const { Component } = page;
  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Header slug={page.slug} />
      <main id="main" tabIndex={-1}>
        <Component />
      </main>
      <Footer />
    </>
  );
}
