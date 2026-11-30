// Mongoose = bibliothèque pour créer les chemins
// qui met à disposition des méthodes pour traiter les datas
import mongoose from "mongoose";
//
//ce que je vais sauvegarder dans la database
//new = schema est un constructeur fournit par mongoose
//créer une nouvelle instance (un nouveau objet) de schéma avec la structure 
//Définition du schéma
const accompagnementSchema = new mongoose.Schema({
    icone:{
     type :String,
     minlength:5,
     trim:true},
    titre:{
     type :String,
     minlength:5,
     trim:true},
    sousTitre:{
     type :String,
     minlength:10,
     trim:true},
    description:{
     type :String,
     minlength:5,
     trim:true},
    createdat: {
        type: Date,
        default: Date.now
    }
});
// création du model à partir du schéma défini au dessus 
const Accompagnement = mongoose.model("Accompagnement", accompagnementSchema);
// export pour utilisation ailleurs
export default Accompagnement;