function goDark(){
    document.body.className = "Dark";
}
function alerts(){
    let name = document.getElementById("name").value;
    alert(`I told you to don't click me ${name}`);
}
function finish(){
    document.getElementById("story").textContent = `So I carefully searched the damp druengon. There you are!`;
}