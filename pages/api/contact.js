export default function handler(req, res) {
  if (req.method === "POST") {
    const { name, email, message } = req.body;
    console.log("Contact Data:", { name, email, message });
    res.status(200).json({ success: true, msg: "Message received!" });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
