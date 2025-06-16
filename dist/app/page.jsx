"use client"; //use because clients in app folder
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var Heading_1 = require("./utils/Heading");
var Hero_1 = require("./service/home/Hero");
var Footer_1 = require("./service/home/Footer");
var Page = function () {
    return (<div className="">
      <Heading_1.default 
    // title in header
    title="UronHealth" description="Elearning is a platform for students to learn and get help from teachers" keywords="Programming ,MERN, Redux,Machine Learning"/>
 <Hero_1.default />
   


   



   <Footer_1.default />

   
    </div>);
};
exports.default = Page;
