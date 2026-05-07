const BASE_URL = "https://jsonplaceholder.typicode.com";

async function fetchJson(path) {
  const res = await fetch(`${BASE_URL}${path}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(`Failed to fetch ${path}: ${res.status}`);
  }

  return res.json();
}

export async function getPosts() {
  return fetchJson("/posts");
}

export async function getPost(id) {
  if (!id) return null;
  return fetchJson(`/posts/${id}`);
}
