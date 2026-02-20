import React from 'react'
import {Bookmark} from 'lucide-react';

const Card2 = (props) => {
  return (
    <div className='card'>
        <div>
          <div className='top'>
            <img src={props.brandLogo}></img>
            <button>Save <Bookmark/></button>
        </div>
        <div className='center'>
            <h3>{props.companyName} <span>{props.datePosted}</span></h3>
            <h2>{props.post}</h2>
            <div className='tag'>
              <h4>{props.tag1}</h4>
              <h4>{props.tag2}</h4>
            </div>
        </div>
        </div>
        <div className='bottom'>
              <div>
                <h2>{props.pay}</h2>
                <p>{props.location}</p>
              </div>
              <button>Apply now</button>
        </div>
      </div>
  )
}

export default Card2
