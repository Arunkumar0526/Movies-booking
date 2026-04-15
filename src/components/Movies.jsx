import React ,{ useEffect, useState } from 'react' ;
import './Movies.css'

// let Movie = [{
//     img : "/one piece.png",
//     name: "One Piece",
//     genre: "Adventure / Comedy",
//     descrption: "A young pirate named Monkey D. Luffy sets out on a journey to find the ultimate treasure known as the One Piece.",
//     rating: 9.6,
//     },
//   {
//     img : "/breaking bad.jpg",
//     name: "Breaking Bad",
//     genre: "Crime / Drama/Scifi",
//     descrption: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
//     rating: 9.9,
//    },
//   {
//     img : "/got.jpg",
//     name: "Game of Thrones",
//     genre: "Adventure / Drama",
//     descrption: "Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.",
//     rating: 9.5,
//   },
// {
//     img : "/avatar2.jpg",
//     name: "Avatar 2",
//     genre: "Action / Adventure",
//     descrption: "Jake Sully lives with his newfound family formed on the distant world of Pandora. As the planetary war intensifies, he must choose between his own people and the world he believes in.",
//     rating: 9.8,
//   },
//   {
//     img : "/avatar1.jpeg",
//     name: "Avatar",
//     genre: "Action / Adventure/Scific",
//     descrption: "A marine stationed on an alien planet is forced to fight for his survival and the future of his species.",
//     rating: 9.6,
//   },
//   {
//     img : "/stranger things.jpeg",
//     name: "Stranger Things",
//     genre: "Science Fiction / Horror/Thriller",
//     descrption: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
//     rating: 9.5,
//   },
//   {
//     img : "/kong.jpg",
//     name: "Kong",
//     genre: "Mystery / Thriller/Action",
//     descrption: "A team of scientists and adventurers embark on a dangerous expedition to an uncharted island, where they encounter the legendary giant ape, Kong.",
//     rating: 9.2,
//   },
//   {
//     img : "/f1 movie.png",
//     name: "F1 Movie",
//     genre: "Sports/Documentary",
//     descrption: "A documentary film about the world of Formula 1 racing.It provides an in-depth look at the drivers, teams, and the high-speed action of the sport.",
//     rating: 9.4,
//   },
//   {
//     img : "/godzilla.png",
//     name: "Godzilla",
//     genre: "Action / Adventure",
//     descrption: "A giant monster awakens from its slumber and wreaks havoc on a city, while humanity struggles to find a way to stop it.",
//     rating: 9.1
//   },
// ]
export default function Movies() {
  const [detail , setdetail] = useState([])
   useEffect(()=>{
    handlefetch()
   },[])
  const handlefetch = async ()=>{
    let res= await fetch("https://fooapi.com/api/movies")
    let data= await res.json()
    console.log(data)
    setdetail(data.data)
  } 
  const [Show, setshow] = useState(false)


  return (
    <div> 
      <h1 className="title">Top picks For You</h1>
      <div  className="container">
      {detail.map((Movie)=>(
        <div className="moviecard" key={Movie.id}>
          <center>
          <img src={Movie.poster} alt="movie" />
          <h1>{Movie.title}</h1>
          <p>{Movie.year} /   {Movie.genre} /  {Movie.runtime}</p>
          <h3>Director : {Movie.director}</h3>
          <p>{ Show ? Movie.plot :Movie.plot.slice(0,74)+ "..." }</p>
          <span onClick={() => setshow(!Show)}> {Show ? "Show Less" : "Read More"}</span>
          <h4>⭐{Movie.imdbRating}</h4> 
          </center>
        </div>
        ))}
        </div>
      </div>)
}
