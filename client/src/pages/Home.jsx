import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get('/posts');
        setPosts(response.data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading posts...</p>
      </div>
    );
  }

  return (
    <div>
      <section className="hero">
        <h1>Welcome to MERN Blog</h1>
        <p>Discover amazing stories and share your thoughts with the world</p>
      </section>

      <div className="posts-grid">
        {posts.length === 0 ? (
          <div className="card">
            <p>No posts available. Be the first to create one!</p>
          </div>
        ) : (
          posts.map((post) => (
            <article key={post._id} className="post-card">
              <div className="post-header">
                <div>
                  <h2 className="post-title">{post.title}</h2>
                  <div className="post-meta">
                    By {post.author?.username || 'Unknown'} • {formatDate(post.createdAt)}
                  </div>
                </div>
              </div>
              
              <div className="post-content">
                {post.content}
              </div>
              
              <div className="post-actions">
                <span className="like-button">
                  ❤️ {post.likes?.length || 0} likes
                </span>
                <span>
                  💬 {post.comments?.length || 0} comments
                </span>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
