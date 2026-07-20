//Write the code here 
import {Redirect} from "react-router-dom"
import {Component} from "react" 
import Cookies from "js-cookie"


import "./index.css"

class LoginForm extends Component {

    state = {username : "" , password  : "",showSubmitError: false,
    errorMsg: '',}


    onChangeUsername = (event) => {
        this.setState({username : event.target.value})
    } 

    onChangePassword = (event) => {
        this.setState({password : event.target.value})
    }   

    

    onSubmitSuccess = (jwtToken) => {
        Cookies.set("jwt_token",jwtToken,{expires :30}) 
        const {history} = this.props 
        history.replace("/")
    
    }

    onSubmitFailure = error_msg =>{
        this.setState({showSubmitError : true,errorMsg:error_msg})
    }

    submitForm = async (event) => {
        event.preventDefault()
        const {username , password} = this.state
        const userDetails = {username,password}
        const url = "https://apis.ccbp.in/login"
        const options = { method :"POST" , body : JSON.stringify(userDetails)}
        const response = await fetch(url,options)
        const data = await response.json()
        if (response.ok === true){
            
            this.onSubmitSuccess(data.jwt_token)
        }else{
            this.onSubmitFailure(data.error_msg)
        }

    }


    renderUsernameField = () =>{

        return (
                <div>
                    <label htmlFor="username" className="input-label">USERNAME</label>
                    <div>
                    <input type="text" id="username" className="input-field" value={this.state.username}
  onChange={this.onChangeUsername} placeholder="Enter Username" />
                    </div>
                </div>
        )
    }

    renderPasswordField = () =>{
        
        return (
            <div>
                <label htmlFor="password" className="input-label">PASSWORD</label>
                <div>
                    <input type="password" id="password" className="input-field" placeholder="Enter Password" value={this.state.password}
  onChange={this.onChangePassword} />
                </div>
            </div>
        )
    }

    render() {
        const {errorMsg,showSubmitError} = this.state
        const token = Cookies.get("jwt_token") 
        if (token !== undefined){
            return <Redirect to="/" />
        }


        return(
            <div className="login-form-container">
                <div className='login-container'>
                <div className="login-form-header">
                    <img src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png" className="logo" alt="website logo" />
                </div>
                <form className="form-container" onSubmit={this.submitForm}>
                    
                    <div>{this.renderUsernameField()}</div>
                    
                    <div>{this.renderPasswordField()}</div>
                    <p className="userpassword">UserName : rahul Password : rahul@2021</p>

                        <button type="submit" className="login-button">Login</button>  
                        {showSubmitError && <p className="red"> * {errorMsg}</p>} 
                </form>
                </div>
                </div>
            
        )
    }
}

export default LoginForm 