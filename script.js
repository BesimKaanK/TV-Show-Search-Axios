const form = document.querySelector("#searchForm");
const gallery = document.querySelector("#results");

form.addEventListener("submit", async function(e){
    e.preventDefault();
    const searchTerm = form.elements.query.value;
    const config = { params: { q: searchTerm}} // we save query string variable
    const res = await axios.get(`https://api.tvmaze.com/search/shows`, config);
    console.log(res.data);
    makeImages(res.data); // this is our shows array.
    form.elements.query.value = ""

} )


const makeImages = (shows) => { 
    for (let result of shows) {
        if(result.show.image) {
            const img = document.createElement("img");
            img.src = result.show.image.medium;
            const title = document.createElement("p");
            title.textContent = result.show.name;


            const card = document.createElement("div");
            card.classList.add("s"); // for CSS styling
            card.append(img);
            card.append(title);

            gallery.append(card); //add to our gallery
        }
    
    } 
}

