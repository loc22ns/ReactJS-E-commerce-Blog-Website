import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MyProduct = () => {
  const [products, setProducts] = useState([]);

  const token = localStorage.getItem("token");

  let config = {
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "multipart/form-data",
      Accept: "application/json",
    },
  };

  useEffect(() => {
    axios
      .get(
        "http://localhost/laravel8/laravel8/public/api/user/my-product",
        config
      )
      .then((res) => {
        console.log(res);
        setProducts(res.data.data);
        console.log("danh sach san pham", res.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  function handleDelete(id){
    axios.get("http://localhost/laravel8/laravel8/public/api/user/product/delete/" + id, config)
    .then((res) =>{
      console.log("data sau khi xoa sp", res);
      setProducts(res.data.data)
      alert("xoa sp thanh cong")
    })
    .catch((err) =>{
      console.log(err);
    })
    
  }

  function fetchData() {
    const dataproducts = Object.values(products);
    if (dataproducts && dataproducts.length > 0) {
      return dataproducts.map((values) => {
        const imgs = JSON.parse(values.image);
        return (
          <tr key={values.id}>
            <td className="cart_product">
              <a href="#">
              <img src={"http://localhost/laravel8/laravel8/public/upload/product/"+ values.id_user + "/" + imgs[0]} alt=""  style={{ width: "150px" }} />
              </a>
            </td>
            <td className="cart_description">
              <h4>
                <a href="#">{values.name}</a>
              </h4>
            </td>
            <td className="cart_price">
              <p>{values.price}</p>
            </td>
            <td className="cart_total">
              <Link to={"/account/member/product_edit/" + values.id}>edit</Link>
              <a>   |   </a>
              <button type="button" onClick={() => handleDelete(values.id)}>Delete</button>
            </td>
          </tr>
        );
      });
    }
  }

  return (
    <div className="col-sm-9">
      <div className="table-responsive cart_info">
        <table className="table table-condensed">
          <thead>
            <tr className="cart_menu">
              <td className="image">image</td>
              <td className="description">name</td>
              <td className="price">price</td>
              <td className="total">action</td>
            </tr>
          </thead>
          {fetchData()}
        </table>
        <div style={{ textAlign: "right" }}>
          <Link to="/account/product/add">
            <button>Add New</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MyProduct;
