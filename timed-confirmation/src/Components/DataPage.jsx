import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DataPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(response => {
        setPosts(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch data.');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center mt-10 text-xl">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Fetched Data</h1>
      <ul className="space-y-2">
        {posts.map(post => (
          <li key={post.id} className="p-4 border rounded shadow">
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DataPage;
