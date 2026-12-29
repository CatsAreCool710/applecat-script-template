// Greet someone with /greeting ann
// @version 1.0.0
// @author Your Name
// @license GPL-3.0-or-later
// @group For fun
// @apps gui cli
// @needs 0.1.0, API 10
// @change 1.0.0 The first version

// What /help script myscript tells, beside the commands, settings and variables, which it knows by itself.
applecat.help(`
Everyone in the channel sees the greeting.

## /greeting
- \`/greeting ann\`: greets ann here

## words
- \`/set myscript.words Good morning, NICK!\`: greets with other words
`);

// A setting. It is in AppleCat's settings, and /set changes it too.
const words = applecat.setting("words", { about: "What /greeting says, with NICK for whom", default: "Hello, NICK!" });

// A variable, for messages and aliases: $myscript.greeted, with the name of the script before the dot.
let greeted = 0;
const showGreeted = () => applecat.variable("greeted", applecat.phrases.count(greeted, "person", "people"), "how many people you have greeted");
showGreeted();

// A command. where is the conversation that it was typed in.
applecat.command("greeting", {
  usage: "NICK",
  about: "Greets someone in this buffer",
  async run(text, where) {
    const nick = text.trim();
    if (!nick || /\s/.test(nick)) return "Usage: /greeting NICK"; // A text says what went wrong.
    // Elsewhere, such as in a server's window, only you would see it.
    if (!["channel", "chat", "direct"].includes(where.kind)) return "There is nobody here to greet";
    // Only count what went out. False says that the command couldn't be done.
    if (!await where.tell(words.value.replaceAll("NICK", () => nick))) return false;
    greeted++;
    showGreeted();
  },
});

// An event. Leave your own messages and old ones alone, or two scripts can answer each other forever.
applecat.on("message", e => {
  if (!e.isOwn && !e.isHistory && e.kind === "message" && e.where && e.text.trim() === "!greeting") {
    e.where.print(`${e.sender.name} would like a greeting`);
  }
});
