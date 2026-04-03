import mongoose,{Schema} from "mongoose";

const roleSchema = new Schema({
    role:{
        type: String,
        required:true
    },
    can_view:{
        type: Boolean,
        default:false,
        required:true
    },
    can_create:{
        type: Boolean,
        default:false,
        required:true
    },
    can_update:{
        type: Boolean,
        default:false,
        required:true
    },
    can_delete:{
        type: Boolean,
        default:false,
        required:true
    },
    can_manage_user:{
        type: Boolean,
        default:false,
        required:true
    }
},{timestamps:true});

export const Role = mongoose.model("Role", roleSchema)