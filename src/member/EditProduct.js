import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  console.log("id sanr pham:", id);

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
  const [oldImages, setOldImages] = useState([]);
  const [avatarCheckBox, setAvatarCheckBox] = useState([]);
  const [errors, setErrors] = useState({});
  const [categoryList, setCategoryList] = useState([]);
  const [brandList, setBrandList] = useState([]);

  const auth = JSON.parse(localStorage.getItem("auth"));
  const token = localStorage.getItem("token");
  const userId = auth?.id;

  useEffect(() => {
    let config = {
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/json",
      },
    };

    axios
      .get("http://localhost/laravel8/laravel8/public/api/category-brand")
      .then((res) => {
        setCategoryList(res.data.category);
        setBrandList(res.data.brand);
      })
      .catch((err) => {
        console.log(err);
      });

    axios
      .get(
        "http://localhost/laravel8/laravel8/public/api/user/product/" + id,
        config
      )
      .then((res) => {
        const data = res.data.data;

        setInputs({
          name: data.name,
          price: data.price,
          category: data.id_category,
          brand: data.id_brand ,
          company: data.company_profile ,
          detail: data.detail || "",
          status: String(data.status ?? "1"),
          sale: String(data.sale ?? "0"),
        });

        if (data.image) {
          setOldImages(data.image);

        }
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

  const handleCheckBox = (e) => {
    const value = e.target.value;

    if (e.target.checked) {
      setAvatarCheckBox((oldimg) => [...oldimg, value]);
    } else {
      setAvatarCheckBox((oldimg) => oldimg.filter((item) => item !== value));
    }
  };

  console.log(avatarCheckBox);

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

    if (inputs.status === "0" && inputs.sale === "") {
      errorSubmit.sale = "Vui lòng nhập % sale";
      isCheck = false;
    }

    if (image.length === 0) {
      errorSubmit.image = "Vui lòng chọn hình anhr";
      isCheck = false;
    }

    let remainOldImage = oldImages.length - avatarCheckBox.length;
    let totalImage = remainOldImage + image.length;

    if (totalImage > 3) {
      errorSubmit.image = "Tổng số hình sau khi update không được quá 3";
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

    setErrors(errorSubmit);
    return isCheck;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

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

    avatarCheckBox.forEach((item) => {
      formData.append("avatarCheckBox[]", item);
    });

    axios
      .post(
        "http://localhost/laravel8/laravel8/public/api/user/product/update/" +
          id,
        formData,
        config
      )
      .then((res) => {
        console.log("update thanh cong", res.data);
        alert("Cập nhật sản phẩm thành công");
      })
      .catch((err) => {
        console.log(err);
      });
  };
  

  return (
    <div className="col-sm-9">
      <div className="blog-post-area">
        <h2 className="title text-center">EDIT PRODUCT</h2>

        <div className="signup-form">
          <h2>Update Product</h2>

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

            <select
              name="category"
              value={inputs.category}
              onChange={handleInput}
            >
              <option value="">Chọn category</option>
              {categoryList.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.category}
                </option>
              ))}
            </select>
            <p style={{ color: "red" }}>{errors.category}</p>

            <select name="brand" value={inputs.brand} onChange={handleInput}>
              <option value="">Chọn brand</option>
              {brandList.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.brand}
                </option>
              ))}
            </select>
            <p style={{ color: "red" }}>{errors.brand}</p>

            <select name="status" value={inputs.status} onChange={handleInput}>
              <option value="">Chọn status</option>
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



            <div>
              {oldImages.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "inline-block",
                    marginRight: "10px",
                    textAlign: "center",
                  }}
                >
                    <img
                      src={
                        "http://localhost/laravel8/laravel8/public/upload/product/" +
                        userId +
                        "/" +
                        item
                      }
                      alt=""
                      width="50"
                      height="50"
                    />
                    <br />
                    <input
                      type="checkbox"
                      value={item}
                      onChange={handleCheckBox}
                    />
                </div>
              ))}
            </div>

            <textarea
              name="detail"
              placeholder="Detail"
              value={inputs.detail}
              onChange={handleInput}
            />
            <p style={{ color: "red" }}>{errors.detail}</p>

            <button type="submit" className="btn btn-default">
              Update Product
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProduct;
