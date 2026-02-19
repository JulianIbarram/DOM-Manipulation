
window.onload = function (){
    document.getElementById("filterContent").style.display = "none";

};

function showFilter() {
    let filterForm = document.getElementById("filterContent");
    let addForm = document.getElementById("newContent");

    addForm.style.display = "none";

    if(filterForm.style.display === "none"){
        filterForm.style.display = "block";
    }
    else{
        filterForm.style.display = "none";
    }
}

function showAddNew() {
    let addForm = document.getElementById("newContent");
    let filterForm = document.getElementById("filterContent");

    filterForm.style.display = "none";

    if (addForm.style.display === "none"){
        addForm.style.display = "flex";
    }
    else {
        addForm.style.display = "none";
    }
}

function filterArticles() {

    let showOpinion = document.getElementById("opinionCheckbox").checked;
    let showRecipe = document.getElementById("recipeCheckbox").checked;
    let showUpdate = document.getElementById("updateCheckbox").checked;

    let articles = document.querySelectorAll("#articleList article");

    articles.forEach(function (article) {

        if(article.classList.contains("opinion")){
            article.style.display = showOpinion ? "block" : "none";
        }

        if (article.classList.contains("recipe")) {
            article.style.display = showRecipe ? "block" : "none";
        }

        if (article.classList.contains("update")) {
            article.style.display = showUpdate ? "block" : "none";
        }
    });

}

function addNewArticle() {

    let title = document.getElementById("inputHeader").value;
    let content = document.getElementById("inputArticle").value;

    let type = "";
    let markerText = "";

    if (document.getElementById("opinionRadio").checked) {
        type = "opinion";
        markerText = "Opinion";
    }

    else if (document.getElementById("recipeRadio").checked) {
        type = "recipe";
        markerText = "Recipe";
    }
    else if (document.getElementById("lifeRadio").checked) {
        type = "update";
        markerText = "Update";
    }

    if (title === "" || content === "" || type === "") {
        alert("Please fill out all fields.");
        return;
    }

    let newArticle = document.createElement("article");
    newArticle.className = type;

    let marker = document.createElement("span");
    marker.className = "marker";
    marker.innerText = markerText;

    let articleTitle = document.createElement("h2");
    articleTitle.innerText = title;

    let paragraph = document.createElement("p");
    paragraph.innerText = content;

    let readMore = document.createElement("p");
    readMore.innerHTML = '<a href="moreDetails.html">Read more...</a>'

    newArticle.appendChild(marker);
    newArticle.appendChild(articleTitle);
    newArticle.appendChild(paragraph);
    newArticle.appendChild(readMore);


    document.getElementById("articleList").appendChild(newArticle);

    document.getElementById("newContent").reset();

    document.getElementById("newContent").style.display = "none";

    filterArticles();
}