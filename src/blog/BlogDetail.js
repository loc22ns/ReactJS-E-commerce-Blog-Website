import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../layout/Header";
import Menuleft from "../layout/Menuleft";
import BlogComment from "./BlogComment";
import Comment from "./Comment";
import Rate from "./Rate";

const BlogDetail = (props) => {
  let params = useParams();
  const [data, setData] = useState([]);
  const [comment, setComment] = useState([]);
  
  const [idReply, setIdReply] = useState(0);

  useEffect(() => {
    axios
      .get(
        "http://localhost/laravel8/laravel8/public/api/blog/detail/" + params.id
      )
      .then((res) => {
        console.log("Data:", res.data.data); 
        setData([res.data.data]);
        setComment(res.data.data.comment);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  function getCmt(data) {
    console.log("cmt moi:",data);
    // noi hai mang cmt
    const listCmtMoi = comment.concat(data);

    console.log("list cmt moi",listCmtMoi);
    
    setComment(listCmtMoi);
    //submit xong thi reset reply
    setIdReply(0)
  }

  function renderData() {
    if (data.length > 0) {
      return data.map((value, index) => {
        return (
          <>
            <div className="blog-post-area">
              <h2 className="title text-center">Latest From our Blog</h2>
              <div className="single-blog-post">
                <h3>{value.title}</h3>
                <div className="post-meta">
                  <ul>
                    <li>
                      <i className="fa fa-user" /> Mac Doe
                    </li>
                    <li>
                      <i className="fa fa-clock-o" /> {value.created_at}
                    </li>
                    <li>
                      <i className="fa fa-calendar" /> {value.updated_at}
                    </li>
                  </ul>
                </div>
                <a href="#!">
                  <img src={"http://localhost/laravel8/laravel8/public/upload/blog/image/" + value.image} alt="" />
                </a>
                <p>
                  {value.description}
                </p>
                
                
                <div className="pager-area">
                  <ul className="pager pull-right">
                    <li>
                      <a href="#!">Pre</a>
                    </li>
                    <li>
                      <a href="#!">Next</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <Rate blogId={params.id}/>


            <div className="socials-share">
              <a href="#!">
                <img src="images/blog/socials.png" alt="" />
              </a>
            </div>


            
            <BlogComment comment={comment} setIdReply={setIdReply} />
            
            
            <Comment getCmt = {getCmt} idReply={idReply}/>
            
          </>
        );
      });
    }
  }

  return <div className="col-sm-9">{renderData()}</div>;
};

export default BlogDetail;
