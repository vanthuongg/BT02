const CRUDService = require('../services/CRUDService');
const db = require('../models/users');

// get Home
const getHomePage = async (req, res) => {
    try {
        const data = await CRUDService.getAllUsers();
        console.log("....................................")
        console.log(data);
        console.log("....................................")
        return res.render('homepage.ejs', { data: JSON.stringify(data) });
    } catch (error) {
        console.error(error);
        return res.status(500).send('Internal Server Error');
    }
}

//get About
const getAboutPage = (req, res) => {
    return res.render('test/about.ejs');
}

// findAll
const getAllUser = async (req, res) => {
    try {
        const data = await CRUDService.getAllUsers();
        return res.render('users/findAllUser.ejs', { datalist: data });
    } catch (error) {
        return res.status(500).json({
            message: 'Internal Server Error',
            error: error.message
        });
    }
}

//get CRUD
const getCRUDPage = (req, res) => {
    return res.render('crud.ejs');
}

// post CRUD
const postCRUD = async (req, res) => {
    try {
        await CRUDService.createUser(req.body);
        res.redirect('/get-crud');
    } catch (error) {
        console.error(error);
        return res.status(500).send('Internal Server Error');
    }
}

//edit 
const getEditCRUD = async (req, res) => {
    const userId = req.query.id;
    if(userId){
        const userData = await CRUDService.getUserById(userId);
        return res.render('users/updateUser.ejs', {
            data: userData
        })
    }
    else{
        return res.send('Không lấy được id')
    }
}

// put edit
const putCRUD = async (req, res) => {
    const data = req.body;
    await CRUDService.updateUser(data);
    res.redirect('/get-crud');
}

// delete
const deleteCRUD = async (req, res) => {
    const userId = req.query.id;
    if(userId){
        await CRUDService.deleteUserById(userId);
        return res.redirect('/get-crud')
      
    }
    else{
        return res.send("Không tìm thấy user")
    }
}

module.exports = {
    getHomePage: getHomePage,
    getAboutPage: getAboutPage,
    getCRUD: getCRUDPage,
    postCRUD: postCRUD,
    getAllCRUD: getAllUser,
    getEditCRUD: getEditCRUD,
    putCRUD: putCRUD,
    deleteCRUD: deleteCRUD
}
