 const express =   require('./src/app');

 const app = express();

 app.get('/',(req,res)=>{
    res.send ('Hello World')
    
 })



 app.get('/about',(req,res)=>{
    res.send ('About page')
    
 })

 app.listen(3000)


