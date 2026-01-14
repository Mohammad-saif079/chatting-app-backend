import Message from "../models/Message.model.js";

export const getmessages = async (req, res) => {
  try {
    const { userone, usertwo, before, limit = 20 } = req.body;

    const query = {
      $or: [
        { sender_username: userone, receiver_username: usertwo },
        { sender_username: usertwo, receiver_username: userone },
      ],
    };

    // 👇 Cursor logic (older messages)
    if (before) {
      query.timestamp = { $lt: new Date(before) };
    }

    // 👇 Fetch newest first
    let messages = await Message.find(query)
      .sort({ timestamp: -1 }) // newest → oldest
      .limit(limit + 1);       // fetch extra to check hasMore

    const hasMore = messages.length > limit;
    if (hasMore) messages.pop();

    // 👇 Reverse for UI (oldest → newest)
    messages = messages.reverse();

    return res.json({
      messages,
      nextCursor: hasMore ? messages[0].timestamp : null,
      hasMore,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
};
