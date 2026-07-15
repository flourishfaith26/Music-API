const express = require('express');
const app = express()
const port = 4765;
const music = [
    {
        ArtistName: "Matt Crocker & HillSong Worship",
        SongName: "I Surrender",
        Song: "https://music.youtube.com/watch?v=s7jXASBWwwI",
        ArtistPicture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHB1NtYqVlnhjXrViN5y56V5X8Y9LNqn4YBwnsMJn3HA&s=10"
    },
    
    {
        ArtistName: "Victor Thompson",
        SongName: "Dependable God",
        Song: "https://music.youtube.com/watch?v=Ns8EN81dE7Y",
        ArtistPicture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzjS9emWoIc8v1xFj_yFBRkSIvBaBQPCDzHXC78mS-ag&s=10"
    },
    
    {
        ArtistName: "CeCe Winans",
        SongName: "Mercy Said No",
        Song: "https://music.youtube.com/watch?v=R41IE3lOt9c",
        ArtistPicture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf9O-SfINJiNAdRBmhombrYiSGF83vY0xCtfwbPMVG8A&s=10"
    },
    
    {
        ArtistName: "CeCe Winans",
        SongName: "Goodness of God",
        Song: "https://music.youtube.com/watch?v=v_Xn0sS_fOs",
        ArtistPicture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf9O-SfINJiNAdRBmhombrYiSGF83vY0xCtfwbPMVG8A&s=10"
    },
    
    {
        ArtistName: "Sunmisola Agbebi",
        SongName: "Yeshua",
        Song: "https://music.youtube.com/watch?v=BShsFX1D7DQ",
        ArtistPicture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvzaoWQ8QUBk0yibFZTHinay3W2yh8hIYKjoetcl1Vng&s=10"
    },
    
    {
        ArtistName: "Nathaniel Bassey",
        SongName: "Iba",
        Song: "https://music.youtube.com/watch?v=weFaualJxb8",
        ArtistPicture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDZ_CVQnC3aWxntruK5AtH7b9Rgu-nBJzJxG5XWT7Sow&s=10"
    },
    

]


app.get("/", (request, response) => {
    response.send('Welcome to my homepage')
    

    
});

app.get("/music", (request, response) => {
    response.send(music)
});

app.listen(port, () => {
    console.log(`Listening on ${port}`);
    

})