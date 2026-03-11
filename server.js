var express = require("express");
var fs = require("fs");
var path = require("path");

var app = express();
var PORT = 3000;

app.use(express.static(__dirname));

app.get("/api/games", function(req,res){

var gamesPath = path.join(__dirname,"games");

fs.readdir(gamesPath,function(err,files){

if(err){
res.json([]);
return;
}

res.json(files);

});

});

app.listen(PORT,function(){
console.log("Server running: http://localhost:3000");
});