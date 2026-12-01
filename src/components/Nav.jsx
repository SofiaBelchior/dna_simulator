/** Barra de navegação inferior (somente texto). */
export default function Nav({ tabs, current, onChange }) {
  return (
    <nav aria-label="Navegação principal">
      <div>
        {tabs.map(([key, label]) => (
          <button key={key} className={current === key ? "on" : ""} onClick={() => onChange(key)}>{label}</button>
        ))}
      </div>
    </nav>
  );
}
