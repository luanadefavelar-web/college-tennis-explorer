import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import fs from 'node:fs/promises';
const child=spawn('node_modules/.bin/malloyyo',['mcp','--develop'],{stdio:['pipe','pipe','pipe']});
const pending=new Map();let id=0;
createInterface({input:child.stdout}).on('line',line=>{try{const msg=JSON.parse(line);if(pending.has(msg.id)){pending.get(msg.id)(msg);pending.delete(msg.id)}}catch{}});
const request=(method,params)=>new Promise(resolve=>{pending.set(++id,resolve);child.stdin.write(JSON.stringify({jsonrpc:'2.0',id,method,params})+'\n')});
await request('initialize',{protocolVersion:'2024-11-05',capabilities:{},clientInfo:{name:'tennis-check',version:'1.0'}});
child.stdin.write(JSON.stringify({jsonrpc:'2.0',method:'notifications/initialized'})+'\n');
const cases=[
 ['All teams','dashboards/explore.malloy','summary',{}],
 ['Women only','dashboards/explore.malloy','summary',{TEAM_GENDER:'Women'}],
 ['Washington women','dashboards/explore.malloy','summary',{TEAM_GENDER:'Women',STATE:'Washington'}],
 ['Program list','dashboards/explore.malloy','programs_list',{}],
 ['Gonzaga women roster','dashboards/program.malloy','roster',{PROGRAM_LABEL:'Gonzaga University — Women'}],
 ['Gonzaga women profile','dashboards/program.malloy','profile',{PROGRAM_LABEL:'Gonzaga University — Women'}],
 ['Empty selection','dashboards/explore.malloy','summary',{STATE:'Alaska'}]
];
const results=[];
for(const [name,model_ref,query,givens] of cases){const response=await request('tools/call',{name:'query',arguments:{model_ref,malloy:`run: ${query}`,givens}});const result=response.result?.structuredContent;results.push({name,...result});if(response.error||response.result?.isError||!result?.ok){child.kill();throw Error('Query failed: '+name)}console.log(name+': '+result.rows.length+' result rows');}
const get=name=>results.find(r=>r.name===name).rows;
function check(condition,message){if(!condition){child.kill();throw Error(message)}}
check(get('All teams')[0].player_count===103 && get('All teams')[0].program_count===12,'Full totals');
check(get('Women only')[0].player_count===67 && get('Women only')[0].program_count===8,'Women filter');
check(get('Washington women')[0].player_count===18 && get('Washington women')[0].program_count===2,'Combined filters');
check(get('Program list').length===12 && get('Program list').reduce((n,r)=>n+r.player_count,0)===103,'Program roster reconciliation');
check(get('Gonzaga women roster').length===11 && get('Gonzaga women roster').some(p=>p.player_name==='Luana De Freitas Avelar'),'Gonzaga roster');
check(get('Gonzaga women profile')[0].player_count===11 && get('Gonzaga women profile')[0].non_us_hometown_count===5,'Gonzaga profile');
check(get('Empty selection')[0].player_count===0,'Empty filters');
console.log('All seven checks passed.');
await fs.writeFile('verification.json',JSON.stringify(results,null,2));
child.kill();
