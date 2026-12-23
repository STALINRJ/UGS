import { Gem, Leaf, Lightbulb, Wallet } from "lucide-react";
import { qcis } from "../data/about";

const icons = [Gem, Wallet, Lightbulb, Leaf];

export default function Qcis() {
  return (
    <dl className="qcis">
      {qcis.map((item, index) => {
        const Icon = icons[index];
        return (
          <div key={item.title}>
            <Icon size={26} aria-hidden="true" />
            <dt>{item.title}</dt>
            <dd>{item.desc}</dd>
          </div>
        );
      })}
    </dl>
  );
}
