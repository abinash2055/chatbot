import React from "react";
import SolutionPageLayout from "../../components/SolutionPageLayout";
import { ShoppingCart, BarChart3, Users } from "lucide-react";

const POSSystem = ({ theme }) => {
  const isDark = theme === "dark";
  const skeletonColor = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)";
  const panelBg = isDark ? "rgba(255, 255, 255, 0.02)" : "rgba(0, 0, 0, 0.02)";
  const borderColor = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)";

  return (
    <SolutionPageLayout
      label="Retail Technology"
      headline="Smart POS Systems for Efficient Operations"
      description="Modern point-of-sale solutions designed to simplify transactions, inventory, and sales management."
      layoutVariant="centered"
      status={true}
      highlights={[
        {
          title: "Billing Systems",
          description: "Fast, reliable transaction processing designed for high-volume retail environments.",
          points: [
            "Multi-payment support: cash, card, QR, and UPI",
            "Split billing and discount management",
            "Tax calculation and GST-compliant invoicing",
            "Offline mode with automatic sync on reconnect"
          ]
        },
        {
          title: "Inventory Tracking",
          description: "Real-time stock management and alerts across all your business locations.",
          points: [
            "Low-stock threshold alerts and auto-reorder",
            "Barcode and QR code scanning integration",
            "Multi-location inventory synchronization",
            "Supplier management and purchase order tracking"
          ]
        },
        {
          title: "Analytics Dashboard",
          description: "Deep visual insights into sales performance, customer trends, and growth.",
          points: [
            "Daily, weekly, and monthly sales breakdowns",
            "Best-selling product and category reports",
            "Customer purchase frequency and lifetime value",
            "Staff performance and shift-based reporting"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container" style={{ display: "flex", flexDirection: "column", padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
            <div style={{ fontSize: "1.2rem", fontWeight: 700 }}>POS Terminal</div>
            <div style={{ display: "flex", gap: "1rem" }}>
              <div style={{ padding: "0.5rem 1rem", background: "var(--brand-dim)", color: "var(--brand)", borderRadius: "8px", fontSize: "0.8rem", fontWeight: 700 }}>Active Session</div>
            </div>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
            flex: 1
          }}>
            <div style={{ background: panelBg, borderRadius: "20px", border: `1px solid ${borderColor}`, padding: "1.5rem" }}>
              <div style={{ height: "40px", borderBottom: `1px solid ${borderColor}`, marginBottom: "1rem" }} />
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                  <div style={{ width: "40%", height: "12px", background: skeletonColor, borderRadius: "4px" }} />
                  <div style={{ width: "20%", height: "12px", background: "var(--brand)", opacity: 0.3, borderRadius: "4px" }} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ flex: 1, background: "rgba(34, 197, 94, 0.1)", borderRadius: "20px", border: "1px solid rgba(34, 197, 94, 0.2)", padding: "1.5rem" }}>
                <div style={{ fontSize: "0.7rem", color: "#22c55e", fontWeight: 700, marginBottom: "0.5rem" }}>TOTAL SALES</div>
                <div style={{ fontSize: "1.5rem", fontWeight: 800 }}>$12,450.00</div>
              </div>
              <div style={{ flex: 1, background: panelBg, borderRadius: "20px", border: `1px solid ${borderColor}`, padding: "1.5rem" }}>
                <div style={{ fontSize: "0.7rem", opacity: 0.5, fontWeight: 700, marginBottom: "0.5rem" }}>INVENTORY</div>
                <div style={{ height: "10px", width: "100%", background: skeletonColor, borderRadius: "5px", overflow: "hidden" }}>
                  <div style={{ width: "75%", height: "100%", background: "var(--brand)" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
};

export default POSSystem;
