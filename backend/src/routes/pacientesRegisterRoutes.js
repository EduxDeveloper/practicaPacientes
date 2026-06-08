import express from "express";
import controllerPacientes from "../controllers/pacientesRegisterController.js"
import upload from "../utils/cloudinaryConfig.js"

const router = express.Router();

router.route("/").post(upload.single("profilePhoto"), controllerPacientes.registerPaciente),
router.route("/verify").post(controllerPacientes.verifyCode);


export default router;