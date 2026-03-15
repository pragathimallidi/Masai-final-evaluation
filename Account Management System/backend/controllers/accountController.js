import supabase from "../config/supabaseClient.js"

export const getBalance = async(req,res)=>{

 const {data} = await supabase
 .from("users")
 .select("balance")
 .eq("id",req.user.id)
 .single()

 res.json(data)
}


export const transferMoney = async(req,res)=>{

 const {receiverId,amount} = req.body

 const {data:sender} = await supabase
 .from("users")
 .select("*")
 .eq("id",req.user.id)
 .single()

 if(sender.balance < amount){
  return res.status(400).json({message:"Insufficient balance"})
 }

 const {data:receiver} = await supabase
 .from("users")
 .select("*")
 .eq("id",receiverId)
 .single()

 if(!receiver){
  return res.status(400).json({message:"Receiver not found"})
 }

 const newSenderBalance = sender.balance - amount
 const newReceiverBalance = receiver.balance + amount

 await supabase.from("users")
 .update({balance:newSenderBalance})
 .eq("id",sender.id)

 await supabase.from("users")
 .update({balance:newReceiverBalance})
 .eq("id",receiver.id)

 await supabase.from("transactions").insert([
  {
   sender_id:sender.id,
   receiver_id:receiver.id,
   amount,
   transaction_type:"debit"
  },
  {
   sender_id:sender.id,
   receiver_id:receiver.id,
   amount,
   transaction_type:"credit"
  }
 ])

 res.json({message:"Transfer successful"})
}