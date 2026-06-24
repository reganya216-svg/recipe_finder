function CategoryButtons({ onSearch }) {
  return (
    <div className="categories">

      <button onClick={() => onSearch("chicken")}>
        Chicken
      </button>
      <button onClick={() => onSearch("egg")}>
        Egg
      </button>
      <button onClick={() => onSearch("rice")}>
        Rice
      </button>
      <button onClick={() => onSearch("beef")}>
        Beef
      </button>
    </div>
  );
}

export default CategoryButtons;