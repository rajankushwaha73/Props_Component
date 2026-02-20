import { useState } from 'react'
import './App.css';
import {Bookmark} from 'lucide-react';
import './index.css'
import Card2 from "./Component/Card2";

export default function App() {
  const jobs = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/250px-Google_%22G%22_logo.svg.png",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$85/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://clipart-library.com/images/6iy5k7njT.jpg",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTZe2_cwIfo0yLvg5c9kvfNH7QhekWrjSuSA&s",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAclBMVEX///8AfvcAe/cAdfcAePcAcvYAcPbt8/7y9/72+f/q8f7v9f77/f/l7v7e6f3Z5v21zvzE1/wAbfYthfiZvfrJ2vyLtfqoxvt+rPmvyPtgnPlqnfhZlPhqofm70vwkgfdFkPg9i/jS4P2LsPkAZ/Z1qPonAhhGAAAFGklEQVR4nO2aW5OiOhCApZOgOCIiXpABBVz+/19cL6STQOI4Gzx1Hvp72KotWtJ0On3LzGYEQRAEQRAEQRAEQRAEQRAEQRDE/5l4fyiB86DpTkn0Qi6K2zTdt+uvz6uU5FnIIbgBXPDyuHLIfe2KS3gH6nz/YZWKkAcawMRxYZGLc/HU/C4DDDavTOrJEQyVHrB6PZI7XdhQKPmQSvNSjFS6W0LsTLlFEY6FwsNHdFqWYzM9MRf8aqxyYf6BLVwzl05BIAq1YAtgF2KNzfu8iBvHWs8FO6nVGnUCzgTjXP2MfU+sVZSZdhqag5VPuQQfiPp6TtrztRQwFJqKTj9OnPEsu/2jKyauD90vIM106oPmIlXfMzwSfuy0c8eywyMIzI/GabxrtZB7zAp9pw6oFdtMp9NSO+O8wrgUnfRdFOdZxaWLmYH+JO0M3JUBfs2q1LzV2IG41rY163rLsevwDRtpK15NpdSGOXS67eG3OgAy3PNi/IqdfAWfKBGulOuIUVxeFYOMEkBp26KqF4NsGqXwKwP+PV5vXprRAWBpe0mcAbreBMSZcnLbekszZrHU/pqNkIacIt0oQ7GjVWCvx1XuTLwyXAiH1r8Cl3R+41GLVxfne1LpVbW/Tmdc0bUxs1mhbMVjl1BUyMjqFHmbChNs45SZq2wNhTM8yhDKvZPN+iKXe3FsIu0EipNTLJRu4FstnAQaau4UOuixCpztC2ahcQH9O2ppA/exmrVG+cs7l9xepiHf/cP1hLP0X9Rm+GStQzBupjl/KW6M+6zng0TjziTy0DC/WgFLIebcvXbU43CXr8s4zF22fIvVN1a3rvd8yXCgFaLgiETrbS/q5VRLDECZK+LJk8cr5VrM5et/etncR6kES8bK4QZ7eRIucaJM5aqa+lLBL1KlcknXt+HJu/tcpdKkI673EtBYy5s3UQWjo+KXXQ7A7T+Rcvmt3dfR033CZ46Hz+7nrVT62aaoKifIrBski6rQZ96BOS20Vi3YUsGzH4iUr/NR83BHxvTQp1LHbLy1Psact+3PZrpFU1kTXCsLPZ/+D7cDbE8xbKrIqvl6bflF0n+lo4Z9D1UiWB6qnKcOU4uWssb1aZWqLQ+v8mmoVVqqigEY1zrrvgnxqhNeKYX9gvEwgldx/dNKYc4LwAgXWjvNR0X9p5XqMISZwV4bPEAzDCSTKKW+evhk4xykJKoOHXX5ifwQdyH/MxkGz8GDtYqSo37iqs08Bomg7R959e7YXzEzLyyUQ43HC0vV50NjPj1PkWZUQjY2YtWp2Zylx9moxDxwOJlLwSchY7UEtTEvRLexR0G9YzY2Cjt3d7v2M6oV1Wt0FSAdg7kEf2ZWKWfZjjq7sHdQNboalkQ57g5YZ0M3juoEagUd5iXPxv2oTRbz+CtaxJtA25t3Rh4AvVcv8B7Fs0Ve6XNhXhflRWuoXlwCxVp/CpDvl8v1Du9svEeMO2NMYAztbANXJNW7QeCMaXcBXtXUnVjzWROwV7yS63BAq/3Qp214cB5f3r2jk5oHj5ji2qGzXz3+GP8W9nu/gE8ytL5abMVfTKskUWmzFVy8N+9Btx3e9Yn6nYv9uUUr2E51m5xmQleLXd4tsQ9seC/Y+E7xFPPNRXB+iwjAb6f78P6L97fPUUUfF9W0fzqxPF67qqrywy/7yH3XCHELUyxkZT6NO5msVv8yglsm5+Nut0uT/+APTAiCIAiCIAiCIAiCIAiCIAiCIIjf8Re90zkkv+9J+QAAAABJRU5ErkJggg==",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$80/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    companyName: "Netflix",
    datePosted: "10 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Los Angeles, USA"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/027/127/493/small/microsoft-logo-microsoft-icon-transparent-free-png.png",
    companyName: "Microsoft",
    datePosted: "4 weeks ago",
    post: "Cloud Solutions Architect",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$105/hr",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://fabrikbrands.com/wp-content/uploads/Adobe-Logo-History-6.png",
    companyName: "Adobe",
    datePosted: "6 days ago",
    post: "Product Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$78/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://www.freepnglogos.com/uploads/tesla-logo-png-silver-10.png",
    companyName: "Tesla",
    datePosted: "8 weeks ago",
    post: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlUlsZ4o4t-LmXuUQZ4pTDGtfHgQ6mV4xPIA&s",
    companyName: "NVIDIA",
    datePosted: "12 days ago",
    post: "AI Research Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$115/hr",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://images.icon-icons.com/2407/PNG/512/uber_icon_146079.png",
    companyName: "Uber",
    datePosted: "9 days ago",
    post: "Data Scientist",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$90/hr",
    location: "Delhi, India"
  }
];
console.log(jobs);
  return (
    <div className='parent'>
      {jobs.map(function(ele,idx){
        return  <div key={idx}>
         <Card2 companyName={ele.companyName} post={ele.post} datePosted={ele.datePosted} pay={ele.pay}
        location={ele.location} tag1={ele.tag1} tag2={ele.tag2} brandLogo={ele.brandLogo}/>
        </div>
      })}
      
    </div>
    
  )
}


