import React, { type ReactNode } from 'react';
import ScrollStack, { ScrollStackItem } from '../ScrollStack';

/** Uses the page's own scroll (no scroll hijacking: smoothScroll is off). */
const PhaseStackInner: React.FC<{ cards: ReactNode[] }> = ({ cards }) => (
  <div className="v3-stack">
    <ScrollStack
      useWindowScroll
      smoothScroll={false}
      stackPosition="14%"
      itemDistance={64}
      itemStackDistance={22}
      itemScale={0.02}
      baseScale={0.92}
      holdDistance={80}
    >
      {cards.map((c, i) => (
        <ScrollStackItem key={i}>{c}</ScrollStackItem>
      ))}
    </ScrollStack>
  </div>
);

export default PhaseStackInner;
