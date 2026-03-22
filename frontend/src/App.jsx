import React, { useState, useEffect } from 'react';

function App() {
  const [view, setView] = useState('add');
  const [people, setPeople] = useState([]);
  const [person, setPerson] = useState({ full_name: '', email: '' });
  const [edit, setEdit] = useState(null);

  const fetchPeople = async () => {
    const res = await fetch('http://localhost:5001/api/people');
    const data = await res.json();
    setPeople(data);
  };

  useEffect(() => {
    if (view === 'list') fetchPeople();
  }, [view]);

  const save = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5001/api/people', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(person)
    });
    if (res.status === 201) {
      alert('Person added successfully!');
      setPerson({ full_name: '', email: '' });
    } else {
      alert('Could not add person. Email might be in use.');
    }
  };

  const remove = async (id) => {
    if (window.confirm('Are you sure you want to delete this person?')) {
      await fetch(`http://localhost:5001/api/people/${id}`, { method: 'DELETE' });
      fetchPeople();
    }
  };

  const update = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:5001/api/people/${edit.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(edit)
    });
    setEdit(null);
    fetchPeople();
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <nav className="bg-indigo-700 text-white shadow-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tight">PersonManager</span>
          <div className="space-x-4">
            <button onClick={() => setView('add')} className={`px-3 py-1 rounded transition ${view === 'add' ? 'bg-indigo-800' : 'hover:bg-indigo-600'}`}>Register</button>
            <button onClick={() => setView('list')} className={`px-3 py-1 rounded transition ${view === 'list' ? 'bg-indigo-800' : 'hover:bg-indigo-600'}`}>People List</button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-10">
        {view === 'add' ? (
          <form onSubmit={save} className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-indigo-900">Add New Person</h2>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2 text-gray-600">Full Name</label>
              <input placeholder="Ex: John Doe" value={person.full_name} onChange={e => setPerson({...person, full_name: e.target.value})} className="w-full border-gray-200 border-2 p-3 rounded-lg focus:outline-none focus:border-indigo-500 transition" required />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2 text-gray-600">Email Address</label>
              <input placeholder="Ex: john@example.com" type="email" value={person.email} onChange={e => setPerson({...person, email: e.target.value})} className="w-full border-gray-200 border-2 p-3 rounded-lg focus:outline-none focus:border-indigo-500 transition" required />
            </div>
            <button className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 shadow-md transition transform active:scale-95">Register Person</button>
          </form>
        ) : (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <h2 className="text-xl font-bold text-indigo-900">All Registered Records</h2>
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-100 text-gray-600 uppercase text-xs font-bold tracking-wider">
                  <th className="px-6 py-4">Full Name</th>
                  <th className="px-6 py-4">Email Address</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {people.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium">{p.full_name}</td>
                    <td className="px-6 py-4 text-gray-600">{p.email}</td>
                    <td className="px-6 py-4 text-center space-x-2">
                      <button onClick={() => setEdit(p)} className="bg-amber-100 text-amber-700 px-3 py-1 rounded-md font-semibold hover:bg-amber-200 transition">Edit</button>
                      <button onClick={() => remove(p.id)} className="bg-rose-100 text-rose-700 px-3 py-1 rounded-md font-semibold hover:bg-rose-200 transition">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {edit && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={update} className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full border border-gray-100">
            <h3 className="text-2xl font-bold mb-6 text-indigo-900">Update Personal Info</h3>
            <div className="space-y-4">
              <input value={edit.full_name} onChange={e => setEdit({...edit, full_name: e.target.value})} className="w-full border-2 p-3 rounded-lg focus:outline-none focus:border-indigo-500" placeholder="Full Name" />
              <input value={edit.email} onChange={e => setEdit({...edit, email: e.target.value})} className="w-full border-2 p-3 rounded-lg focus:outline-none focus:border-indigo-500" placeholder="Email" />
              <div className="flex gap-3 pt-4">
                <button className="flex-1 bg-green-600 text-white font-bold py-2 rounded-lg hover:bg-green-700 transition">Save</button>
                <button type="button" onClick={() => setEdit(null)} className="flex-1 bg-gray-200 text-gray-700 font-bold py-2 rounded-lg hover:bg-gray-300 transition">Cancel</button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
