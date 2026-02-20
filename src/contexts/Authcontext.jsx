import React, { useContext, useState } from "react";
import { createContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import httpStatus from "http-status";

export const AuthContext = createContext({});

const client = axios.create({
  baseURL: "localhost:8080/api/v1/users",
});

export const AuthProvider = ({ children }) => {
  const router = useNavigate(); 
  const authContext = useContext(AuthContext);

  const [userData, setUserData] = useState(authContext);


  const handleRegister = async (name, username, password) => {
    try {
      let request = await client.post("/register", {
        name: name,
        username: username,
        password: password,
      });
      if (request.status === httpStatus.CREATED) {
        return request.data.message;
      }
    } catch (err) {
      console.log(err);
    }
  };
  const handleLogin = async(username,password)=>{
    
    try{
        
        let request = await client.post("/login",{
            username:username,
            password:password,
        });
        if(request.status === httpStatus.OK){
            localStorage.setItem("token", request.data.token);
                router("/");
        }

    }catch(err){
        console.log(err);
    }
  }

  const data = {
    userData,
    setUserData,
    handleRegister,
    handleLogin,
  };

  return <AuthContext.Provider value={data}>{children}</AuthContext.Provider>;
};
