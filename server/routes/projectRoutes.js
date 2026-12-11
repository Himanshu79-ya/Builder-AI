import { Router } from "express";
import { createProject, deleteProject, getProject, getPublishProject, listProjects, publishProject, updateProjectFiles } from "../controllers/ProjectController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { chat } from "../controllers/chatController.js";

const projectRouter = Router();
//public route
projectRouter.get("/public/:id", getPublishProject)

//protect all following routes
projectRouter.use(authMiddleware)

projectRouter.post("/", createProject)
projectRouter.get("/", listProjects)
projectRouter.get("/:id", getProject)
projectRouter.delete("/:id", deleteProject)
projectRouter.put("/:id/files", updateProjectFiles)
projectRouter.put("/:id/publish", publishProject)

//Chat 
projectRouter.post("/:id/chat", chat)

export default projectRouter;