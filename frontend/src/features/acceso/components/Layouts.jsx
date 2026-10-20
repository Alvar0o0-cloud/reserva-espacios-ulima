import '../hu1.css';
import { PublicNav, AppNav } from './Navbars.jsx';
import Footer from './Footer.jsx';

export function PublicLayout({ children, hideLogin, hideRegister, footer = 'public' }) {
  return (
    <div className="hu1 flex min-h-screen flex-col">
      <PublicNav hideLogin={hideLogin} hideRegister={hideRegister} />
      <main className="flex-1">{children}</main>
      <Footer variant={footer} />
    </div>
  );
}

export function AppLayout({ children }) {
  return (
    <div className="hu1 flex min-h-screen flex-col">
      <AppNav />
      <main className="flex-1">{children}</main>
      <Footer variant="app" />
    </div>
  );
}
