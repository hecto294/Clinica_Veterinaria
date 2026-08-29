import { Router } from 'express';
import { SpeciesController } from '../controllers/species.controller.js';

const router = Router();

router.get('/', SpeciesController.getAll);
router.get('/:id', SpeciesController.getById);
router.post('/', SpeciesController.create);
router.put('/:id', SpeciesController.update);
router.delete('/:id', SpeciesController.delete);

export default router;