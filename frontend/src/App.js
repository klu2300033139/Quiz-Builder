
import React, {useState, useEffect} from 'react';
import axios from 'axios';
import './App.css';

function App(){
  const [token, setToken] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [title, setTitle] = useState('');
  const [quizzes, setQuizzes] = useState([]);

  const API = process.env.REACT_APP_API_BASE || '/api';

  const login = async ()=>{
    try{
      const res = await axios.post(API + '/auth/login', { username, password });
      setToken(res.data.token);
      loadQuizzes(res.data.token);
    }catch(e){ alert('Login failed'); }
  };

  const loadQuizzes = async (t)=>{
    try{
      const res = await axios.get(API + '/quizzes', { headers: { Authorization: 'Bearer ' + (t||token) } });
      setQuizzes(res.data);
    }catch(e){ setQuizzes([]); }
  };

  const createQuiz = async ()=>{
    try{
      await axios.post(API + '/quizzes', { title }, { headers: { Authorization: 'Bearer ' + token } });
      setTitle('');
      loadQuizzes();
    }catch(e){ alert('Create failed'); }
  };

  const del = async (id)=>{
    await axios.delete(API + '/quizzes/' + id, { headers: { Authorization: 'Bearer ' + token } });
    loadQuizzes();
  };

  return (<div className="container">
    <h1>Quiz Builder</h1>
    {!token ? <div className="auth">
      <input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
      <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
    </div> : <div className="app">
      <button onClick={()=>{ setToken(null); setQuizzes([]); }}>Logout</button>
      <h2>Create Quiz</h2>
      <input placeholder="title" value={title} onChange={e=>setTitle(e.target.value)} />
      <button onClick={createQuiz}>Create</button>
      <h2>Quizzes</h2>
      <ul>
        {quizzes.map(q=> <li key={q.id}>{q.title} <button onClick={()=>del(q.id)}>Delete</button></li>)}
      </ul>
    </div>}
  </div>);
}

export default App;
