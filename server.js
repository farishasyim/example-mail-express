import { ImapFlow } from "imapflow";
import app from "./src/app.js";
import config from "./src/config/config.js";

const client = new ImapFlow({
  host: "imap.gmail.com",
  port: 993,
  secure: true,
  auth: {
    user: config.mailName,
    pass: config.mailPassword,
  },
});

const main = async () => {
  await client.connect();
  const lock = await client.getMailboxLock("INBOX");

  let emails = [];
  try {
    for await (let message of client.fetch("1:*", {
      envelope: true,
      flags: true,
      bodyStructure: true,
    })) {
      const seen = message.flags.has("\\Seen");

      // const attachments = [];
      // const parts = message.bodyStructure.childNodes || [];
      // for (const part of parts) {
      //   if (part.disposition === "attachment" && part.size > 0) {
      //     const filename = part.parameters?.name || "unnamed.bin";
      //     attachments.push({
      //       filename,
      //       mimeType: `${part.type}/${part.subtype}`,
      //       downloadPath: `/api/emails/${
      //         message.uid
      //       }/attachments/${encodeURIComponent(filename)}`,
      //     });
      //   }
      // }

      emails.push({
        uid: message.uid,
        subject: message.envelope.subject || "(no subject)",
        fromEmail: message.envelope.from?.[0]?.address || "",
        fromName: message.envelope.from?.[0]?.name || "",
        date: message.envelope.date,
        seen,
      });
    }
  } catch (e) {
    console.log(e);
  } finally {
    // Make sure lock is released, otherwise next `getMailboxLock()` never returns
    lock.release();
  }

  // log out and close connection
  await client.logout();

  emails = emails.reverse();

  console.log(emails);
};

app.listen(config.port, () => {
  console.log(`Example app runnning listening on port ${config.port}`);
});

main();
