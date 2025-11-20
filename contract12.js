const axios = require('axios')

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

        const getContractAddresses = async () => {
            try {
              const response = await axios.get('http://localhost:3000/api/images', {
                headers: {
                  Authorization: 'Bearer 19393key'
                }
              });
              const data = response.data.imageUrls;
              // Assuming that 'base_currency' contains the contract addresses
              data.forEach((item) =>{
                const getContractToken = Object.values(item)
                const result1 = getContractToken.at(1)
                const TokenContract = []
                TokenContract.push(result1)
                const found = listOfContracts.some(r=> TokenContract.includes(r))
                //console.log(found)
                if(found === false){
                    console.log(result1)

                }



            })

            } catch (error) {
              console.error('Error fetching contract addresses:', error);
              return [];
            }
          };
          getContractAddresses()

          


          
          

        //console.log(result)
    }catch(error){
        console.log(error)
    }

}

getContractToken()








