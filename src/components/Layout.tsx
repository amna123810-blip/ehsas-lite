import { Link, useNavigate } from "@tanstack/react-router";
import { ReactNode } from "react";
import { useAuth } from "@/lib/auth";
import logo from "@/assets/logo.jpg";

export function Layout({ children }: { children: ReactNode }) {
  const { user, signOut } = useAuth();
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top slogan strip */}
      <div className="bg-primary-dark text-primary-foreground text-center text-sm py-1.5 tracking-wide">
        ✨ Ease at Your Doorstep — حکومت پنجاب
      </div>

      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between flex-wrap gap-3">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-white text-primary flex items-center justify-center font-bold text-lg shadow overflow-hidden">
              <img src={logo} alt="Ehsas Lite Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-serif text-xl font-bold leading-tight">Ehsas Lite</div>
              <div className="text-xs opacity-90">Government of the Punjab</div>
            </div>
          </Link>

          <nav className="flex items-center gap-1 text-sm">
            <NavItem to="/dashboard">Home</NavItem>
            <NavItem to="/schemes/education">Education</NavItem>
            <NavItem to="/schemes/health">Health</NavItem>
            <NavItem to="/schemes/industrial">Industrial</NavItem>
            {user ? (
              <>
                <span className="hidden md:inline px-3 opacity-90">Salam, {user.name.split(" ")[0]}</span>
                <button
                  onClick={() => { signOut(); nav({ to: "/login" }); }}
                  className="ml-2 px-4 py-1.5 rounded-md bg-white text-primary font-medium hover:bg-secondary transition"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link to="/login" className="ml-2 px-4 py-1.5 rounded-md bg-white text-primary font-medium hover:bg-secondary transition">
                Sign In
              </Link>
            )}
          </nav>
        </div>
        <div className="gov-stripe" />
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-primary-dark text-primary-foreground mt-12">
        <div className="gov-stripe" />
        <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <h4 className="font-serif text-lg font-bold mb-2">Ehsas Lite</h4>
            <p className="text-sm opacity-90">A unified portal listing welfare, education, health and industrial schemes offered by the Government of the Punjab.</p>
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold mb-2">Quick Links</h4>
            <ul className="text-sm space-y-1 opacity-90">
              <li><a href="https://www.punjab.gov.pk/" target="_blank" rel="noreferrer" className="hover:underline">Punjab Portal</a></li>
              <li><a href="https://eservices.punjab.gov.pk/" target="_blank" rel="noreferrer" className="hover:underline">e-Services Punjab</a></li>
              <li><a href="https://www.pndpunjab.gov.pk/" target="_blank" rel="noreferrer" className="hover:underline">P&D Department</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold mb-2">Contact</h4>
            <p className="text-sm opacity-90">Helpline: 1100<br />Email: info@punjab.gov.pk</p>
          </div>
        </div>
        <div className="border-t border-white/10 text-center text-xs py-4 opacity-80">
          © {new Date().getFullYear()} Government of the Punjab. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function NavItem({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      activeProps={{ className: "bg-white/15" }}
      className="px-3 py-1.5 rounded-md hover:bg-white/10 transition"
    >
      {children}
    </Link>
  );
}