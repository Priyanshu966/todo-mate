import { PRIORITIES, CATEGORIES } from "../utils/taskConstants";
import {
  ArrowDownWideNarrow,
  ChevronDown,
  Filter,
  Folder,
  Search,
  X,
} from "lucide-react";
import { useSelector } from "react-redux";

const Filters = () => {
  const {
    search,
    setSearch,
    priorityFilter,
    setPriorityFilter,
    categoryFilter,
    setCategoryFilter,
    sort,
    setSort,
  } = useSelector((store) => store.tasks);
  return (
    <div className="filter-bar">
      <div className="search-wrap">
        <Search size={17} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your tasks..."
          aria-label="Search tasks"
        />
        {search && (
          <button onClick={() => setSearch("")} aria-label="Clear search">
            <X size={15} />
          </button>
        )}
      </div>
      <div className="filter-selects">
        <label className="filter-select">
          <Filter size={15} />
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            aria-label="Filter by priority"
          >
            <option value="All">Priority</option>
            {PRIORITIES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <ChevronDown size={14} />
        </label>
        <label className="filter-select">
          <Folder size={15} />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
          >
            <option value="All">Category</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <ChevronDown size={14} />
        </label>
        <label className="filter-select">
          <ArrowDownWideNarrow size={15} />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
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
