const axios = require('axios');


async function getContractToken(){
    const url = 'https://';
    try{
        const response = await axios.get(url)
        const result = response.data.imageUrls
        result.forEach((item) =>{
            const getContract = Object.values(item)
            const result = getContract.at(1)
            const listOfContracts = []
            listOfContracts.push(result)


            const getContractAddresses = async () => {
              try {
                const response = await axios.get('https://', {
                  headers: {
                    Authorization: 'Bearer 19393key'
                  }
                });
                const data = response.data;
                const finalresult = []
                // Assuming that 'base_currency' contains the contract addresses
                data.map(item => {
                  const result1 = item.contractAddress
                  const TokenContract = []
                  TokenContract.push(result1)
                  for(i in TokenContract){
                      if(!listOfContracts.includes(TokenContract[i])){
                        finalresult.push(result1)
                      }
                  }
              });
              return finalresult

  
              } catch (error) {
             //   console.error('Error fetching contract addresses:', error);
                return [];
              }
              };
              
              const getLogoForContract = async (contractAddress) => {
                try {
                  const response = await axios.get(`https:///${contractAddress}/logo`);
                  return response.data;
                } catch (error) {
               //   console.error(Error `fetching logo for contract ${contractAddress}:`, error);
                  return null;
                }
              };
              // Call the functions with a delay of 3 seconds for each contract
(async () => {
    try {
      const contractAddresses = await getContractAddresses();
      for (let i = 0; i < contractAddresses.length; i++) {
        const contractAddress = contractAddresses[i];
        setTimeout(async () => {
          const logoData = await getLogoForContract(contractAddress);
          console.log(logoData); // Do whatever you want with the logo data here
        }, i * 3000);
      }
    } catch (error) {
   //   console.error('Error:', error);
    }
  })();
  
        })
        
    }catch(error){
    //    console.log(error)
    }

    
}

getContractToken()


