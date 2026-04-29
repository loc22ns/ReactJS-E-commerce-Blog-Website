import axios from "axios";
import React, { useEffect, useState } from "react";
import { Rating } from "react-simple-star-rating";

const Rate = ({ blogId }) => {
  const [rating, setRating] = useState(0);
  const [rateTrungBinh, setRateTrungBinh] = useState(0);
  const [soRate, setSoRate] = useState(0);

  console.log("Rate.js, blogId =", blogId);

  useEffect(() => {
    axios
      .get("http://localhost/laravel8/laravel8/public/api/blog/rate/" + blogId)
      .then((res) => {
        const dataRate = res.data.data;
        console.log("data cuar đánh giá", dataRate);

        if (dataRate) {
          let sum = 0;
          const objs = Object.values(dataRate); 
          console.log("objs", objs);
          objs.map((value) => { 
            sum = sum + value.rate; 
          });
            let rateTrungbinh =Math.round(sum / Object.keys(dataRate).length); 
            console.log("trung binh rate: ", rateTrungbinh);

            setRateTrungBinh(rateTrungbinh);
            setSoRate(Object.keys(dataRate).length)

          // Object.keys(dataRate).map((key) => {
          //   sum = sum + dataRate[key].rate;
          // });
          // let rateTrungbinh = sum / Object.keys(dataRate).length;
          // console.log("trung binh rate: ", rateTrungbinh);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // hàm xử lý khi click sao
  function handleRating(rate) {
    setRating(rate);

    const auth = JSON.parse(localStorage.getItem("auth"));
    const token = localStorage.getItem("token");

    // CHECK LOGIN
    if (!auth || !token) {
      alert("Vui lòng login để đánh giá");
      return;
    }

    const config = {
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
    };

    // console.log("data rate gửi api:", data);

    const formDataRate = new FormData();
    formDataRate.append("blog_id", blogId);
    formDataRate.append("user_id", auth.id);
    formDataRate.append("rate", rate);

    // CALL API
    axios
      .post(
        "http://localhost/laravel8/laravel8/public/api/blog/rate/" + blogId,
        formDataRate,
        config
      )
      .then((res) => {
        alert("Rate thanh cong");
        console.log("Rate thanh cong:", res);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <div className="rating-area">
      <ul className="ratings">
        <li className="rate-this">Rate this item:</li>
        <li className="fa fa-star color">
          <Rating
            onClick={handleRating}
            initialValue={rating}
            size={35}
            transition
            fillColor="gold"
            emptyColor="gray"
          />
        </li>
        <li className="rate">{rateTrungBinh}Star</li>
        <li className="color">({soRate}votes)</li>
        <ul className="tag">
          <li>TAG:</li>
          <li>
            <a className="color" href="">
              Pink <span>/</span>
            </a>
          </li>
          <li>
            <a className="color" href="">
              T-Shirt <span>/</span>
            </a>
          </li>
          <li>
            <a className="color" href="">
              Girls
            </a>
          </li>
        </ul>
      </ul>
    </div>
  );
};

export default Rate;
