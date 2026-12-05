export default function TagList({ items, className = "tag-list" }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  );
}
