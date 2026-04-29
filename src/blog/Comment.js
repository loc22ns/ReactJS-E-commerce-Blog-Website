import axios from "axios";
import React, { useState } from "react";
import { useParams } from "react-router-dom";

const Comment = (props) => {
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  let params = useParams();

  const auth = JSON.parse(localStorage.getItem("auth"));

  const token = localStorage.getItem('token');

  function handleChange(e) {
    setComment(e.target.value);
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    

    if (!auth || !token) {
      setError("vui long login");
      return;
    }

    if (!comment) {
      setError('vui long nhap comment')
      return;
    }

    //  Tạo formData theo yêu cầu backend
    const formData = new FormData();
    formData.append("id_blog", params.id);
    formData.append("id_user", auth.id);
    formData.append("name_user", auth.name);

    formData.append("id_comment", props.idReply? props.idReply : 0);

    formData.append("comment", comment);
    formData.append("image_user", auth.avatar);

    //  Config gửi token
    let config = { 
      headers: { 
      'Authorization': 'Bearer '+ token,
      'Content-Type': 'application/x-www-form-urlencoded',
      'Accept': 'application/json'
      } 

  
  };


      axios
        .post(
          "http://localhost/laravel8/laravel8/public/api/blog/comment/" + params.id, formData, config
        )
        .then((res) => {
          console.log("CMT thanh cong:", res); 
          setComment('');
          setError('');    

          // GIỮ: trả comment mới về BlogDetail
        props.getCmt(res.data.data);

        })
        .catch((error) => {
          console.log(error);
          setError('gui comment that bai')
        });
  }

  return (
    <div className="replay-box">
      <div className="row">
        <div className="col-sm-12">
          <h2>{props.idReply ? "Reply Comment" : "Leave a replay"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="text-area">
              <div className="blank-arrow">
                <label>{auth? auth.name : "Your Name"}</label>
              </div>
              <span>*</span>
              <textarea
                name="message"
                rows={11}
                value={comment}
                onChange={handleChange}
              />
              <p>{error}</p>

              <button className="btn btn-primary" type="submit">post comment</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Comment;
