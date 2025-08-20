const express = require('express');
const router = express.Router();

const userController = require('../Controllers/userController');

router.post("/api/createUser",userController.createUser);
router.post("/api/loginUser",userController.loginUser);
router.post("/api/logout",userController.logoutUser);


module.exports = router;