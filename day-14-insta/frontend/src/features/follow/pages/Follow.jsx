import React, { useEffect, useState } from 'react'
import "./follow.scss"
import { useFollow } from '../hook/useFollow'

const Follow = () => {
  const { followers, following, handleFollowers, handleFollowing } = useFollow()
  const [activeTab, setActiveTab] = useState("followers")

  useEffect(() => {
    handleFollowers()
    handleFollowing()
  }, [])

  const list = activeTab === "followers" ? followers : following

  return (
    <aside className='follow-container'>
      <div className="follow-tabs">
        <button
          className={activeTab === "followers" ? "tab active" : "tab"}
          onClick={() => setActiveTab("followers")}
        >
          <strong>{followers?.length || 0}</strong>
          Followers
        </button>

        <button
          className={activeTab === "following" ? "tab active" : "tab"}
          onClick={() => setActiveTab("following")}
        >
          <strong>{following?.length || 0}</strong>
          Following
        </button>
      </div>

      <div className="follow-list">
        {!list?.length && <p className="empty">Abhi koi nahi hai</p>}

        {list?.map((item) => (
          <div key={item._id} className="user-row">
            <img src={item.profileImage} alt={item.username} />
            <div className="user-info">
              <p className="username">{item.username}</p>
              <p className="bio">{item.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}

export default Follow