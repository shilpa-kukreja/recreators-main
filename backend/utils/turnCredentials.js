import crypto from "crypto";

function generateTurnCredentials(userId = "guest") {
  const secret = process.env.TURN_SECRET;
  const ttl = Number(process.env.TURN_TTL || 3600);

  if (!secret) {
    throw new Error("TURN_SECRET is missing");
  }

  const expiry = Math.floor(Date.now() / 1000) + ttl;

  const username = `${expiry}:${String(userId)}`;

  const credential = crypto
    .createHmac("sha1", secret)
    .update(username)
    .digest("base64");

  return {
    username,
    credential,
    ttl,
    iceServers: [
      {
        urls: [
          `turn:${process.env.TURN_HOST}:3478?transport=udp`,
          `turn:${process.env.TURN_HOST}:3478?transport=tcp`,
          `turns:${process.env.TURN_HOST}:5349?transport=tcp`,
        ],
        username,
        credential,
      },
    ],
  };
}

module.exports = generateTurnCredentials;