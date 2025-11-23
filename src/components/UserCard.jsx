import { useState, useRef, useEffect, useCallback } from "react";
import "../User.css";
import { getPosts } from "../index.jsx";
import Post from "./PostCard.jsx";

function UserCard({ user, setSelectedUserId }) {
  const [posts, setPosts] = useState([]);
  const [showPosts, setShowPosts] = useState(false);
  const [loading, setLoading] = useState(false);

  const postsRef = useRef(null); //Ref for posts
  const btnRef = useRef(null); //Ref for making the button RED

  const scrollRef = useRef(null); //Ref for scrolling posts
  const currentIndexRef = useRef(0); //Ref for current index in posts

  function scrollPost(direction) {
    const listNode = scrollRef.current;
    const items = listNode.querySelectorAll(".post-item");

    if (!items.length) return;

    // Move index left or right
    currentIndexRef.current = Math.min(
      Math.max(currentIndexRef.current + direction, 0),
      items.length - 1
    );

    const itemToScroll = items[currentIndexRef.current];

    itemToScroll.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }

  const handleShowPosts = useCallback(async () => {
    const newState = !showPosts;
    setShowPosts(newState);

    if (newState) {
      setSelectedUserId(user.id);
    } else {
      setSelectedUserId(null);
    }

    if (newState && posts.length === 0) {
      setLoading(true);
      const userPosts = await getPosts(user.id);
      setPosts(userPosts);
      setLoading(false);
    }
  }, [showPosts, user.id, posts.length, setSelectedUserId]);

  // Scroll when posts are shown
  useEffect(() => {
    if (showPosts && postsRef.current) {
      postsRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [showPosts]);

  const clickMe = () => {
    if (!showPosts) {
      btnRef.current.style.backgroundColor = "red"; // When opening posts
      btnRef.current.style.color = "white";
    } else {
      btnRef.current.style.backgroundColor = ""; // Resets when hiding posts
      btnRef.current.style.color = "";
    }
  };

  return (
    <div className={`user-card ${showPosts ? "expanded-card" : ""}`}>
      {/* User Card */}
      <h2>{user.name}</h2>
      <p>
        <strong>Username:</strong> {user.username}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>City:</strong> {user.address.city}
      </p>
      <p>
        <strong>Company:</strong> {user.company.name}
      </p>

      <button
        ref={btnRef}
        onClick={() => {
          handleShowPosts();
          clickMe();
        }}
      >
        {showPosts ? "Hide Posts" : "See Posts"}
      </button>

      {/* Show posts */}
      {showPosts && (
        <div className="posts-section" ref={postsRef}>
          {loading ? (
            <p>Loading posts...</p>
          ) : (
            <>
              <div className="posts-nav">
                <button onClick={() => scrollPost(-1)}>Left</button>
                <button onClick={() => scrollPost(1)}>Right</button>
              </div>

              <ul className="posts-list" ref={scrollRef}>
                {posts.map((post) => (
                  <li key={post.id} className="post-item">
                    <Post post={post} />
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default UserCard;
