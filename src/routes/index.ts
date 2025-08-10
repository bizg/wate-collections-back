import { Router } from 'express'; 
import authRoutes from './auth.routes'; 
import wasteRoutes from './waste-request.routes'; 

const router = Router(); 

router.use('/auth', authRoutes); 
router.use('/waste-requests', wasteRoutes); 

export default router;