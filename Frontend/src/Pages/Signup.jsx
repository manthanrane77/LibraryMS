import "../Styles/signup.css";

function Signup() {

    const handleSignup = (e) => {
        e.preventDefault();

        // For now, just prevent page refresh.
        // Backend signup will be added later.
        console.log("Signup form submitted");
    };

    return (
        <div className="Signup-page">

            <div className="Signup-card">

                <h1>LibraryMS</h1>

                <p className="Signup-description">
                    Please enter your signup credentials
                </p>

                <form onSubmit={handleSignup}>

                    {/* Name */}
                    <div className="form-group">

                        <label htmlFor="name">
                            Enter Name
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Enter your name"
                            required
                        />

                    </div>


                    {/* Email */}
                    <div className="form-group">

                        <label htmlFor="email">
                            Email
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            required
                        />

                    </div>


                    {/* Password */}
                    <div className="form-group">

                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Enter your password"
                            required
                        />

                    </div>


                    {/* Confirm Password */}
                    <div className="form-group">

                        <label htmlFor="confirmPassword">
                            Re-Enter Password
                        </label>

                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            placeholder="Re-enter your password"
                            required
                        />

                    </div>


                    {/* Signup Button */}
                    <button type="submit">
                        Sign Up
                    </button>

                </form>


                {/* Login Link */}
                <div className="signup-section">

                    <p>
                        Already have an account?
                    </p>

                    <a href="/login">
                        Login Now
                    </a>

                </div>

            </div>

        </div>
    );
}

export default Signup;