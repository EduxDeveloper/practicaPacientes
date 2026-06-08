import { Schema, model } from "mongoose";

const pacientesSchema = new Schema({
    name: {type: String},
    lastname: {type: String},
    email: {type: String},
    password: {type: String},
    birthdate: {type: Date},
    phone: {type: String},
    addres: {type: String},
    bloodtype: {type: String},
    phoneEmergencyContacts: [{
        phone: {type: String},
        nameEmergencyContact: {type: String}
    }],
    profilePhoto: {type: String},
    public_id: {type: String},
    isVerified: {type: Boolean},
    timeOut: {type: Number}
})

export default model("Pacientes", pacientesSchema);