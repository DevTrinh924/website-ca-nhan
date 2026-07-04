(() => {
const jobTitle = document.getElementById("jobTitle");
const text = " UI/UX Designer";
 let i = 0, del = false;

function type() {
    jobTitle.textContent = text.substring(0, del ? i-- : i++);
    jobTitle.innerHTML += '<span class="cursor">|</span>';
    
    if (!del && i === text.length) setTimeout(() => del = true, 1000);
    else if (del && i === 0) del = false;
    
    setTimeout(type, del ? 50 : (!del && i === text.length ? 1000 : 300));
}
setTimeout(type, 500);
})();