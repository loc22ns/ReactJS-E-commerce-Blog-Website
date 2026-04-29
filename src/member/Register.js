
import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [inputs, setInputs] = useState({});
  const [errors, setErrors] = useState({});
  const [avatar, setAvatar] = useState(""); 
  const [file, setFile] = useState(null);   

  function handleChange(e) {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  }

  //ham check dinh dang email
  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  function handleFile (e) {
    const fileUpload = e.target.files;
    let reader = new FileReader();
    reader.onload = (e) => {
      setAvatar(e.target.result); 
      setFile(fileUpload[0]);
    };
    reader.readAsDataURL(fileUpload[0]);
  }

  function handleSubmit (e) {
    e.preventDefault();
    let flag = true;
    let errorSubmit = {};

    if (!inputs.name) {
      flag = false;
      errorSubmit.name = "Vui lòng nhập name";
    }
    if (!inputs.email) {
      flag = false;
      errorSubmit.email = "Vui lòng nhập email";
    }else if(!validateEmail(inputs.email)){
      flag = false;
      errorSubmit.email = "Email k đúng định dạng"
    }

    if (!inputs.password) {
      flag = false;
      errorSubmit.password = "Vui lòng nhập password";
    }

    if (!inputs.phone) {
      flag = false;
      errorSubmit.phone = "Vui lòng nhập phone";
    }

    if (!inputs.address) {
      flag = false;
      errorSubmit.address = "Vui lòng nhập address";
    }

    //  avatar
    // FILE
    if(!file){
      errorSubmit.avatar = " vui long chon file avatar"
      flag = false
    }else {
      console.log(file);

      let getSize = file.size;
      if(getSize > 1024*1024){
          errorSubmit.avatar ="Chon file phai <= 1MB"
          flag = false
      }else{
        let fileduoi = file.name.split(".").pop()
        const listImg = ["png", "jpg", "jpeg", "PNG", "JPG", "JPEG"]
        if(!listImg.includes(fileduoi)){
          errorSubmit.avatar = "Chon file phai la hinh anh"
          flag = false
        }
      }
    }

    if (!flag) {
      setErrors(errorSubmit);
    } else {
      const data = {
        name: inputs.name,
        email: inputs.email,
        password: inputs.password,
        phone: inputs.phone,
        address: inputs.address,
        avatar: avatar, 
        level: 0,      
      };

      console.log("Data gửi lên:", data);

      axios.post("http://localhost/laravel8/laravel8/public/api/register", data)
        .then((response) => {
          if (response.data.errors) {
            setErrors(response.data.errors);
          } else {
            console.log("res: ",response);
            alert("Đăng ký thành công!");
          }
        })
        .catch((error) => console.log(error));
    }
  }
  return (
    <div className="col-sm-4">
      <div className="signup-form">
        <h2>New User Signup!</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" onChange={handleChange}/>
          <p>{errors.name}</p>
          <input type="email" name="email" placeholder="Email Address" onChange={handleChange}/>
          <p>{errors.email}</p>
          <input type="password" name="password" placeholder="Password" onChange={handleChange}/>
          <p>{errors.password}</p>
          <input type="text" name="phone" placeholder="Phone" onChange={handleChange}/>
          <p>{errors.phone}</p>
          <input type="text" name="address" placeholder="Address" onChange={handleChange}/>
          <p>{errors.address}</p>
          <input type="file" name="avatar" onChange={handleFile} />
          <p>{errors.avatar}</p>
          
          <button type="submit" className="btn btn-default">
            Signup
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
