import { Webhook } from "svix";
import user from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const clerkwebhooks = asyncHandler( async (req,res)=>{

const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET)

})