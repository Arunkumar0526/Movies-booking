import React from 'react'
import './Home.css'
export default function Home() {
    return (
        <div>
            <center>
                <h1 style={{ fontSize: '45px', color: "#091263" }}>Trending Movies</h1>
            </center>

            <div className="a">

                <div className="movie">
                    <img className="img" src="/one piece.png" />
                    <h1>One Piece</h1>
                    {/* <p>Adventure / Comedy</p> */}
                </div>

                <div className="movie">
                    <img className="img" src="/breaking bad.jpg" />
                    <h1>Breaking Bad</h1>
                    {/* <p>Crime / Drama</p> */}
                </div>

                <div className="movie">
                    <img className="img" src="/got.jpg" />
                    <h1>GOT</h1>
                    {/* <p>Fantasy / Drama</p> */}
                </div>

                <div className="movie">
                    <img className="img" src="/avatar2.jpg" />
                    <h1>Avatar 2</h1>
                    {/* <p>Drama / Action</p> */}
                </div>
                <div className="movie">
                    <img className="img" src="/avatar1.jpeg"/>
                    <h1>Avatar</h1>
                    {/* <p>Action / Adventure</p> */}
                </div>
                <div className="movie">
                    <img className="img" src="/stranger things.jpeg"/>
                    <h1>Stranger Things</h1>
                    {/* <p>Science Fiction / Horror</p> */}
                </div>
                <div className="movie">
                    <img className='img' src="/kong.jpg"/>
                    <h1>Kong</h1>
                    {/* <p>Mystery / Thriller</p> */}
                </div>
                <div className="movie">
                    <img className='img' src="/f1 movie.png"/>
                    <h1>F1 Movie</h1>
                    {/* <p>Documentary / Sports</p> */}
                </div>
                <div className="movie">
                    <img className='img' src="/godzilla.png"/>
                    <h1>Godzilla</h1>
                    {/* <p>Action / Adventure</p> */}
                </div>
            </div>
        </div>
        
    )
}
