import { Router } from "express"

import { usersRoutes } from "./users-routes"
import { refundsRoutes } from "./refunds-routes"
import { sessionsRoutes } from "./sessions-routes"

const routes = Router()

// Public routes
routes.use("/users", usersRoutes)
routes.use("/sessions", sessionsRoutes)

// Private routes
routes.use("/refunds", refundsRoutes)

export { routes }