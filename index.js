// A tiny app: it greets people by name.
function greeting(name) {
  return `Hello, ${name}`;
}
function goodMorning(name) {
  return `Good morning, ${name}`;
}
function goodbye(name) {
  return `Goodbye, ${name}`;
}
function goodNight(name) {
  return `Good night, ${name}`;
}
module.exports = { greeting, goodMorning, goodbye, goodNight };
