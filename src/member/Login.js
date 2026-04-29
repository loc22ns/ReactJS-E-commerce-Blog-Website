import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Login = () => {

  const [inputs, setInputs] = useState({});
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  
  function handleChange(e) {
    setInputs({...inputs, [e.target.name]: e.target.value,});
  }

  function handleSubmit(e){
    e.preventDefault();
    let flag = true;
    let errorSubmit ={};

    if(! inputs.email){
      flag = false
      errorSubmit.email ='vui long nhap email'
    }

    if(! inputs.password){
      flag = false
      errorSubmit.password = 'vui long nhap password'
    }

    if(!flag){
      setErrors(errorSubmit)
    }else{
      const data ={
        email: inputs.email,
        password: inputs.password,
        level: 0,
      }

      axios.post("http://localhost/laravel8/laravel8/public/api/login", data)
      .then((res) => {
        if(res.data.errors){
          setErrors(res.data.errors)
        }else{
          alert("login thanh cong")
          console.log(res);
          localStorage.setItem("token", res.data.token);
          localStorage.setItem("auth", JSON.stringify(res.data.Auth));
          navigate('/')
        }
        
      })
      .catch(function(error){
        console.log(error);
      })
    }

  }



  
  return (
    <div className="col-sm-4 col-sm-offset-1">
      <div className="login-form">
      <h2>Login to your account</h2>
        <form onSubmit={handleSubmit}>
            <input type="text" name='email' placeholder='email' onChange={handleChange}/>
            <p>{errors.email}</p>
            <input name='password' placeholder='password' onChange={handleChange}/>
            <p>{errors.password}</p>
            <span>
								<input type="checkbox" className="checkbox"/> 
								Keep me signed in
							</span>
            <button type='submit' className='btn btn-default'>LOGIN</button>
        </form>
      </div>
    </div>
  )
}

export default Login