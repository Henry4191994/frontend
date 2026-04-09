import React from 'react';
import { Header } from '../Header'
import loopImg from '../../images/loop2earn.png';
import mailIcon from '../../images/mail.png'
import phoneIcon from '../../images/phone.png'
import userIcon from '../../images/user-02.png'
import frame1Icon from '../../images/googleIcon.png'
import frame2Icon from '../../images/firefoxIcon.svg'
import frame3Icon from '../../images/twitterIcon.png'
import divider from '../../images/Divider.png'
import { Link } from 'react-router-dom';
import './Signup.css';

export const Signup = () => {
  return (
    <div className="signup-container">
      <Header />
      <div className='signup-left-panel'>
        <div className="loop2earn">
          <img src={loopImg} alt="Loop image " />
        </div>
      </div>
      <div className="signup-right-panel">
        <div>
          <h1 className='title'>Create Account</h1>
          <p className="content">
            Provide necessary information to proceed <br />with registration or sign up with social media 
          </p>
        </div>
        <form id="signupForm">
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
                  <span><img src={mailIcon} alt="lock-icon" />&nbsp;</span> <img src={divider} alt="" />
                </div>
                <input type="email" name="email" id="email" className='form-control-input' placeholder='Email' />
              </div>
              <div className="form-control">
                <div className='icon-container'>
                  <span><img src={phoneIcon} alt="lock-icon" />&nbsp;</span> <img src={divider} alt="" />
                </div>
                <input type="text" name="telephone" id="telephone" className='form-control-input' placeholder='Phone number (Original)' />
              </div>
              <button className="form-control btn submit" type='submit'>Proceed</button>
              <button className="form-control btn reset" type='submit'>I already have an account</button>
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
