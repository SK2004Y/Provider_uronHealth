"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var Heading = function (_a) {
    var title = _a.title, description = _a.description, keywords = _a.keywords;
    return (<>
      <title>{title}</title>
      <meta name="viewport" content="width=device-eidth,initial-scale=1"/>
      <meta name="description" content={description}/>
      <meta name="keywords" content={keywords}/>
    </>);
};
exports.default = Heading;
