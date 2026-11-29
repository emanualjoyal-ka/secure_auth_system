import { Router } from "express";
import { activateAccount, deactivateAccount, deleteAccount, forgotPasswordController, resendVerificationController, resetPasswordController, updateEmail, updateprofile, verifyEmailController } from "../controllers/account.controller.js";
import validate from "../middleware/validate.middleware.js";
import { forgotPasswordValidation, resendVerificationTokenValidation, resetPasswordValidation } from "../validations/accountValidation.js";
import { deleteUserAccountLimiter, forgotPasswordLimiter, resendVerificationLimiter, resetPasswordLimiter, updateEmailLimiter, verifyEmailLimiter } from "../config/rateLimiters.js";
import { emailValidation, updateProfileValidation } from "../validations/profileUpdationValidation.js";
import { authenticate } from "../middleware/auth.middleware.js";


const router = Router();

router.post("/verify-email",verifyEmailLimiter,verifyEmailController);
router.post("/resend-verification",resendVerificationLimiter,validate(resendVerificationTokenValidation),resendVerificationController);
router.post("/forgot-password",forgotPasswordLimiter,validate(forgotPasswordValidation),forgotPasswordController);
router.post("/reset-password",resetPasswordLimiter,validate(resetPasswordValidation),resetPasswordController);
router.patch("/update-profile",authenticate,validate(updateProfileValidation),updateprofile)
router.post("/change-email",updateEmailLimiter,authenticate,validate(emailValidation),updateEmail);
router.delete("/delete-user",deleteUserAccountLimiter,authenticate,deleteAccount)
router.patch("/deactivate",authenticate,deactivateAccount);
router.patch("/activate",authenticate,activateAccount);

export default router;
