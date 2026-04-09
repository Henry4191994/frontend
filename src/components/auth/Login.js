import React from 'react';
import { Header } from '../Header'
import loopImg from '../../images/loop2earn.png';
import lockIcon from '../../images/lock-01.png'
import userIcon from '../../images/user-02.png'
import frame1Icon from '../../images/googleIcon.png'
import frame2Icon from '../../images/firefoxIcon.svg'
import frame3Icon from '../../images/twitterIcon.png'
import divider from '../../images/Divider.png'
import { Link } from 'react-router-dom';

export const Login = () => {
  return (
    <div className="container">
      <Header />
      <div className='left-panel'>
        <div className="loop2earn">
          <img src={loopImg} alt="Loop image " />
        </div>
      </div>
      <div className="right-panel">
        <div>
          <h1 className='title'>Welcome Back</h1>
          <div className="content">
            Go ahead and log in. Get acces to your <br />incredible account!
          </div>
        </div>
        <form id="loginForm">
          <div>
            <div className="form-group">
              <div className="form-control">
                <div className='icon-container'>
                  <span><img src={userIcon} alt="user-icon" />&nbsp; </span><img src={divider} alt="" />
                </div>
                <input type="text" name="usernme" id="usernme" className='form-control-input' placeholder='Username' />
              </div>
              <div className="form-control">
                <div className='icon-container'>
                  <span><img src={lockIcon} alt="lock-icon" />&nbsp;</span> <img src={divider} alt="" />
                </div>
                <input type="password" name="password" id="password" className='form-control-input' placeholder='Password' />
              </div>
              <button className="form-control btn submit" type='submit'>Log In</button>
              <button className="form-control btn reset" type='submit'>I forget my password</button>
            </div>
          </div>
        </form>
        <div className='footer'>
          <Link className='link-item' to="https://www.google.com.hk/"><img src={frame1Icon} alt="" /></Link>
          <Link className='link-item' to="http://firefox.com/"><img src={frame2Icon} alt="" /></Link>
          <Link className='link-item' to="#"><img src={frame3Icon} alt="" /></Link>
        </div>
      </div>
    </div>
  )
}
