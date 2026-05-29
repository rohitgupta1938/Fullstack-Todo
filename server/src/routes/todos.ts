import { Router, type Router as ExpressRouter } from 'express';
import { getTodos, createTodo, updateTodo, deleteTodo, toggleTodo } from '../controllers/todoController.js';
import { authMiddleware } from '../middleware/auth.js';

const router: ExpressRouter = Router();

router.use(authMiddleware);

router.get('/', getTodos);
router.post('/', createTodo);
router.put('/:id', updateTodo);
router.delete('/:id', deleteTodo);
router.patch('/:id/toggle', toggleTodo);

export default router;
