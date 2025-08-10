import { Router } from 'express'; 
import { container } from 'tsyringe'; 
import { AuthController } from '../controllers/AuthController'; 
import { validateBody } from '../middlewares/validate'; 
import { registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from '../dtos/auth.dto'; 
import { loginLimiter } from '../middlewares/rate-limit'; 

const router = Router(); 
const controller = container.resolve(AuthController); 

router.post('/register', validateBody(registerSchema), controller.register); 
router.post('/login', loginLimiter, validateBody(loginSchema), controller.login); 
router.post('/forgot-password', validateBody(forgotPasswordSchema), controller.forgotPassword); 
router.post('/reset-password', validateBody(resetPasswordSchema), controller.resetPassword); 

export default router;