"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  { href: "/admin",              icon: "⊞",  label: "Overview"    },
  { href: "/admin/products",     icon: "📦", label: "Products"    },
  { href: "/admin/products/new", icon: "+",  label: "Add"         },
  { href: "/admin/categories",   icon: "⊟",  label: "Categories"  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router   = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  if (pathname === "/admin/login") return <>{children}</>;

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  const W = collapsed ? 64 : 220;

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Inter',system-ui,sans-serif", background: "#f1f5f9" }}>

      {/* ── Desktop Sidebar ── */}
      <aside style={{
        width: W, flexShrink: 0,
        background: "#1e2a3b",
        display: "flex", flexDirection: "column",
        transition: "width .22s cubic-bezier(.4,0,.2,1)",
        overflow: "hidden",
        position: "sticky", top: 0, height: "100vh",
      }}
        className="hidden md:flex"
      >
        {/* Brand */}
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "20px 16px 18px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          minHeight: 72,
        }}>
          <div style={{ position: "relative", width: 44, height: 44, flexShrink: 0 }}>
            <Image src="/Real 2.png" alt="Logo" fill style={{ objectFit: "contain" }} sizes="36px" />
          </div>
          {!collapsed && (
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 15, whiteSpace: "nowrap", letterSpacing: "0.01em" }}>
              Warsi Jee
            </span>
          )}
          <button
            onClick={() => setCollapsed(v => !v)}
            style={{ marginLeft: "auto", background: "none", border: "none", color: "rgba(255,255,255,0.45)", cursor: "pointer", fontSize: 18, lineHeight: 1, padding: 4, flexShrink: 0 }}
            aria-label="Toggle sidebar"
          >
            {collapsed ? "›" : "‹"}
          </button>
        </div>

        {/* Nav links */}
        <nav style={{ flex: 1, padding: "12px 8px" }}>
          {NAV.map(n => {
            const active = n.href === "/admin" ? pathname === "/admin" : pathname.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} style={{
                display: "flex", alignItems: "center", gap: 11,
                padding: "9px 12px", borderRadius: 8, marginBottom: 2,
                background: active ? "rgba(255,255,255,0.12)" : "transparent",
                color: active ? "#fff" : "rgba(255,255,255,0.6)",
                textDecoration: "none", fontSize: 14, fontWeight: active ? 600 : 400,
                whiteSpace: "nowrap", transition: "background .15s, color .15s",
              }}>
                <span style={{ fontSize: 16, flexShrink: 0, width: 20, textAlign: "center" }}>{n.icon}</span>
                {!collapsed && n.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div style={{ padding: "10px 8px 16px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <a href="/" target="_blank" rel="noreferrer" style={{
            display: "flex", alignItems: "center", gap: 11, padding: "9px 12px",
            borderRadius: 8, color: "rgba(255,255,255,0.55)", textDecoration: "none",
            fontSize: 13, marginBottom: 2, whiteSpace: "nowrap",
          }}>
            <span style={{ fontSize: 15, flexShrink: 0, width: 20, textAlign: "center" }}>↗</span>
            {!collapsed && "View Website"}
          </a>
          <button onClick={logout} style={{
            display: "flex", alignItems: "center", gap: 11, width: "100%",
            padding: "9px 12px", borderRadius: 8, background: "none", border: "none",
            color: "rgba(255,255,255,0.55)", cursor: "pointer", fontSize: 13, whiteSpace: "nowrap",
          }}>
            <span style={{ fontSize: 15, flexShrink: 0, width: 20, textAlign: "center" }}>⏻</span>
            {!collapsed && "Sign out"}
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>

        {/* Top bar */}
        <header style={{
          background: "#fff", borderBottom: "1px solid #e2e8f0",
          padding: "0 16px", height: 56,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexShrink: 0,
          gap: 12,
        }}>
          {/* Mobile: logo */}
          <div className="md:hidden" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ position: "relative", width: 36, height: 36 }}>
              <Image src="/Real 2.png" alt="Logo" fill style={{ objectFit: "contain" }} sizes="36px" />
            </div>
            <span style={{ fontWeight: 700, fontSize: 14, color: "#1e293b" }}>Warsi Jee</span>
          </div>

          {/* Desktop: signed in label */}
          <span className="hidden md:block" style={{ color: "#64748b", fontSize: 13, marginLeft: "auto" }}>
            Signed in as{" "}
            <strong style={{ color: "#1e293b", fontWeight: 600 }}>warsijeeconstructioncompany@gmail.com</strong>
          </span>

          {/* Mobile: logout button */}
          <button
            onClick={logout}
            className="md:hidden"
            style={{ background: "#1e2a3b", color: "#fff", border: "none", borderRadius: 8, padding: "6px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
          >
            Sign out
          </button>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflow: "auto", padding: "20px 16px 100px" }}>
          {children}
        </main>
      </div>

      {/* ── Mobile Bottom Nav ── */}
      <nav
        className="md:hidden"
        style={{
          position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 50,
          background: "#1e2a3b",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          height: 64,
        }}
      >
        {NAV.map(n => {
          const active = n.href === "/admin" ? pathname === "/admin" : pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} style={{
              flex: 1,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              gap: 3, textDecoration: "none",
              color: active ? "#fff" : "rgba(255,255,255,0.5)",
              background: active ? "rgba(255,255,255,0.1)" : "transparent",
              fontSize: 10, fontWeight: active ? 700 : 400,
              letterSpacing: "0.04em",
              transition: "background .15s, color .15s",
              padding: "6px 4px",
            }}>
              <span style={{ fontSize: 20 }}>{n.icon}</span>
              <span>{n.label}</span>
            </Link>
          );
        })}
        <button onClick={logout} style={{
          flex: 1,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          gap: 3, background: "none", border: "none", cursor: "pointer",
          color: "rgba(255,255,255,0.5)", fontSize: 10, fontWeight: 400,
          padding: "6px 4px",
        }}>
          <span style={{ fontSize: 20 }}>⏻</span>
          <span>Sign out</span>
        </button>
      </nav>

    </div>
  );
}
