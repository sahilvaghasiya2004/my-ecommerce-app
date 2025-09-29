import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser, clearRegistrationStatus } from '../redux/authSlice'; 

function SignupPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { error, registrationSuccess } = useSelector((state) => state.auth);

    useEffect(() => {
        if (registrationSuccess) {
            alert('Registration Successful! Please log in now.');
            dispatch(clearRegistrationStatus());
            navigate('/login'); 
        }
    }, [registrationSuccess, dispatch, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (username && password ) {
            dispatch(registerUser({ 
                username, 
                password, 
            }));
        }
    };

    return (
        <div className="signup-container">
            <h2>Create New Account</h2>
            
            <form onSubmit={handleSubmit} className="signup-form">
                
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                
                {/* त्रुटि प्रबंधन */}
                {error && <p style={{ color: 'red' }}>Error: {error}</p>}
                
                <button type="submit">
                    Sign Up
                </button>
            </form>

            <p style={{ marginTop: '15px' }}>
                Already have an account? <span onClick={() => navigate('/login')} style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}>Login here</span>
            </p>
        </div>
    );
}

export default SignupPage;