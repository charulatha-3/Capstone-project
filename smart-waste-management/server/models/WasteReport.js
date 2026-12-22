const mongoose = require('mongoose');
const reportSchema = new mongoose.Schema({
 area:{type:String,required:true,trim:true,maxlength:120},
 landmark:{type:String,required:true,trim:true,maxlength:120},
 description:{type:String,required:true,trim:true,minlength:10,maxlength:1000},
 wasteType:{type:String,required:true,enum:['Household','Plastic','Construction','Other']},
 status:{type:String,enum:['Reported','In Progress','Collected'],default:'Reported'},
 reportedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}
},{timestamps:true});
module.exports=mongoose.model('WasteReport',reportSchema);