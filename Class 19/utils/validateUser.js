// function validateUser(data) {
//   // Validate kya uske andar firstName
//   // req.body ke andar data aaya hai, usmein first_name persent hona chaiye
//   // const mandatoryField = ["firstName", "emailId", "age"];
//   // every in js concept
//   //req.body m jo aa rhi h uska yeh field subset honi chahiye agar ek bhi field missing hui upr wale m se toh isAllowred ki value zero bn jayegi
//   const mandatoryField = ["firstName", "emailId", "age", "password"];
//   const IsAllowed = mandatoryField.every((k) => Object.keys(data).includes(k));

//   if (!IsAllowed) throw new Error("Fields Missing");

// }
// module.exports = validateUser;

// ab sb validation mai yha pr kr skta hu api level pr.
// ya toh mai manual sb kru password email sb ak ya mai npm validator use kr skte h
const validator = require("validator");
function validateUser(data) {
  const mandatoryField = ["firstName", "emailId", "age", "password"];
  const IsAllowed = mandatoryField.every((k) => Object.keys(data).includes(k));

  if (!IsAllowed) throw new Error("Fields Missing");
  if (!validator.isEmail(data.emailId)) throw new Error("Invalid Email");
  if (!validator.isStrongPassword(data.password))
    throw new Error("Week Password");
  if (data.firstName.length >= 3 && data.firstName.length <= 20)
    throw new Error("name should be atleast 3 char and atmost 20 char");
}
module.exports = validateUser;
