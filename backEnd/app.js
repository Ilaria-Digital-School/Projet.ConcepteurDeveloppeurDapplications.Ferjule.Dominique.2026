// au lancement du serveur : fichier pour la configuration de l'application
import express from "express";
//import cors from "cors";   
import userRoutes from "./routes/user.routes.js";
import accompagnementRoutes from "./routes/accompagnements.routes.js";
import { corsMiddleware, corsOptions } from "./cors/cors.js";
import {errorHandler} from "./middlewares/errorHandler.js";

const app = express();
//express.json permet à express de comprendre les datas sous forme json envoyées dans le corps de la requetes http vers/du (le) serveur
// ensuite ce JSON sera analysé avant d'arriver aux routes ou middlewares
app.use(express.json());

// 2. Autoriser les requêtes provenant du FE (avant les routes)
// tout autoriser en local (mode dev)
//app.use(cors()); => voir fichier cors.js créé pour plus de sécurité
//corsOptions : voir fichier cors.js
//app.use(cors(corsMiddleware));
app.use(corsMiddleware);
//Routes
// évite de répéter dans les routes le "/api"
// l'application va se connecter à userRoutes 
app.use("/api",userRoutes);
// l'application va se connecter à accompagnementRoutes 
app.use("/api",accompagnementRoutes); 
//
// toujours à la fin pour intercepter les erreurs survenues dans les contrôleurs
app.use(errorHandler); 

// pour utilisation de app.js en dehors de ce fichier càd l'importer dans un autre fichier 
export default app;