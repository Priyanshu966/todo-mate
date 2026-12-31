import { CATEGORIES } from "../utils/taskConstants";
import { Folder, GraduationCap, Heart, Laptop } from "lucide-react";
import { dateOffset } from "../utils/date";
import { useSelector } from "react-redux";

function CategoryIcon({ name, size = 15 }) {
  if (name === "Study") return <GraduationCap size={size} />;
  if (name === "Work") return <Laptop size={size} />;
  return <Heart size={size} />;
}

const CategoryCard = () => {
  const { tasks } = useSelector((store) => store.tasks);

  // Functions to create
  const onChoose = () => {};
  const activeCategory = "Personal";
  // over

  const all = CATEGORIES.map((category) => ({
    category,
    count: tasks.filter((t) => t.category === category).length,
  }));
  return (
    <section className="panel category-panel">
      <div className="panel-heading compact-heading">
        <div className="heading-icon heading-peach">
          <Folder size={18} />
        </div>
        <div>
          <h3>Task corners</h3>
          <p>Find things by category</p>
        </div>
      </div>
      <div className="category-list">
        {all.map(({ category, count }) => (
          <button
            key={category}
            onClick={() =>
              onChoose(activeCategory === category ? "ALL" : category)
            }
            className={`category-card category-card-${category.toLowerCase()} ${activeCategory === category ? "category-selected" : ""}`}
          >
            <span className="category-card-icon">
              <CategoryIcon name={category} size={17} />
            </span>
            <span className="category-card-name">{category}</span>
            <span className="category-card-count">{count}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default CategoryCard;
