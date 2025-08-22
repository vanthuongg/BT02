const express = require('express');
const usercontroller = require('../controllers/userController');

const router = express.Router();

const webRoutes = (app) => {
    
    router.get('/', usercontroller.getHomePage);
    router.get('/about', usercontroller.getAboutPage);
    router.get('/crud', usercontroller.getCRUD);
    router.post('/post-crud', usercontroller.postCRUD);
    router.get('/get-crud', usercontroller.getAllCRUD);
    router.get('/edit-crud', usercontroller.getEditCRUD);
    router.post('/put-crud', usercontroller.putCRUD);    
    router.get('/delete-crud', usercontroller.deleteCRUD);    
    
    app.use('/', router);
}

module.exports = webRoutes;
