import "./Categories.css";

const categories = [
  {
    id:1,
    icon:"👟",
    title:"Shoes",
    items:"120 Products"
  },
  {
    id:2,
    icon:"⌚",
    title:"Watches",
    items:"80 Products"
  },
  {
    id:3,
    icon:"🎧",
    title:"Audio",
    items:"95 Products"
  },
  {
    id:4,
    icon:"💻",
    title:"Electronics",
    items:"150 Products"
  }
];

function Categories() {
  return (
    <section className="categories">

      <h2>Browse Categories</h2>

      <div className="category-grid">

        {categories.map((category)=>(
          <div className="category-card" key={category.id}>

            <h1>{category.icon}</h1>

            <h3>{category.title}</h3>

            <p>{category.items}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Categories;