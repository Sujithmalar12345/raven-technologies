const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export async function api(path, options={}) {
  const token = localStorage.getItem('raven_admin_token');
  const headers = { ...(options.body ? {'Content-Type':'application/json'} : {}), ...(token ? {Authorization:`Bearer ${token}`} : {}), ...options.headers };
  const response = await fetch(`${API_URL}${path}`,{...options,headers});
  if (response.status === 204) return null;
  const data = await response.json().catch(()=>({message:'Unexpected server response.'}));
  if (!response.ok) throw new Error(data.message || 'Request failed.');
  return data;
}
