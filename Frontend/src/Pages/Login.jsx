import "../Styles/login.css";

function Login() {

    const handleLogin = (e) => {
        e.preventDefault();

        // For now, just prevent page refresh.
        // Backend login will be added later.
        console.log("Login form submitted");
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <h1>LibraryMS</h1>

                <h2>Welcome Back!</h2>

                <p className="login-description">
                    Please enter your login credentials
                </p>

                <form onSubmit={handleLogin}>

                    <div className="form-group">
                        <label htmlFor="email">
                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            required
                        />
                    </div>


                    <div className="form-group">
                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            required
                        />
                    </div>


                    <div className="forgot-password">
                        <a href="#">
                            Forgot Password?
                        </a>
                    </div>


                    <button type="submit">
                        Login
                    </button>

                </form>


                <div className="signup-section">
                    <p>
                        Don't have an account?
                    </p>

                    <a href="/signup">
                        Sign Up Now
                    </a>
                </div>

            </div>

        </div>
    );
}

export default Login;