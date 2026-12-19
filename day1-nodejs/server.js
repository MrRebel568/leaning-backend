let http = require("http");

let server = http.createServer((request, response) => {
  console.log("heyy i'm a server");
  response.end("okay now i liste your requests");
});

server.listen(3000, () => {
  console.log("server is running on port 3000");
});
