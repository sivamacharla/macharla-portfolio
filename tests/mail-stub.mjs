// Stands in for the mail service. It refuses a message that asks for it, and reports the last one it took.
import { createServer } from 'node:http';

let last = null;
createServer(async (request, response) => {
  if (request.method === 'GET') return response.end(JSON.stringify(last));
  let body = '';
  for await (const chunk of request) body += chunk;
  const mail = JSON.parse(body);
  const refused = mail.text.includes('please refuse this');
  if (!refused) last = mail;
  response.writeHead(refused ? 500 : 200, { 'content-type': 'application/json' }).end('{}');
}).listen(Number(process.argv[2]), '127.0.0.1');
