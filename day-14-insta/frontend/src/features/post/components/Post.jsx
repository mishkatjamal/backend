import React from 'react'
import "../post.scss"
import "remixicon/fonts/remixicon.css";


const Post = ({user,post,loading,handleLike,handleUnLike}) => {
   
  return (
      <div className="post-card">

      {/* Post Header */}
      <div className="post-header">
        <div className="user-info">
          <img
            src={user.profileImage}
            alt="User Profile"
            className="profile-img"
          />

          <div className="user-details">
            <h4>{user.username}</h4>
          </div>
        </div>

        <button className="more-btn">•••</button>
      </div>

      {/* Post Image */}
      <div className="post-image">
        <img
          src={post.imgUrl
}
          alt="Post"
        />
      </div>

      {/* Post Actions */}
      <div className="post-actions">

        <div className="left-actions">
          <button  onClick={()=>{post.isLiked?handleUnLike(post._id):handleLike(post._id)}}
          aria-label="Like">
          
            {post.isLiked?<i className="ri-heart-fill" id='liked'></i>: <i className="ri-heart-line"></i>}
            
          </button>

          <button aria-label="Comment">
            <i className="ri-chat-3-line"></i>
          </button>

          <button aria-label="Share">
            <i className="ri-send-plane-line"></i>
          </button>
        </div>

        <button className="save-btn" aria-label="Save">
          <i className="ri-bookmark-line"></i>
        </button>

      </div>

      {/* Likes */}
      <div className="likes">
        1,245 likes
      </div>

      {/* Caption */}
      <div className="post-caption">
        <strong>{user.username}</strong>
       {post.caption}

        <span className="hashtags">
          #travel #nature #photography #explore
        </span>
      </div>

      {/* Comments */}
      <div className="view-comments">
        View all 32 comments
      </div>

      {/* Post Time */}
      <div className="post-time">
        2 HOURS AGO
      </div>

    </div>
  )
}

export default Post