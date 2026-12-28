// Greet someone with /greeting ann
// @version 1.0.0
// @author Your Name
// @license GPL-3.0-or-later
// @group For fun
// @needs 0.1.0, API 2
// @change 1.0.0 The first version

// A setting. It is in AppleCat's settings, and /set changes it too.
const words = applecat.setting("words", { about: "What /greeting says, with NICK for whom", default: "Hello, NICK!" });

// A variable, for messages and aliases: $myscript.greeted, with the name of the script before the dot.
let greeted = 0;
const showGreeted = () => applecat.variable("greeted", applecat.phrases.count(greeted, "person", "people"), "how many people you have greeted");
showGreeted();

// A command. where is the conversation that it was typed in.
applecat.command("greeting", {
  usage: "NICK",
  about: "Greets someone in this conversation",
  async run(text, where) {
    const nick = text.trim();
    if (!nick) return "Usage: /greeting NICK"; // A text says what went wrong.
    // Only count what went out. In a server's window, there is nobody to greet.
    if (await where.tell(words.value.replaceAll("NICK", () => nick)) && where.kind !== "server") {
      greeted++;
      showGreeted();
    }
  },
});

// An event. Leave your own messages and old ones alone, or two scripts can answer each other forever.
applecat.on("message", e => {
  if (!e.isOwn && !e.isHistory && e.kind === "message" && e.where && e.text.trim() === "!greeting") {
    e.where.print(`${e.sender.name} would like a greeting`);
  }
});
