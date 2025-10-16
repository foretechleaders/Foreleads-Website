import matter from 'gray-matter';

export function parsePost(raw, path){
  const { data, content } = matter(raw);
  const slug = path.split('/').pop().replace(/\.md$/, '');
  const meta = {
    slug,
    title: data.title || slug,
    date: data.date || '',
    excerpt: data.excerpt || '',
  };
  return { meta, content };
}
