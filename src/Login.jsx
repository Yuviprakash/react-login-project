import React, { useState } from 'react'

function Login() {

    const [email, setEmail]=useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
    
    if( email ==="admin@gmail.com" && password==="12345")
    {
        setMessage("Login Successfully");
    }
    else{
        setMessage("Invalid Email or Password")
    }
    };
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
            <input 
            type="email"
            placeholder='Enter email'
            onChange={(e) => setEmail(e.target.value)}>
            </input>
            <br /><br />

        <input
          type="password"
          placeholder="Enter password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button>Login</button>
        </form>
        <p>{message}</p>
    </div>
  )
}
export default Login