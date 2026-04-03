import { asynchandler } from "../utlis/asynchandler";
import { Role } from "../models/role.models";
import { ApiError } from "../utlis/apiError..js";

const createRole = asynchandler(async(req,res)=>{
    const {name,can_view_record,can_view,can_create,can_update,can_delete,can_manage_user}=req.body;

    if(!name){
        throw new ApiError(400,"role name controller was not present")
    }

    if(name == "admin"){
        const role = await Role.create({
            name,
            can_view:true,
            can_view_record:true,
            can_create:true,
            can_update:true,
            can_delete:true,
            can_manage_user:true
        })
        return res.status(201).json({
            success:true,
            data:role
        })
    }
    else if(name == "viewer"){
        const role = await Role.create({
            name,
            can_view:true,
            can_view_record:false,
            can_create:false,
            can_update:false,
            can_delete:false,
            can_manage_user:false
        })
        return res.status(201).json({
            success:true,
            data:role
        })
    }
    else {
        const role = await Role.create({
            name,
            can_view:true,
            can_view_record:true,
            can_create: false,
            can_update:false,
            can_delete:false,
            can_manage_user:can_manage_user || false
        })
        return res.status(201).json({
            success:true,
            data:role
        })

    }
})

export {createRole}