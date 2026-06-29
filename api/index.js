module.exports= async function handler(req, res) {
  const { path = "" } = req.query;

 const url = `https://v3.football.api-sports.io/${path}`;

  try {
    const response = await fetch(url, {
      headers: {
        "x-apisports-key": "0882a555e985ebc407e3fbff024a9289
      }
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}
  

  

  
    
      
       
      
    

    
    
  
    
      
    
 

