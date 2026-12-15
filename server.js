const http = require('node:http');
let tasks = [], nextId = 1;
const send = (res, status, data) => {res.writeHead(status, {'Content-Type':'application/json'});res.end(JSON.stringify(data));};
const server = http.createServer(async (req,res) => {
  try {
    const path = new URL(req.url,'http://localhost').pathname;
    if(path === '/tasks' && req.method === 'GET') return send(res,200,tasks);
    if(path === '/tasks' && req.method === 'POST'){
      let raw=''; for await(const chunk of req){raw+=chunk;if(raw.length>16000)return send(res,413,{error:'Request too large'});}
      const body=JSON.parse(raw);
      if(typeof body.title!=='string'||!body.title.trim()||body.title.length>200)return send(res,400,{error:'Invalid title'});
      const task={id:nextId++,title:body.title.trim(),done:false};tasks.push(task);return send(res,201,task);
    }
    const match=/^\/tasks\/(\d+)$/.exec(path);
    if(match){
      const task=tasks.find(t=>t.id===Number(match[1]));if(!task)return send(res,404,{error:'Task not found'});
      if(req.method==='PATCH'){task.done=true;return send(res,200,task);}
      if(req.method==='DELETE'){tasks=tasks.filter(t=>t!==task);return send(res,200,{deleted:true});}
    }
    return send(res,404,{error:'Not found'});
  }catch(e){return send(res,400,{error:'Invalid request'});}
});
if(require.main===module)server.listen(3000,'127.0.0.1',()=>console.log('Task API listening on port 3000'));
module.exports=server;
