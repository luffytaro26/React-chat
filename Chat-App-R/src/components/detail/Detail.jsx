import React from 'react'
import './detail.css'

const Detail = () => {
  return (
    <>
      <div className='detail'>
        <div className="user">
          <img src="./avatar.png" alt="" />
          <h2>KG</h2>
          <p>Lorem ipsum dolor sit, amet</p>

        </div>
        <div className="info">
          <div className="option">
            <div className="title">
              <span>Chat Settings</span>
              <img src="./arrowUp.png" alt="" />
            </div>

            <div className="title">
              <span>Privacy</span>
              <img src="./arrowUp.png" alt="" />
            </div>
            <div className="title">
              <span>Shared Photos</span>
              <img src="./arrowDown.png" alt="" />
            </div>
            <div className="photos">
              <div className="photoitem">

                <div className="photodetail">
                  <img src="./Sungjinwoo.jpg" alt="" />
                  <span>Photo_2026_2</span>
                </div>
                <img src="./download.png" alt="" className='icon' />
              </div>
              {/*Dupp*/}
              <div className="photoitem">

                
                <div className="photodetail">
                  <img src="./Sungjinwoo.jpg" alt="" />
                  <span>Photo_2026_2</span>
                </div>
                <img src="./download.png" alt="" className='icon' />
              </div>
              <div className="photoitem">

                <div className="photodetail">
                  <img src="./Sungjinwoo.jpg" alt="" />
                  <span>Photo_2026_2</span>
                </div>
                <img src="./download.png" alt="" className='icon' />
              </div>
              <div className="photoitem">

                <div className="photodetail">
                  <img src="./Sungjinwoo.jpg" alt="" />
                  <span>Photo_2026_2</span>
                </div>
                <img src="./download.png" alt="" className='icon' />
              </div>
              <div className="photoitem">

                <div className="photodetail">
                  <img src="./Sungjinwoo.jpg" alt="" />
                  <span>Photo_2026_2</span>
                </div>
                <img src="./download.png" alt="" className='icon' />
              </div>
              
              
              
              {/*Dupp-ends*/}

            </div>
            <div className="title">
              <span>Shared Files</span>
              <img src="./arrowUp.png" alt="" />
            </div>

          </div>
          <button>Block User</button>
          <button className='logout'>Log-Out</button>
        </div>
      </div>
    </>
  )
}

export default Detail