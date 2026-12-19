import React from 'react'
import Card from './components/Card'

const App = () => {

  const jobs = [
  {
    logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/3840px-Google_Favicon_2025.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
    brandName: "Google",
    jobPostName: "Frontend Developer",
    postDate: "5 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hour",
    jobLocation: "Mumbai, India"
  },
  {
    logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
    brandName: "Microsoft",
    jobPostName: "Backend Developer",
    postDate: "2 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$90/hour",
    jobLocation: "Bangalore, India"
  },
  {
    logo: "https://thumbs.dreamstime.com/b/amazon-com-inc-american-multinational-technology-company-based-seattle-washington-which-focuses-e-commerce-cloud-204759331.jpg",
    brandName: "Amazon",
    jobPostName: "Software Engineer",
    postDate: "10 days ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$100/hour",
    jobLocation: "Hyderabad, India"
  },
  {
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH0SSDXVF0ML9MzI3DXnwptsJExdihf1BpmhKV0nwDAg&s",
    brandName: "Netflix",
    jobPostName: "UI/UX Designer",
    postDate: "3 days ago",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$85/hour",
    jobLocation: "Remote, India"
  },
  {
    logo: "https://static.vecteezy.com/system/resources/thumbnails/055/210/890/small_2x/meta-logo-square-rounded-meta-logo-meta-logo-free-download-free-png.png",
    brandName: "Meta",
    jobPostName: "React Developer",
    postDate: "7 days ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$110/hour",
    jobLocation: "Pune, India"
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/0/747.png",
    brandName: "Apple",
    jobPostName: "iOS Developer",
    postDate: "1 day ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$130/hour",
    jobLocation: "Delhi, India"
  },
  {
    logo: "https://images.vexels.com/media/users/3/140583/isolated/preview/905dd25934b7a05516389863f7cb9417-ibm-logo.png",
    brandName: "IBM",
    jobPostName: "Java Developer",
    postDate: "4 days ago",
    tag1: "Contract",
    tag2: "Junior Level",
    pay: "$75/hour",
    jobLocation: "Kolkata, India"
  },
  {
    logo: "https://static.vecteezy.com/system/resources/previews/060/100/954/non_2x/adobe-logo-free-download-adobe-logo-free-png.png",
    brandName: "Adobe",
    jobPostName: "Graphic Designer",
    postDate: "8 days ago",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$65/hour",
    jobLocation: "Chennai, India"
  },
  {
    logo: "https://static.vecteezy.com/system/resources/previews/042/148/631/non_2x/spotify-logo-spotify-social-media-icon-free-png.png",
    brandName: "Spotify",
    jobPostName: "Python Developer",
    postDate: "6 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$115/hour",
    jobLocation: "Remote, India"
  },
  {
    logo: "https://crystalpng.com/wp-content/uploads/2025/09/infosys-logo.png",
    brandName: "Infosys",
    jobPostName: "Data Analyst",
    postDate: "9 days ago",
    tag1: "Full Time",
    tag2: "Fresher",
    pay: "$50/hour",
    jobLocation: "Kolkata, India"
  }
];

  // console.log(jobs)

  return (
    <>
      <div className="parent">
          {/* <Card /> */}
          {jobs.map(function(elem){
            return <Card job={elem.jobPostName} brand={elem.brandName} logo={elem.logo} date={elem.postDate} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.jobLocation}/>
          })}
      </div>
    </>
  )
}

export default App