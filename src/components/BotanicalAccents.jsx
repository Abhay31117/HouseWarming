import React from 'react';

export default function BotanicalAccents() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top Left Leaf */}
      <img
        src="/decor/leaf-1.png"
        alt="Botanical Decor Top Left"
        className="absolute -top-6 -left-6 w-24 sm:w-36 opacity-35 select-none pointer-events-none"
      />

      {/* Top Right Leaf */}
      <img
        src="/decor/leaf-2.png"
        alt="Botanical Decor Top Right"
        className="absolute -top-6 -right-6 w-28 sm:w-40 opacity-35 select-none pointer-events-none"
      />

      {/* Middle Left Leaf */}
      <img
        src="/decor/leaf-3.png"
        alt="Botanical Decor Middle Left"
        className="absolute top-1/3 -left-8 w-24 sm:w-32 opacity-25 select-none pointer-events-none"
      />

      {/* Lower Right Leaf */}
      <img
        src="/decor/leaf-4.png"
        alt="Botanical Decor Lower Right"
        className="absolute bottom-12 -right-8 w-24 sm:w-36 opacity-25 select-none pointer-events-none"
      />
    </div>
  );
}
