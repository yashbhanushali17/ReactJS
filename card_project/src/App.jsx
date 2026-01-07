import React from "react";
import Card from "./components/Card";

const App = () => {
  const jobs = [
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "3 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$120,000 - $160,000",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "SDE II – Backend",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$140,000 - $195,000",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "1 day ago",
    post: "iOS Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$160,000 - $220,000",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "2 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$180,000 - $300,000",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "4 days ago",
    post: "Cloud Architect",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$170,000 - $250,000",
    location: "Mountain View, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$130,000 - $180,000",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "3 days ago",
    post: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$145,000 - $200,000",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "7 days ago",
    post: "AI Research Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$180,000 - $260,000",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/oracle.com",
    companyName: "Oracle",
    datePosted: "8 days ago",
    post: "Database Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$120,000 - $160,000",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/ibm.com",
    companyName: "IBM",
    datePosted: "5 days ago",
    post: "Cloud Security Analyst",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$95,000 - $130,000",
    location: "New York, USA"
  }
];

  return (
    //1: top div - we are making a card in which there i small image logo img in top left and save button on right for tht we have this top div.
    //2: center div - center div is for the center parts of card
    //3: bottom div - bottom div is for bottom part of card
    <div className="parent">
      {jobs.map(function(elem){
        return <Card  company={elem.companyName} logo={elem.brandLogo} date={elem.datePosted} t1={elem.tag1} t2={elem.tag2}
        posts={elem.post} payment={elem.pay} loc={elem.location}/>
      })}
    </div>
  );
};

export default App;
