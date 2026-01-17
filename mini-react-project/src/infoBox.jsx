import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({info}) {

    const HOT_URL ="https://media.istockphoto.com/id/453477435/photo/hot.webp?a=1&b=1&s=612x612&w=0&k=20&c=npTWFHlgMQW_VdZ35cszLa3-DIe0gmwtEaIYWpWq-fU=";
    const COLD_URL ="https://images.unsplash.com/photo-1702550433728-c6898873ef26?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Q29sZCUyMGRheXxlbnwwfHwwfHx8MA%3D%3D";
    const RAIN_URL ="https://images.unsplash.com/photo-1694538347217-f49f5d73b20b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFpbiUyMGRheXxlbnwwfHwwfHx8MA%3D%3D";
    return(
        <div className="InfoBox">
            <div className='cardContainer'>
               <Card sx={{ maxWidth: 345 }}>
       <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? RAIN_URL : info.temp >25 ? HOT_URL: COLD_URL}
        title="green iguana"
       />
       <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{
                    info.humidity > 80 ? <ThunderstormIcon/> : info.temp >25 ? <SunnyIcon/>: <AcUnitIcon/>
                    }
          
        </Typography>
        <Typography variant="body2" color= 'text.secondary' component="span">
         <p>Temperature ={info.temp}&deg;C</p>
         <p>Humidity ={info.humidity}</p>
         <p>Min Temp ={info.tempMin}&deg;C</p>
         <p>Max Temp ={info.tempMax}&deg;C</p>
         <p>The weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;C</p>
        </Typography>
       </CardContent>
      
    </Card>
    </div>
        </div>
    )
}