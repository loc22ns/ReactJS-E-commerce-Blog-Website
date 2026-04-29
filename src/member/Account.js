import axios from "axios";
import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Account = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
    address: "",
    phone: "",
  });
  const [file, setFile] = useState(null);
  const [avatar, setAvatar] = useState("");

  useEffect(() => {
    const auth = localStorage.getItem("auth");
    const token = localStorage.getItem("token");

    if (!auth || !token) {
      navigate("/member/login-register");
      return;
    }

    const userData = JSON.parse(auth);

    setInputs({
      name: userData.name,
      email: userData.email,
      password: "",
      address: userData.address,
      phone: userData.phone,
    });
    //hien thi avatar cu neu co
    if (userData.avatar) {
      setAvatar(
        "http://localhost/laravel8/laravel8/public/upload/user/avatar/" +
          userData.avatar
      );
    }
  }, [navigate]);

  function handleChange(e) {
    setInputs({ ...inputs, [e.target.name]: e.target.value });

    setErrors({ ...errors, [e.target.name]: "" });
  }

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  function handleFile(e) {
    const fileUpload = e.target.files[0];

    if (!fileUpload) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setAvatar(event.target.result);
      setFile(fileUpload);
    };
    reader.readAsDataURL(fileUpload);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const auth = JSON.parse(localStorage.getItem("auth"));
    const token = localStorage.getItem("token");

    if (!auth || !token) {
      navigate("/member/login-register");
      return;
    }

    let flag = true;
    let errorSubmit = {};

    if (!inputs.name) {
      flag = false;
      errorSubmit.name = "Vui lòng nhập name";
    }

    if (!inputs.email) {
      flag = false;
      errorSubmit.email = "Vui lòng nhập email";
    } else if (!validateEmail(inputs.email)) {
      flag = false;
      errorSubmit.email = "Email không đúng định dạng";
    }

    if (!inputs.phone) {
      flag = false;
      errorSubmit.phone = "Vui lòng nhập phone";
    }

    if (!inputs.address) {
      flag = false;
      errorSubmit.address = "Vui lòng nhập address";
    }

    if (file) {
      const getSize = file.size;

      if (getSize > 1024 * 1024) {
        errorSubmit.avatar = "Chọn file phải <= 1MB";
        flag = false;
      } else {
        const fileDuoi = file.name.split(".").pop().toLowerCase();
        const listImg = ["png", "jpg", "jpeg", "PNG", "JPG", "JPEG"];
        if (!listImg.includes(fileDuoi)) {
          errorSubmit.avatar = "Chọn file phải là hình ảnh";
          flag = false;
        }
      }
    }

    if (!flag) {
      setErrors(errorSubmit);
      return;
    }

    const data = {
      id: auth.id,
      name: inputs.name,
      email: inputs.email,
      phone: inputs.phone,
      password: inputs.pass? inputs.password : "",
      address: inputs.address,
      avatar: file ? avatar : auth.avatar,
      level: auth.level || 0,
    };

    // chỉ gửi pass khi người dùng có nhập
    // if (inputs.password) {
    //   data.password = inputs.password;
    // }

    // const formData = new FormData();
    // formData.append("id", auth.id);
    // formData.append("name", inputs.name);
    // formData.append("email", inputs.email);
    // formData.append("phone", inputs.phone);
    // formData.append("address", inputs.address);
    // formData.append("level", auth.level || 0);

    // if (inputs.pass) {
    //   formData.append("password", inputs.pass);
    // }

    // if (file) {
    //   formData.append("avatar", file);
    // } else {
    //   formData.append("avatar", auth.avatar);
    // }

    const config = {
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/json",
      },
    };

    console.log("Data update gửi lên:", data);

    // gui API
    axios
      .post(
        "http://localhost/laravel8/laravel8/public/api/user/update/" + auth.id,
        data,
        config
      )
      .then((response) => {
        console.log("Update success:", response.data);

        if (response.data.errors) {
          setErrors(response.data.errors);
          return;
        }

        // cập nhật lại localStorage auth
        const newAuth = {
          ...auth,
          name: inputs.name,
          email: inputs.email,
          phone: inputs.phone,
          address: inputs.address,
          avatar: file ? data.avatar : auth.avatar,
        };

        localStorage.setItem("auth", JSON.stringify(newAuth));

        alert("Cập nhật tài khoản thành công");
      })
      .catch((error) => {
        console.log(error);
      });
  }
  return (
    <section>
      <div className="container">
        <div className="row">
          

          <div className="col-sm-9">
            <div className="blog-post-area">
              <h2 className="title text-center">Update user</h2>
              <div className="signup-form">
                {/*sign up form*/}
                <h2>Update Account</h2>
                <form onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={inputs.name}
                    onChange={handleChange}
                  />
                  <p>{errors.name}</p>

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={inputs.email}
                    readOnly
                    onChange={handleChange}
                  />
                  <p>{errors.email}</p>

                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={inputs.password}
                    onChange={handleChange}
                  />
                  <p>{errors.password}</p>

                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={inputs.phone}
                    onChange={handleChange}
                  />
                  <p>{errors.phone}</p>

                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={inputs.address}
                    onChange={handleChange}
                  />
                  <p>{errors.address}</p>

                  <input type="file" name="avatar" onChange={handleFile} />
                  <p>{errors.avatar}</p>

                  <button type="submit" className="btn btn-default">
                    Update
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Account;
