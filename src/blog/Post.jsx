import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { parsePost } from './utils';

const modules = import.meta.glob('./posts/*.md', { as: 'raw', eager: true });

export default function BlogPost(){
  const { slug } = useParams();
  const entry = Object.entries(modules).find(([path]) => path.includes(`${slug}.md`));
  if(!entry){
    return (
      <div className="max-w-3xl mx-auto px-6 py-12">
        <p>Post not found.</p>
        <Link to="/blog" className="text-indigo-600">Back to Blog</Link>
      </div>
    );
  }
  const [path, raw] = entry;
  const { meta, content } = parsePost(raw, path);
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 md:px-8 lg:px-12 py-12">
        <h1 className="text-3xl font-bold">{meta.title}</h1>
        <div className="text-xs text-gray-500 mt-1">{meta.date}</div>
        <article className="prose prose-indigo mt-6 max-w-none">
          <ReactMarkdown>{content}</ReactMarkdown>
        </article>
        <div className="mt-10">
          <Link to="/blog" className="text-sm text-gray-600 hover:text-indigo-600">← Back to Blog</Link>
        </div>
      </div>
    </div>
  );
}
