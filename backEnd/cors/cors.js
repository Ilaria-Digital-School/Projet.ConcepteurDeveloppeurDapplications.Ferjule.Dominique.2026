// Middleware de contrôle des requêtes cross origin
// 1er gardien = placé entre FE et BE

import cors from "cors";

export const corsOptions = {
// le BackEnd autorise seulement les requêtes venant du port 5500
// autorise aussi les méthodes suivantes (opérations http autorisation)
// si n ports écrire =>origin : ["http://localhost:5500","http://localhost:4200"...,]
    origin : ["http://127.0.0.1:5500", "http://localhost:5500"],
    methods : ["GET","PUT","POST","DELETE"],
// permet d'autoriser l'envoi de cookies dans la requête cross origine   
    Credentials: true,
};
// créer un middleware en utilisant que je viens de définir 
export const corsMiddleware = cors(corsOptions);
