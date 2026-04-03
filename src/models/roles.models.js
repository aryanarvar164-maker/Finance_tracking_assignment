import mongoose,{Schema} from "mongoose";

const roleSchema = new Schema({
    name:{
        type: String,
        enum:["admin","viewer","analyst"],
        required:true
    },
    can_view:{
        type: Boolean,
        default:false,
        required:true
    },
    can_view_record:{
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