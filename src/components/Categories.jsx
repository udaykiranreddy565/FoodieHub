function Categories() {
  const categories = [
    { name: "Ramen", emoji: "🍜" },
    { name: "Sushi", emoji: "🍣" },
    { name: "Rice Bowls", emoji: "🍱" },
    { name: "Snacks", emoji: "🥟" },
    { name: "Desserts", emoji: "🍡" },
    { name: "Drinks", emoji: "🍵" }
  ];

  return (
    <section className="categories">
      <h2>What are you craving?</h2>

      <div className="category-list">
        {categories.map((item) => (
          <div className="category-card" key={item.name}>
            <span>{item.emoji}</span>
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;