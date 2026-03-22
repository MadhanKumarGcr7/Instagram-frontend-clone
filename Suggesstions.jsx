import React, { useEffect, useState } from 'react';

function Suggestions() {
  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/profile')
      .then(res => res.json())
      .then(data => setProfile(data))
      .catch(err => console.error(err));

    fetch('http://localhost:5000/suggestion')
      .then(res => res.json())
      .then(data => {
        console.log("Suggestions data:", data); // 👀 check structure
        setSuggestions(data);
      })
      .catch(err => console.error(err));
  }, []); // ✅ prevents infinite loop

  return (
    <div>
      <div className="suggestions m-4">
        {/* Profile section */}
        {profile ? (
          <div className="d-flex">
            <img
              className="dp rounded-circle"
              src={profile.profile_pic}
              alt="profile"
            />
            <h5>{profile.username}</h5>
            <small className="ms-auto text-primary">Switch</small>
          </div>
        ) : (
          <p>Loading profile...</p>
        )}

        {/* Suggestions header */}
        <div className="d-flex mt-3">
          <p>Suggested for you</p>
          <b className="ms-auto">See All</b>
        </div>

        {/* Suggestions list */}
        {suggestions.length > 0 ? (
          suggestions.map((suggestion) => (
            <div className="my-2" key={suggestion.id}>
              <div className="d-flex">
                <img
                  className="dp rounded-circle"
                  src={suggestion.profile_pic}
                  alt="user"
                />
                <h5>{suggestion.username}</h5>
                <p className='text-primary ms-auto'>Follow</p>
              </div>
            </div>
          ))
        ) : (
          <div>Loading</div>
        )}
      </div>
    </div>
  );
}

export default Suggestions;