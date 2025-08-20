import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserPosts = async () => {
      try {
        const response = await axios.get('/posts');
        // Filter posts by current user
        const userPosts = response.data.filter(post => post.author._id === user._id);
        setPosts(userPosts);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchUserPosts();
    }
  }, [user]);

  const handleDeletePost = async (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`/posts/${postId}`);
        setPosts(posts.filter(post => post._id !== postId));
      } catch (error) {
        console.error('Error deleting post:', error);
        alert('Failed to delete post');
      }
    }
  };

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
        <p>Loading your posts...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Welcome to Your Dashboard, {user?.username}!</h1>
          <Link to="/create-post" className="btn btn-primary">
            Create New Post
          </Link>
        </div>
        
        <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
          <div className="stat-card">
            <h3>Total Posts</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>
              {posts.length}
            </p>
          </div>
          <div className="stat-card">
            <h3>Total Likes</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>
              {posts.reduce((total, post) => total + (post.likes?.length || 0), 0)}
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Your Posts</h2>
        
        {posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p>You haven't created any posts yet.</p>
            <Link to="/create-post" className="btn btn-primary">
              Create Your First Post
            </Link>
          </div>
        ) : (
          <div className="posts-grid">
            {posts.map((post) => (
              <article key={post._id} className="post-card">
                <div className="post-header">
                  <div>
                    <h3 className="post-title">{post.title}</h3>
                    <div className="post-meta">
                      Created on {formatDate(post.createdAt)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      onClick={() => handleDeletePost(post._id)}
                      className="btn btn-danger"
                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                
                <div className="post-content">
                  {post.content}
                </div>
                
                <div className="post-actions">
                  <span>❤️ {post.likes?.length || 0} likes</span>
                  <span>💬 {post.comments?.length || 0} comments</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
