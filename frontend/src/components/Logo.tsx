import { Wallet } from "lucide-react";

export function Logo() {
  return (
    <div className="brand">
      <div className="brand-icon">
        <Wallet size={24} strokeWidth={2.2} />
      </div>

      <span className="brand-name">
        Finance<span>Tracker</span>
      </span>
    </div>
  );
}