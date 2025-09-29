import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../redux/authSlice'; 

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error, token } = useSelector((state) => state.auth);

    useEffect(() => {
        if (token) {
            navigate('/'); 
        }
    }, [token, navigate]); 

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (username && password) {
            dispatch(loginUser({ username, password }));
        }
    };

    return (
        <div className="login-container" style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>User Login</h2>
            
            <form onSubmit={handleSubmit} className="login-form" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                
                <input
                    type="text"
                    placeholder="Username (kminchelle)"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    style={{ padding: '10px', border: '1px solid #ddd' }}
                />
                
                <input
                    type="password"
                    placeholder="Password (0lelplR)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ padding: '10px', border: '1px solid #ddd' }}
                />
                
                {error && <p style={{ color: 'red', margin: 0 }}>Error: {error}</p>}
                
                <button type="submit" disabled={loading} style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
                
            </form>
            
            <p style={{ marginTop: '20px', fontSize: '0.9em', textAlign: 'center' }}>
                **Testing Credentials:** <br/>
                Username: `kminchelle` | Password: `0lelplR`
            </p>
            
        </div>
    );
}
export default LoginPage;