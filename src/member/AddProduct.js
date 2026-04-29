import React, { useEffect, useState } from "react";
import axios from "axios";

const AddProduct = () => {
  const [inputs, setInputs] = useState({
    name: "",
    price: "",
    category: "",
    brand: "",
    company: "",
    detail: "",
    status: "1",
    sale: "0",
  });

  const [image, setImage] = useState([]);
  const [errors, setErrors] = useState({});
  const [categoryList, setCategoryList] = useState([]);
  const [brandList, setBrandList] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost/laravel8/laravel8/public/api/category-brand")
      .then((res) => {
        console.log("data cua category-brand", res);
        setCategoryList(res.data.category);
        setBrandList(res.data.brand);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setInputs((state) => ({
      ...state,
      [name]: value,
    }));
  };

  const handleFile = (e) => {
    setImage(e.target.files);
  };

  const validate = () => {
    let errorSubmit = {};
    let isCheck = true;

    if (inputs.name === "") {
      errorSubmit.name = "Vui lòng nhập tên sản phẩm";
      isCheck = false;
    }

    if (inputs.price === "") {
      errorSubmit.price = "Vui lòng nhập giá";
      isCheck = false;
    }

    if (inputs.category === "") {
      errorSubmit.category = "Vui lòng chọn category";
      isCheck = false;
    }

    if (inputs.brand === "") {
      errorSubmit.brand = "Vui lòng chọn brand";
      isCheck = false;
    }

    if (inputs.company === "") {
      errorSubmit.company = "Vui lòng nhập company";
      isCheck = false;
    }

    if (inputs.detail === "") {
      errorSubmit.detail = "Vui lòng nhập detail";
      isCheck = false;
    }

    if (image.length === 0) {
      errorSubmit.image = "Vui lòng chọn hình anhr";
      isCheck = false;
    } else {
      if (image.length > 3) {
        errorSubmit.image = "Chỉ được upload tối đa 3 hình";
        isCheck = false;
      }

      for (let i = 0; i < image.length; i++) {
        if (!image[i].type.includes("image")) {
          errorSubmit.image = "File phải là hình ảnh";
          isCheck = false;
        }

        if (image[i].size > 1024 * 1024) {
          errorSubmit.image = "Mỗi hình phải nhỏ hơn 1MB";
          isCheck = false;
        }
      }
    }

    if (inputs.status === "0" && inputs.sale === "") {
      errorSubmit.sale = "Vui lòng nhập % sale";
      isCheck = false;
    }

    setErrors(errorSubmit);
    return isCheck;

  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const token = localStorage.getItem("token");
    const userData = JSON.parse(localStorage.getItem("auth"));
    const userId = userData.id;

    let config = {
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
      },
    };

    let formData = new FormData();
    formData.append("name", inputs.name);
    formData.append("price", inputs.price);
    formData.append("category", inputs.category);
    formData.append("brand", inputs.brand);
    formData.append("company", inputs.company);
    formData.append("detail", inputs.detail);
    formData.append("status", inputs.status);
    formData.append("sale", inputs.sale);
    formData.append("id_user", userId);

    Object.keys(image).forEach((item) => {
      formData.append("file[]", image[item]); 
    });

    axios
      .post(
        "http://localhost/laravel8/laravel8/public/api/user/product/add",
        formData,
        config
      )
      .then((res) => {
        console.log("dâta sản phẩm mới add",res.data);
        alert("Thêm sản phẩm thành công");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="col-sm-9">
      <div className="blog-post-area">
        <h2 className="title text-center">ADD PRODUCTS</h2>

        <div className="signup-form">
          <h2>Create Product!</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={inputs.name}
              onChange={handleInput}
            />
            <p style={{ color: "red" }}>{errors.name}</p>

            <input
              type="text"
              name="price"
              placeholder="Price"
              value={inputs.price}
              onChange={handleInput}
            />
            <p style={{ color: "red" }}>{errors.price}</p>

            <select name="category" value={inputs.category} onChange={handleInput}>
              <option value="">Please choose category</option>
              {categoryList.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.category}
                </option>
              ))}
            </select>
            <p style={{ color: "red" }}>{errors.category}</p>

            <select name="brand" value={inputs.brand} onChange={handleInput}>
              <option value="">Please choose brand</option>
              {brandList.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.brand}
                </option>
              ))}
            </select>
            <p style={{ color: "red" }}>{errors.brand}</p>

            <select name="status" value={inputs.status} onChange={handleInput}>
              <option value="1">new</option>
              <option value="0">sale</option>
            </select>

            {inputs.status === "0" && (
              <>
                <input
                  type="text"
                  name="sale"
                  placeholder="% sale"
                  value={inputs.sale}
                  onChange={handleInput}
                />
                <p style={{ color: "red" }}>{errors.sale}</p>
              </>
            )}

            <input
              type="text"
              name="company"
              placeholder="Company profile"
              value={inputs.company}
              onChange={handleInput}
            />
            <p style={{ color: "red" }}>{errors.company}</p>

            <input type="file" multiple onChange={handleFile} />
            <p style={{ color: "red" }}>{errors.image}</p>

            <textarea
              name="detail"
              placeholder="Detail"
              value={inputs.detail}
              onChange={handleInput}
            />
            <p style={{ color: "red" }}>{errors.detail}</p>

            <button type="submit" className="btn btn-default">
              Add Product
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;