import "./Categories.css";

const categories = [
  "Electronics",
  "Fashion",
  "Home & Kitchen",
  "Grocery",
  "Beauty",
  "Furniture",
  "Sports",
  "Books",
];

export default function Categories() {
  return (
    <div className="categories">
      {categories.map((cat) => (
        <div key={cat} className="category">
          <div className="icon">{cat[0]}</div>
          <p>{cat}</p>
        </div>
      ))}
    </div>
  );
}
