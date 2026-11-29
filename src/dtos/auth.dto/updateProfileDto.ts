export interface updateProfileRequest{
    name:string;
}

export interface changeEmailResponse{
    message:string;
    verificationToken?:string
}