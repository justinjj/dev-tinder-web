import React from 'react'

export const User = ({user}) => {

  const { firstName, lastName, about, photoUrl } = user;

  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img
          src={photoUrl}
          alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{`${firstName} ${lastName}`}</h2>
        {about && <p>{about}</p>}
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Ignored</button>
          <button className="btn btn-secondary">Intrested</button>
        </div>
      </div>
    </div>
  )
}
