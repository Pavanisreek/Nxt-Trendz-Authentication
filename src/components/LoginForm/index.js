// Write your JS code here
import {Component} from 'react'

import './index.css'

class LoginForm extends Component {
  state = {username: '', password: '', isSubmit: false, errMsg: ''}

  submitSuccess = () => {
    const {history} = this.props
    history.replace('/')
  }

  submitFail = errMsg => {
    this.setState({isSubmit: true, errMsg})
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state

    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.submitSuccess()
    } else {
      this.submitFail(data.error_msg)
    }
  }

  onChangeUserValue = event => {
    this.setState({username: event.target.value})
  }

  onChangePasswordValue = event => {
    this.setState({password: event.target.value})
  }

  renderUser = () => {
    const {username} = this.state

    return (
      <div>
        <label className="label" htmlFor="user">
          USERNAME
        </label>
        <input
          id="user"
          value={username}
          onChange={this.onChangeUserValue}
          type="text"
          placeholder="Username"
          className="input"
        />
      </div>
    )
  }

  renderPassword = () => {
    const {password} = this.state

    return (
      <div>
        <label className="label" htmlFor="user1">
          PASSWORD
        </label>
        <input
          id="user1"
          value={password}
          onChange={this.onChangePasswordValue}
          type="password"
          placeholder="Password"
          className="password"
        />
      </div>
    )
  }

  render() {
    const {isSubmit, errMsg} = this.state
    return (
      <div className="con3">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
          className="login-website-logo-mobile-img"
          alt="website logo"
        />
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png"
          className="login-img"
          alt="website login"
        />
        <form onSubmit={this.onSubmitForm} className="form">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
            className="login-website-logo-desktop-img"
            alt="website logo"
          />
          <div className="con33">{this.renderUser()}</div>
          <div className="con33">{this.renderPassword()}</div>
          <button type="submit" className="butt">
            Login
          </button>
          {isSubmit && <p className="pp">*{errMsg}</p>}
        </form>
      </div>
    )
  }
}

export default LoginForm
