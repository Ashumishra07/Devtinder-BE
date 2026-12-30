// const { SendEmailCommand } = require("@aws-sdk/client-ses");
// const { sesClient } = require("./sesClient.js");
// const User = require("../models/user.js");

// const createSendEmailCommand = (toAddress, fromAddress, subject, body) => {
//   return new SendEmailCommand({
//     Destination: {
//       CcAddresses: [],
//       ToAddresses: [toAddress],
//     },
//     Message: {
//       Body: {
//         Html: {
//           Charset: "UTF-8",
//           Data: `<h1>${body}</h1>`,
//         },
//         Text: {
//           Charset: "UTF-8",
//           Data: "This is the text format email",
//         },
//       },
//       Subject: {
//         Charset: "UTF-8",
//         Data: subject,
//       },
//     },
//     Source: fromAddress,
//     ReplyToAddresses: [
//       /* more items */
//     ],
//   });
// };

// // const user = await User.find({emailId});
// // const loggedIn = req.user;


// const run = async (subject, body, toEmailId) => {
  
//   const sendEmailCommand = createSendEmailCommand(
//     "shivamrmishra07@gmail.com",
//     "ashutoshrmishra07@gmail.com",
//     subject,
//     body
//   );

//   try {
//     return await sesClient.send(sendEmailCommand);
//   } catch (caught) {
//     if (caught instanceof Error && caught.name === "MessageRejected") {
//       const messageRejectedError = caught;
//       return messageRejectedError;
//     }
//     throw caught;
//   }
// };

// module.exports={run}