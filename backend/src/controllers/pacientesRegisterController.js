import nodemailer from "nodemailer";
import crypto from "crypto";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken"
import pacientesModel from "../models/pacientesModel.js";
import {config} from "../../config.js"
import { register } from "module";

const registerController = {};

registerController.registerPaciente = async (req, res) => {
    try {

        const {name, lastname, email, password, birthdate, phone, addres, bloodtype, phoneEmergencyContacts, isVerified,} = req.body;

        const passwordHash = await bcrypt.hash(password, 10);
        const randomCode = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign({randomCode, name, lastname, email, password: passwordHash, birthdate, phone, addres, bloodtype, phoneEmergencyContacts, profilePhoto: req.file.path, public_id: req.file.filename, isVerified,},

            config.JWT.secret,{expiresIn: "15m"}
        );

        res.cookie("registrationCookie", token, {maxAge: 15 * 60 * 1000});

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth:{
                user: config.email.user_email,
                pass: config.email.user_password
            }
        });

        const mailOptions = { 
            from: config.email.user_email,
            to: email,
            subject: "verificacion de cuenta tu codigo: " + randomCode
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if(error){
                console.log("error: " + error)
                return res.status(500).json({message: "internal server error"})
            }
        })

        return res.status(200).json({message: "Codigo de validacion de correo enviado"})
    } catch (error) {
        console.log("Error: " + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

registerController.verifyCode = async (req, res) => {
    try {
        const {verificationCodeRequest} = req.body;

        const token = req.cookies.registrationCookie;

        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        const {randomCode: storedCode, randomCode, name, lastname, email, password, birthdate, phone, addres, bloodtype, phoneEmergencyContacts, profilePhoto, public_id, isVerified,} = decoded;

        if(verificationCodeRequest !== storedCode){
            return res.status(400).json({message: "codigo incorrecto"})
        }

        const newPaciente = pacientesModel({
            name, lastname, email, password, birthdate, phone, addres, bloodtype, phoneEmergencyContacts, profilePhoto, public_id, isVerified: true,
        })

        await newPaciente.save();

        res.clearCookie("registrationCookie");

        return res.status(200).json({message: "Cuenta creada exitosamente"})
    } catch (error) {
                console.log("Error: " + error)
        return res.status(500).json({message: "Internal Server Error"})
    }

}

export default registerController;