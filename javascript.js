const carddetails = [
  {
    id: 1,
    img: "./assets/coursecardimg/feedback.png",
    textbtn: "Modules",
    heading: "Volunteering_Impact Feedback",
  },
  {
    id: 2,
    img: "./assets/coursecardimg/aptitude.png",
     textbtn: "Modules",
    heading: "Aptitude Prep",
  },
  {
    id: 3,
    img: "./assets/coursecardimg/linkdin.png",
    textbtn: "Modules",
    heading: "Linkedin",
  },
  {
    id: 4,
    img: "./assets/coursecardimg/aptitude.png",
    textbtn: "Modules",
    heading: "Pre Impact Assessment",
  },
  {
    id: 5,
    img: "./assets/coursecardimg/aptitude.png",
    textbtn: "Basic Modules",
    heading: "Mid Impact Assessment",
  },
  {
    id: 6,
    img: "./assets/coursecardimg/aptitude.png",
    textbtn: "Basic Modules",
    heading: "End Impact Assessment",
  },
  {
    id: 7,
    img: "./assets/coursecardimg/react.png",
    textbtn: "Modules",
    heading: "React Module (WDR1_RT)",
  },
  {
    id: 8,
    img: "./assets/coursecardimg/web_development.png",
    textbtn: "Domain Modules",
    heading: "Web Development(WDR_WD)",
  },
  {
    id: 9,
    img: "./assets/coursecardimg/web_development.png",
    textbtn: "Domain Modules",
    heading: "Project (WDR_Proj)",
  },

  {
    id: 10,
    img: "./assets/coursecardimg/sql.png",
    textbtn: "Domain Modules",
    heading: "SQL+MySQL(SQL_MySQL_WDR)",
  },
  {
    id: 11,
    img: "./assets/coursecardimg/react.png",
    textbtn: "Modules",
    heading: "React (WDR_RT)",
  },
  {
    id: 12,
    img: "./assets/coursecardimg/aptitude.png",
    textbtn: "Domain Modules",
    heading: "WDR1 MCQ",
  },
];

// select card
const heading = document.getElementById("cardcontainer");

console.log("check heading", heading);

(() => {
  carddetails.map((data, index) => {
    heading.innerHTML += (`
      <div class="card">
        <div class="subcard">
          <div class="cardimgdiv">
            
            <img src="${data.img}" alt="${data.heading}" />

          </div>
          <div class="carddetails">
            <button class="textbtn">${data.textbtn ||"N/A"}</button>
            <h4>
              <a style="list-style: none ; text-overflow: ellipsis;" href="#">
               ${data.heading}
              </a>
            </h4>
          </div>
        </div>
        <button class="accessbtn">Access</button>
      </div>`
    );
  });
})();
