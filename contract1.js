const axios = require('axios')
//const cron = require("node-cron");


//images in this url must be deleted from the url below
async function getContractToken(){
    const url = 'https://';
    try{
        const response = await axios.get(url)
        const result = response.data.imageUrls
        const listOfContracts = []
        result.forEach((item) =>{
            const getContract = Object.values(item)
            const result = getContract.at(1)
            listOfContracts.push(result)

        })

        //this url must be cleaned from the url of images above
        const getContractAddresses = async () => {
            try {
              const response = await axios.get('http://localhost:3000/api/images', {
                headers: {
                  Authorization: 'Bearer 19393key'
                }
              });
              const data = response.data.imageUrls;
              const finalresult = []
              // Assuming that 'base_currency' contains the contract addresses
                data.map(item => {
                    const result1 = item.token
                    const TokenContract = []
                    TokenContract.push(result1)
                    for(i in TokenContract){
                        if(!listOfContracts.includes(TokenContract[i])){
                            finalresult.push(result1)
                        }
                    }
                });
                console.log(finalresult)

            } catch (error) {
              console.error('Error fetching contract addresses:', error);
              return [];
            }
          };
       
          getContractAddresses()
           
    
    }catch(error){
        console.log(error)
    }

}

getContractToken()








