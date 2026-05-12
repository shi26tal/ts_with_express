"use strict";
//middleware feature - check id path parameter, is it a number? , id not return 400 with message , if number call next()
Object.defineProperty(exports, "__esModule", { value: true });
exports.pleaseAuth = exports.validateNumericId = void 0;
const validateNumericId = (req, res, next) => {
    const { id } = req.params;
    if (!/^\d+$/.test(id)) {
        res.status(400).json({
            message: "Pet ID must be a number"
        });
    }
    else {
        next();
    }
};
exports.validateNumericId = validateNumericId;
const pleaseAuth = (req, res, next) => {
    const { password } = req.query;
    if (password === 'please') {
        next();
    }
    else {
        res.status(404).json({
            message: 'unauthorized error'
        });
    }
};
exports.pleaseAuth = pleaseAuth;
