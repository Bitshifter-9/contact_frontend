
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState('');

  // Use your Render backend URL
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';
useEffect(() => {
  fetchContacts();
}, []);

  const fetchContacts = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/contacts`);
      setContacts(data);
    } catch (err) {
      setMsg('Failed to load contacts');
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API_URL}/api/contacts/${editId}`, form);
      } else {
        await axios.post(`${API_URL}/api/contacts`, form);
      }
      setForm({ name: '', email: '', phone: '' });
      setEditId(null);
      fetchContacts();
      setMsg('');
    } catch (err) {
      setMsg('Error saving');
    }
  };

  const startEdit = (c) => {
    setForm({ name: c.name, email: c.email, phone: c.phone });
    setEditId(c.id);
  };

  const del = async (id) => {
    await axios.delete(`${API_URL}/api/contacts/${id}`);
    fetchContacts();
  };

  return (
    <div className="App">
      <h1>Contacts App</h1>
      {msg && <p style={{ color: 'red' }}>{msg}</p>}

      <form onSubmit={submit}>
        <input placeholder="Name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input type="email" placeholder="Email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input type="tel" placeholder="Phone" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <button>{editId ? 'Update' : 'Add'}</button>
      </form>

      <ul>
        {contacts.map(c => (
          <li key={c.id}>
            <div><strong>{c.name}</strong><br />{c.email} | {c.phone}</div>
            <div>
              <button onClick={() => startEdit(c)}>Edit</button>
              <button onClick={() => del(c.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
