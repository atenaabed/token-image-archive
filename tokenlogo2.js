
const express = require('express');
const request = require('request');
const fs = require('fs')  
const Path = require('path')  
const Axios = require('axios')
const app = express()

const options = {
    method: 'GET',
    headers: {
        'X-RapidAPI-Key': 'd2c406a69bmsh449112c12dcdaddp1e3e9ajsn1dafe9593d43',
        'X-RapidAPI-Host': 'cryptofonts-token-icon-api1.p.rapidapi.com'
    }

  };

  const imageDir = Path.join(__dirname, 'pictures');
  if (!fs.existsSync(imageDir)) {
    fs.mkdirSync(imageDir);
  }


// fetch image from url
app.get('/:id/logo' , (req,res) =>{
    fetch(`https://cryptofonts-token-icon-api1.p.rapidapi.com/${req.params.id}`, options)
    .then(response => response.json())
    //.then(response => console.log(response))
    .then(response => response.forEach((item) => {
        const profile = Object.values(item)
        const getUrl = profile.at(1)
        //console.log(getUrl)
        request({
            url: getUrl,
            encoding: null
          }, 
          (err, resp, buffer) => {
            if (!err && resp.statusCode === 200){
              res.set("Content-Type", "image/jpeg");
              res.send(resp.body);
            }
          });

 
          
          //download picture and save it in folder
          async function downloadImage () {
            const url = profile.at(1)
            const path = Path.resolve(__dirname, 'pictures', `${req.params.id}.png`)
            const writer = fs.createWriteStream(path)
        
            const response = await Axios({
                url,
              method: 'GET',
              responseType: 'stream'
            })
        
            response.data.pipe(writer)
        
            return new Promise((resolve, reject) => {
              writer.on('finish', resolve)
              writer.on('error', reject)
            })
          }
          downloadImage();



          app.get('/images' , (req,res)=>{
            const imageName = `${req.params.id}.png`;
            const imagePath = Path.join(imageDir, imageName);
            const imageName1 = Path.basename(imagePath);
              res.send({imageUrl : imageName1});
            

          })



        console.log('this is your token url:',getUrl)

    }))
})



app.use('/images', express.static(imageDir));
app.listen(5000)








    
