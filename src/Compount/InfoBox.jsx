import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"

export default function InfoBox({info}) {
    const INIT_URL_IMAGE = "https://plus.unsplash.com/premium_photo-1714923303591-3b262dd1864f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1032S";
    const COLD_URL_IMAGE = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80";
    const HOT_URL_IMAGE = "https://images.unsplash.com/photo-1687095951902-31ec078b1a68?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774";
    const RUNNING_URL_IMAGE = "https://images.unsplash.com/photo-1550367356-6dd7b36ac8d9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774";
  
  return (
    <div className="infoBox">
      <div className="cardContainer">

   
      <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.huminditly >80? RUNNING_URL_IMAGE : info.temperature >25 ? HOT_URL_IMAGE : info.temperature <10 ? COLD_URL_IMAGE : INIT_URL_IMAGE}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx= 'text.secondary' component={"span"} >
          <p>Temperature = {info.temperature}&deg;C</p>
                    <p>humidity = {info.huminditly}</p>

          <p>min_Temperature = {info.temperature_min}&deg;C</p>
                    <p>The waether feels Like = {info.feelsLike}&deg;C</p>

                    <p>Weather = {info.weather}</p>


        </Typography>
      </CardContent>
    
    </Card>
       </div>
    </div>
  );
}
