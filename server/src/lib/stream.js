import { StreamChat } from "stream-chat";
import dotenv from "dotenv";
dotenv.config();

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;

if (!apiKey || !apiSecret) {
  console.log("Stream API key or secret not set");
  process.exit(1);
}

const streamClient = StreamChat.getInstance(apiKey, apiSecret);

export const upsertStreamUser = async (userData) => {
  try {
    await streamClient.upsertUser(userData); 
    return userData;
  } catch (error) {
    console.error("Error in upserting user to Stream:", error.message);
  }
};

export const generateStreamToken = (userId) => {
  try {
    const userIdStr = userId.toString();

    const token = streamClient.createToken(userIdStr);
    return token;
  } catch (error) {
    console.log("Error generating Stream token:", error.message);
  }
}
