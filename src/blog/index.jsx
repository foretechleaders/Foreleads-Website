import React from 'react';
import { Link } from 'react-router-dom';
import { parsePost } from './utils';

const modules = import.meta.glob('./posts/*.md', { as: 'raw', eager: true });

export default function BlogList(){
  const posts = Object.entries(modules).map(([path, raw]) => parsePost(raw, path).meta);
  posts.sort((a,b) => (a.date < b.date ? 1 : -1));
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12 py-12">
        <h1 className="text-3xl font-bold">Leadership Insights</h1>
        <p className="text-gray-600 mt-2">Articles and updates from Dr. Anthony Foreman.</p>
        <div className="mt-8 space-y-6">
          {posts.map(p => (
            <article key={p.slug} className="border rounded-xl p-5 hover:shadow transition">
              <h2 className="text-xl font-semibold"><Link to={`/blog/${p.slug}`} className="text-indigo-700 hover:underline">{p.title}</Link></h2>
              <div className="text-xs text-gray-500 mt-1">{p.date}</div>
              <p className="text-gray-700 mt-2">{p.excerpt}</p>
              <div className="mt-3">
                <Link to={`/blog/${p.slug}`} className="text-indigo-600 text-sm">Read more →</Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <Link to="/" className="text-sm text-gray-600 hover:text-indigo-600">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
