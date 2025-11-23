import { useState, useEffect, useReducer, useRef, useMemo } from "react";
import "./App.css";
import { getUsers } from "./index.jsx";
import UserCard from "./components/UserCard.jsx";
import "./input.css";

const initialState = {
  query: "",
  filteredUsers: [],
  sortBy: "name",
};

// Reducer function to manage state
// for search query, filtered users, and sorting
function reducer(state, action) {
  switch (action.type) {
    case "SET_QUERY":
      return { ...state, query: action.payload };
    case "SET_FILTERED_USERS":
      return { ...state, filteredUsers: action.payload };
    case "SET_SORT":
      return { ...state, sortBy: action.payload };
    default:
      return state;
  }
}

function App() {
  const [data, setData] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const [state, dispatch] = useReducer(reducer, initialState);

  const inputRef = useRef(null);

  useEffect(() => {
    getUsers().then((users) => setData(users));

    // Focus input whenever the page loads
    if (inputRef.current) inputRef.current.focus();
  }, []);

  useEffect(() => {
    getUsers().then((users) => {
      setData(users);
      dispatch({ type: "SET_FILTERED_USERS", payload: users });
    });
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    dispatch({ type: "SET_QUERY", payload: query });

    if (data) {
      const filtered = data.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query)
      );
      dispatch({ type: "SET_FILTERED_USERS", payload: filtered });
    }
  };

  // Memoized sorted users
  const sortedUsers = useMemo(() => {
    if (!state.filteredUsers) return [];

    const usersCopy = [...state.filteredUsers];
    if (state.sortBy === "name") {
      usersCopy.sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.sortBy === "email") {
      usersCopy.sort((a, b) => a.email.localeCompare(b.email));
    } else if (state.sortBy === "city") {
      usersCopy.sort((a, b) => a.address.city.localeCompare(b.address.city));
    }
    return usersCopy;
  }, [state.filteredUsers, state.sortBy]);

  return (
    <div className="App">
      {/* Search input */}
      <div className="input">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search by name or email"
          value={state.query}
          onChange={handleSearch}
        />
      </div>

      {/* Sort dropdown */}
      <div className="parent-sort-container">
        <div className="sort-controls">
          <label>Sort by: </label>
          <select
            value={state.sortBy}
            onChange={(e) =>
              dispatch({ type: "SET_SORT", payload: e.target.value })
            }
          >
            <option value="name">Name</option>
            <option value="email">Email</option>
            <option value="city">City</option>
          </select>
        </div>
      </div>

      <h1>EXPLORE POSTS FROM USERS</h1>
      <div className="users-list">
        {sortedUsers.length > 0 ? (
          sortedUsers
            .filter((user) =>
              selectedUserId === null ? true : user.id === selectedUserId
            )
            .map((user) => (
              <UserCard
                key={user.id}
                user={user}
                selectedUserId={selectedUserId}
                setSelectedUserId={setSelectedUserId}
              />
            ))
        ) : (
          <p>No Users found</p>
        )}
      </div>
    </div>
  );
}

export default App;
