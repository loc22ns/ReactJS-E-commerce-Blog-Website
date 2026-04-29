import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const BlogComment = ({ comment, setIdReply }) => {
  const params = useParams();

  // useEffect(() => {
  //   axios
  //     .get(
  //       "http://localhost/laravel8/laravel8/public/api/blog/detail/" + params.id
  //     )
  //     .then((res) => {
  //       console.log("Data:", res);
  //       setComment(res.data.data.comment);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, []);

  function renderData() {
    if (comment.length > 0) {
      return comment.map((value, index) => {
        if (value.id_comment === 0) {
          return (
            <React.Fragment key={index}>
              <li className="media">
                <a className="pull-left" href="#">
                  <img
                    className="media-object"
                    src={
                      "http://localhost/laravel8/laravel8/public/upload/user/avatar/" +
                      value.image_user
                    }
                    alt=""
                  />
                </a>

                <div className="media-body">
                  <ul className="sinlge-post-meta">
                    <li>
                      <i className="fa fa-user" />
                      {value.name_user}
                    </li>
                    <li>
                      <i className="fa fa-clock-o" /> {value.created_at}
                    </li>
                    <li>
                      <i className="fa fa-calendar" />
                      {value.updated_at}
                    </li>
                  </ul>
                  <p>{value.comment}</p>

                  <button
                    className="btn btn-primary"
                    type="button"
                    onClick={() => {
                      console.log("ID = ID cha khi click Reply", value.id);
                      setIdReply(value.id);
                    }}
                  >
                    <i className="fa fa-reply" />
                    Reply
                  </button>
                </div>
              </li>

              {comment.map((value2, index2) => {
                if (value.id == value2.id_comment) {
                  return (
                    <li key={index2} index={index2} className="media second-media">
                      <a className="pull-left" href="#">
                        <img
                          className="media-object"
                          src={
                            "http://localhost/laravel8/laravel8/public/upload/user/avatar/" +
                            value2.image_user
                          }
                          alt=""
                        />
                      </a>
                      <div className="media-body">
                        <ul className="sinlge-post-meta">
                          <li>
                            <i className="fa fa-user" />
                            {value2.name_user}
                          </li>
                          <li>
                            <i className="fa fa-clock-o" /> {value2.created_at}
                          </li>
                          <li>
                            <i className="fa fa-calendar" /> {value2.updated_at}
                          </li>
                        </ul>
                        <p>
                          {value2.comment}
                        </p>
                        <a className="btn btn-primary" href>
                          <i className="fa fa-reply" />
                          Replay
                        </a>
                      </div>
                    </li>
                  );
                }
              })}
            </React.Fragment>
          );
        }
      });
    }
  }

  return (
    <div className="response-area">
      <h2>{comment.length} RESPONSES</h2>
      <ul className="media-list">
        {renderData()}
        {/* <li className="media second-media">
              <a className="pull-left" href="#">
                <img className="media-object" src="images/blog/man-three.jpg" alt="" />
              </a>
              <div className="media-body">
                <ul className="sinlge-post-meta">
                  <li><i className="fa fa-user" />Janis Gallagher</li>
                  <li><i className="fa fa-clock-o" /> 1:33 pm</li>
                  <li><i className="fa fa-calendar" /> DEC 5, 2013</li>
                </ul>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <a className="btn btn-primary" href><i className="fa fa-reply" />Replay</a>
              </div>
            </li>
            <li className="media second-media">
              <a className="pull-left" href="#">
                <img className="media-object" src="images/blog/man-three.jpg" alt="" />
              </a>
              <div className="media-body">
                <ul className="sinlge-post-meta">
                  <li><i className="fa fa-user" />Janis Gallagher</li>
                  <li><i className="fa fa-clock-o" /> 1:33 pm</li>
                  <li><i className="fa fa-calendar" /> DEC 5, 2013</li>
                </ul>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <a className="btn btn-primary" href><i className="fa fa-reply" />Replay</a>
              </div>
            </li>
            <li className="media second-media">
              <a className="pull-left" href="#">
                <img className="media-object" src="images/blog/man-three.jpg" alt="" />
              </a>
              <div className="media-body">
                <ul className="sinlge-post-meta">
                  <li><i className="fa fa-user" />Janis Gallagher</li>
                  <li><i className="fa fa-clock-o" /> 1:33 pm</li>
                  <li><i className="fa fa-calendar" /> DEC 5, 2013</li>
                </ul>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <a className="btn btn-primary" href><i className="fa fa-reply" />Replay</a>
              </div>
            </li> */}
      </ul>
    </div>
  );
};

export default BlogComment;
