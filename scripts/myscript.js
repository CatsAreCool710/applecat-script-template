// Greet someone with /greeting ann
// @version 1.0.0
// @author Your Name
// @license GPL-3.0-or-later
// @group For fun

// A setting. It is in AppleCat's settings, and /set changes it too.
const words = applecat.setting("words", { about: "What /greeting says, with NICK for whom", default: "Hello, NICK!" });

// A command. where is the conversation that it was typed in.
applecat.command("greeting", {
  usage: "NICK",
  about: "Greets someone in this conversation",
  run(text, where) {
    const nick = text.trim();
    if (!nick) return false; // Shows how to use it.
    where.tell(words.value.replaceAll("NICK", () => nick));
  },
});

// An event. Leave your own messages and old ones alone, or two scripts can answer each other forever.
applecat.on("message", e => {
  if (!e.isOwn && !e.isHistory && e.kind === "message" && e.where && e.text.trim() === "!greeting") {
    e.where.print(`${e.sender.name} would like a greeting`);
  }
});
