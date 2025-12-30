let token = 'BQAq7OzIZp867BTVv7PD7-8BrUq78oCicglnvjzmkvJ_15_n0NHhwn4fFfisaoP8iwnalElfnfWZAjifckvFUIFKeB44quim54iQrZOoH1VqNwaiDGw4zClyOZXCIRKuxvUQalUfaphDLCM3mGlXHS9jDZ5XyKtzGlrX1wqScwMPntXK9pMcf4gCre1UYXccaU3Izp-_9MCayyBvFR_Ei75SFwRVhMV8na4ULcGTQqTa-nZrdoOsgFUW9gc0qXsAQuuIVSR1bdCHxaE_lOqiDG4hJ8m1NSOqL8ES2GD8R2KmUb9GbTEcydEceJPh1NF5DR4J';

let play = document.getElementById("play");
let playBar = document.getElementById("playing-range");
let audio = new Audio("dui Diney Pahuna.mp3");

async function spotify() {
  try {

    const characters = 'abcdefghijklmnopqrstuvwxyz';
    const randomChar = characters.charAt(Math.floor(Math.random() * characters.length)); // not needed for new-releases songs
    
    const randomOffset = Math.floor(Math.random() * 100);

    let music = await fetch(`https://api.spotify.com/v1/browse/new-releases?limit=37&offset=${randomOffset}`,
        {
          method: "GET",
          headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!music.ok) {
      throw new Error("Failed to fetch album data");
    }

    let album = await music.json();
    // console.log(album.albums.items);

    const items = album.albums.items.map((item) => {
      return {
        title: item.name,
        singer: item.artists[0].name,
        image: item.images[0].url,
      };
    });

    return items;
  } catch (error) {
    console.error(error);
  }
}

async function main() {
  const myItems = await spotify();
  for (let i = 0; i < myItems.length; i++) {
    console.log("myItems", myItems[i]);
    createCont(myItems[i]);
  }
}
main();

function createImage(imgUrl) {
  let img = document.createElement("img");
  img.src = imgUrl;
  return img;
}

function createSinger(al_singer) {
  let singer = document.createElement("h1");
  singer.textContent = al_singer;
  return singer;
}

function createTitle(al_title) {
  let title = document.createElement("h5");
  title.textContent = al_title;
  return title;
}
function createCont(apple) {
  let container = document.querySelector(".container");
  let div = document.createElement("div");
  div.classList.add("album-card");

  let imgWrapper = document.createElement("div");
  imgWrapper.classList.add("img-wrapper");

  const img = createImage(apple.image);
  
  let hoverPlay = document.createElement("div");
  hoverPlay.classList.add("hover-play-btn");

  hoverPlay.innerHTML = `<i class="fa-solid fa-play play-icon"></i>`;

  hoverPlay.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevents clicking the card from doing other things
    
    const icon = hoverPlay.querySelector(".play-icon");
    
    if (audio.paused || audio.currentTime <= 0) {
      audio.play();
      icon.classList.replace("fa-play", "fa-pause");
      play.classList.replace("fa-circle-play", "fa-circle-pause");
      hoverPlay.classList.add("is-playing");
    } else {
      audio.pause();
      icon.classList.replace("fa-pause", "fa-play");
      play.classList.replace("fa-circle-pause", "fa-circle-play");
      hoverPlay.classList.remove("is-playing");
    }
  });

  imgWrapper.append(img, hoverPlay);
  const singer = createSinger(apple.singer);
  const title = createTitle(apple.title);

  div.append(imgWrapper, title, singer);
  container.appendChild(div);
}

play.addEventListener("click", () => {
  const allAlbumIcons = document.querySelectorAll(".play-icon");
  const allHoverBtns = document.querySelectorAll(".hover-play-btn");

  if(audio.paused || audio.currentTime == 0) {
    audio.play();
    play.classList.replace("fa-circle-play", "fa-circle-pause");

    allAlbumIcons.forEach(icon => icon.classList.replace("fa-play", "fa-pause"));
    allHoverBtns.forEach(btn => btn.classList.add("is-playing"));
  } else {
    audio.pause()
    play.classList.replace("fa-circle-pause", "fa-circle-play");

    allAlbumIcons.forEach(icon => icon.classList.replace("fa-pause", "fa-play"));
    allHoverBtns.forEach(btn => btn.classList.remove("is-playing"));
  }
});

audio.addEventListener("timeupdate", () => {
  let progress = (audio.currentTime/audio.duration) * 100;
  playBar.value = progress;
  playBar.style.background = `linear-gradient(to right, #177200ff ${progress}%, #333 ${progress}%)`;
})

playBar.addEventListener("input", function() {
  let value = this.value;
  this.style.background = `linear-gradient(to right, #177200ff ${value}%, #333 ${value}%)`;
  audio.currentTime = (playBar.value * audio.duration) / 100;
})

