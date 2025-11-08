import app from "./src/app.js";
import config from "./src/config/config.js";
import { ImapFlow } from "imapflow";

const client = new ImapFlow({
  host: "imap.gmail.com",
  port: 993,
  secure: true,
  auth: {
    user: config.mailName,
    user: config.mailPassword,
  },
});

const main = async () => {
  await client.connect();

  let lock = await client.getMailboxLock("INBOX");
  try {
    // fetch latest message source
    // client.mailbox includes information about currently selected mailbox
    // "exists" value is also the largest sequence number available in the mailbox
    let message = await client.fetchOne(client.mailbox.exists, {
      source: true,
    });
    console.log(message.source.toString());

    // list subjects for all messages
    // uid value is always included in FETCH response, envelope strings are in unicode.
    for await (let message of client.fetch("1:*", { envelope: true })) {
      console.log(`${message.uid}: ${message.envelope.subject}`);
    }
  } finally {
    // Make sure lock is released, otherwise next `getMailboxLock()` never returns
    lock.release();
  }

  // log out and close connection
  await client.logout();
};

app.listen(config.port, () => {
  console.log(`Example app runnning listening on port ${config.port}`);
});
