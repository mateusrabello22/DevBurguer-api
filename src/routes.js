
import { Router } from 'express';
import multer from 'multer';
import CategoryController from './app/controllers/CategoryController.js';
import OrderController from './app/controllers/OrderController.js';
import ProductsController from './app/controllers/ProductsController.js';
import SessionController from './app/controllers/SessionController.js';
import CreatePaymentintentController from './app/controllers/Stripe/CreatePaymentintentController.js'
import UserController from './app/controllers/UserController.js';
import adminMiddleWar from './app/middleWares/admin.js';
import authMiddleWar from './app/middleWares/auth.js';
import multerConfig from './config/multer.cjs';


const routes = new Router();

const upload = multer(multerConfig)

routes.post( '/users', UserController.store);
routes.post('/sessions', SessionController.store);

routes.use(authMiddleWar);

routes.post('/products', adminMiddleWar, upload.single('file'), ProductsController.store);
routes.put('/products/:id', adminMiddleWar, upload.single('file'), ProductsController.update);
routes.get('/products', ProductsController.index);

routes.post('/categories', adminMiddleWar, upload.single('file'), CategoryController.store);
routes.put('/categories/:id', adminMiddleWar, upload.single('file'), CategoryController.update);
routes.get('/categories', CategoryController.index);

routes.post('/orders', OrderController.store);
routes.get('/orders', OrderController.index);
routes.put('/orders/:id', adminMiddleWar, OrderController.update);

routes.post ('/create-payment-intent', CreatePaymentintentController.store);

export default routes;