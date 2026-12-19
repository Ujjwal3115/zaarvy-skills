// VIOLATION: Generic neon-purple gradient, low-contrast text, whitespace-nowrap causing mobile overflow
export function HeroCard() {
  return (
    <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-3 rounded-3xl shadow-2xl">
      <h1 className="text-4xl text-purple-200 whitespace-nowrap">
        Supercharge Your Seamless AI Workflow Today
      </h1>
    </div>
  );
}
