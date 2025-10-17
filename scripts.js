const projectView = document.querySelector(".js-see-projects");
const mySection = document.querySelector("#section1");
//code above is for projects
//code below is for about me
const viewAbout = document.querySelector(".js-about-me");
const myAbout = document.querySelector("#--nav-link");
//scroll functionality

let s1coords;
projectView.addEventListener("click", (e) => {
  e.preventDefault();
  s1coords = section1.getBoundingClientRect();
  console.log(s1coords);

  console.log(e.target.getBoundingClientRect());

  console.log("Current scroll (X/Y)", window.pageXOffset, window.pageYOffset);

  console.log(
    "height/width viewport",
    document.documentElement.clientHeight,
    document.documentElement.clientWidth
  );
  section1.scrollIntoView({ behavior: "smooth" });
});

viewAbout.addEventListener("click", (e) => {
  e.preventDefault();
  s1coords = myAbout.getBoundingClientRect();
  myAbout.scrollIntoView({ behavior: "smooth" });
});
