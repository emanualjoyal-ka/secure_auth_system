export interface userLoginRequest{
    email:string,
    password:string,
    userAgent:string,
    ip:string;
    reactivate?:boolean
}

export interface userLoginResponse{
    user:{
        name:string;
        email:string;
        role:string;
    }
    accessToken:string;
    refreshToken:string;
}