import { PRIORITIES, CATEGORIES } from "../utils/taskConstants";
import {
  setPriorityFilter,
  setCategoryFilter,
  setSearch,
  setSort,
} from "../features/tasksSlice";
import {
  ArrowDownWideNarrow,
  ChevronDown,
  Filter,
  Folder,
  Search,
  X,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

const capitalize = (str) =>
  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

const Filters = () => {
  const dispatch = useDispatch();
  const { search, priorityFilter, categoryFilter, sort } = useSelector(
    (store) => store.tasks,
  );
  return (
    <div className="filter-bar">
      <div className="search-wrap">
        <Search size={17} />
        <input
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          placeholder="Search your tasks..."
          aria-label="Search tasks"
        />
        {search && (
          <button
            onClick={() => dispatch(setSearch(""))}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>
      <div className="filter-selects">
        <label className="filter-select">
          <Filter size={15} />
          <select
            value={capitalize(priorityFilter)}
            onChange={(e) => dispatch(setPriorityFilter(e.target.value))}
            aria-label="Filter by priority"
          >
            <option value="All">Priority</option>
            {PRIORITIES.map((p) => (
              <option key={p}>{capitalize(p)}</option>
            ))}
          </select>
          <ChevronDown size={14} />
        </label>
        <label className="filter-select">
          <Folder size={15} />
          <select
            value={capitalize(categoryFilter)}
            onChange={(e) => dispatch(setCategoryFilter(e.target.value))}
            aria-label="Filter by category"
          >
            <option value="All">Category</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{capitalize(c)}</option>
            ))}
          </select>
          <ChevronDown size={14} />
        </label>
        <label className="filter-select">
          <ArrowDownWideNarrow size={15} />
          <select
            value={sort}
            onChange={(e) => dispatch(setSort(e.target.value))}
            aria-label="Sort tasks"
          >
            <option value="date">Due date</option>
            <option value="priority">Priority</option>
            <option value="newest">Newest</option>
            <option value="alphabetical">A to Z</option>
          </select>
          <ChevronDown size={14} />
        </label>
      </div>
    </div>
  );
};

export default Filters;
