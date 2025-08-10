import { Router } from 'express'; 
import { container } from 'tsyringe'; 
import { WasteRequestController } from '../controllers/WasteRequestController'; 
import { requireAuth } from '../middlewares/auth'; 
import { validateBody } from '../middlewares/validate'; 
import { wasteRequestCreateSchema, wasteRequestUpdateSchema } from '../dtos/waste-request.dto'; 

const router = Router(); 
const controller = container.resolve(WasteRequestController); 

router.use(requireAuth); 
router.get('/', controller.list); 
router.get('/:id', controller.getOne); 
router.post('/', validateBody(wasteRequestCreateSchema), controller.create); 
router.put('/:id', validateBody(wasteRequestUpdateSchema), controller.update); 
router.delete('/:id', controller.remove); export default router;