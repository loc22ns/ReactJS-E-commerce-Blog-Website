import React, { useState, useEffect } from "react";
import axios from "axios";

const Update = () => {
  const [inputs, setInputs] = useState({});
  const [errors, setErrors] = useState({});
  const [avatar, setAvatar] = useState("");
  const [file, setFile] = useState(null);
  
  useEffect(() => {
    const member = JSON.parse(localStorage.getItem("member"));
    if (member) {
      setInputs({
        name: member.name || "",
        email: member.email || "",
        password: member.password || "",
        phone: member.phone || "",
        address: member.address || "",
      });
      setAvatar(member.avatar || "");
    }
  }, []);

  function handleChange(e) {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  }

  function handleFile(e) {
    const fileUpload = e.target.files;
    if (!fileUpload || fileUpload.length === 0) return;
    let reader = new FileReader();
    reader.onload = (e) => {
      setAvatar(e.target.result);
      setFile(fileUpload[0]);
    };
    reader.readAsDataURL(fileUpload[0]);
  }

  function handleSubmit(e) {
    e.preventDefault();
    let flag = true;
    let errorSubmit = {};

    if (!inputs.name) {
      flag = false;
      errorSubmit.name = "Vui lòng nhập name";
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

    // Validate file nếu có chọn file mới
    if (file) {
      let getSize = file.size;
      if (getSize > 1024 * 1024) {
        errorSubmit.avatar = "Chọn file phải <= 1MB";
        flag = false;
      } else {
        let fileduoi = file.name.split(".").pop();
        const listImg = ["png", "jpg", "jpeg", "PNG", "JPG", "JPEG"];
        if (!listImg.includes(fileduoi)) {
          errorSubmit.avatar = "Chọn file phải là hình ảnh";
          flag = false;
        }
      }
    }

    if (!flag) {
      setErrors(errorSubmit);
    } else {
      const member = JSON.parse(localStorage.getItem("member"));

      const data = {
        name: inputs.name,
        email: inputs.email,       // email vẫn gửi lên nhưng readonly
        password: inputs.password, // password vẫn truyền qua API
        phone: inputs.phone,
        address: inputs.address,
        avatar: avatar,            // dùng avatar mới nếu đổi, hoặc avatar cũ
        level: member?.level ?? 0,
      };

      console.log("Data gửi lên:", data);

      // Thay đổi API endpoint update phù hợp với backend 
      axios
        .put(
          `http://localhost/laravel8/laravel8/public/api/update/${member.id}`,
          data
        )
        .then((response) => {
          if (response.data.errors) {
            setErrors(response.data.errors);
          } else {
            // Cập nhật lại localStorage với data mới
            localStorage.setItem(
              "member",
              JSON.stringify({ ...member, ...data })
            );
            alert("Cập nhật thành công!");
          }
        })
        .catch((error) => console.log(error));
    }
  }

  return (
    <div className="col-sm-4">
      <div className="signup-form">
        <h2>User Update!</h2>
        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={inputs.name || ""}
            onChange={handleChange}
          />
          <p>{errors.name}</p>

          {/* Email readonly - không cho chỉnh sửa */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={inputs.email || ""}
            readOnly
            style={{ backgroundColor: "#e9ecef", cursor: "not-allowed" }}
          />
          <p>{errors.email}</p>

          {/* Password hiển thị, vẫn truyền qua API */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={inputs.password || ""}
            onChange={handleChange}
          />
          <p>{errors.password}</p>

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={inputs.address || ""}
            onChange={handleChange}
          />
          <p>{errors.address}</p>

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={inputs.phone || ""}
            onChange={handleChange}
          />
          <p>{errors.phone}</p>

          {/* File avatar - không bắt buộc chọn lại khi update */}
          <input type="file" name="avatar" onChange={handleFile} />
          <p>{errors.avatar}</p>

          {/* Preview avatar hiện tại hoặc mới chọn */}
          {avatar && (
            <img
              src={avatar}
              alt="Avatar preview"
              style={{ width: 80, height: 80, objectFit: "cover", marginBottom: 10 }}
            />
          )}

          <button type="submit" className="btn btn-default">
            Signup
          </button>
        </form>
      </div>
    </div>
  );
};

export default Update;