import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useHistory } from 'react-router-dom';

// Public, low-privilege demo account so visitors can try the app in one click.
const DEMO_EMAIL = process.env.REACT_APP_DEMO_EMAIL || 'demo@lendly.dev';
const DEMO_PASSWORD = process.env.REACT_APP_DEMO_PASSWORD || 'ZPLIUIEioM2QbHx7Q';

const LoginForm: React.FC = () => {
    const { login } = useAuth();
    const history = useHistory();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const signIn = async (email: string, password: string) => {
        setIsLoading(true);
        setError('');

        try {
            await login(email, password);
            history.push('/');
        } catch (error: any) {
            setError(error.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        return signIn(formData.email, formData.password);
    };

    const handleDemo = () => signIn(DEMO_EMAIL, DEMO_PASSWORD);

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-header">
                            <h3 className="text-center">Sign In</h3>
                        </div>
                        <div className="card-body">
                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            )}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <button 
                                    type="submit" 
                                    className="btn main-color text-white w-100"
                                    disabled={isLoading}
                                >
                                    {isLoading ? 'Signing In...' : 'Sign In'}
                                </button>
                            </form>
                            <div className="border rounded p-3 mt-3 bg-light">
                                <div className="fw-bold mb-1">Just looking around?</div>
                                <div className="small text-muted mb-2">
                                    Demo member account (shared, resets regularly):<br />
                                    <code>{DEMO_EMAIL}</code> / <code>{DEMO_PASSWORD}</code>
                                </div>
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary w-100"
                                    onClick={handleDemo}
                                    disabled={isLoading}
                                >
                                    Try the demo
                                </button>
                            </div>
                            <div className="text-center mt-3">
                                <p>Don't have an account? <Link to="/register">Sign up here</Link></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginForm; 