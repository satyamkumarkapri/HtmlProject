function openSection(num){
  document.getElementById("sidebar").style.display="none";
  document.getElementById("content").style.display="none";
  document.querySelectorAll(".section").forEach(sec=>sec.style.display="none");
  document.getElementById(`section${num}`).style.display="flex";
}

function goBack(){
  document.getElementById("sidebar").style.display="block";
  document.getElementById("content").style.display="block";
  document.querySelectorAll(".section").forEach(sec=>sec.style.display="none");
}

function openSlide(tab) {
  const slides = {
    "Personal Portfolio Introduction Page": {
      description: "This page serves as the digital introduction to an individual’s professional and personal profile. It is designed to provide visitors with a clear and engaging overview of the person, highlighting their background, skills, interests, and online presence.",
      link:""
    

    },
    "Style Form for Event Registration": {
      description: "This form is a visually appealing and user-friendly interface designed for participants to register for events efficiently. It combines functionality with modern design to ensure a smooth and engaging user experience.",
      link: ""
    },
    "Group Project Team Work": {
      description: "A course description is a summary of what a course is about, including its key topics, learning objectives, and the skills students will gain.",
      link: ""
    },
    "Responsive Product Gallery": {
      description: "A responsive product gallery is a visual display of product images that automatically adjusts to fit any screen size, from desktops to mobile devices",
      link: ""
    },
    "Travel Blog":{
      description: "A travel blog description should clearly define the blog's focus and target audience, highlighting a unique perspective or niche, such as budget travel, solo adventures, or food experiences",
      link: ""
    },
    "Conditional Greetings with CSS Transitions and Animations":{
      link:""
    },
    "Themed Layout with SCSS and Custom Properties":{
    link:""
    },
    "Dynamic Book List with Bootstrap Layouts":{
     link: ""
    },
    "Navigation and Footer with Media Queries":{
      description:"",
      link:""
    },
    "Object-Oriented Poduct Display with SCSS":{
     description:"",
     link:""  
    },
    "Async API Calls and Layout Adjustments":{
     description:"",
     link:""
  },
  "Storage,Fetch,and Error Handling":{
    descriptiom:"",
    link:""
  },
  "Weather Dashboard with API and Modules":{
    description:"",
    link:""
  },
    
  };

  // Get slide data or default if not defined
  const data = slides[tab] || {
    description: "Information about this section will be available soon.",
    link: "#"
  };

  // Fill content
  document.getElementById("slide-title").innerText = tab;
  document.getElementById("slide-description").innerText = data.description;
  const linkElement = document.getElementById("slide-link");
  linkElement.href = data.link;
  linkElement.innerText = "Visit Page";

  document.getElementById("slide-view").classList.add("active");
}

function closeSlide(){
  document.getElementById("slide-view").classList.remove("active");
}

/* Simple modals for sign-in/up if you later add them */
function openModal(type){alert(`${type.toUpperCase()} form coming soon!`);}

