//  to see if the rule is triggered at all
log.info("Start AS Direct Rule");

//EM_PARAM2 is a string that ELO passes to your script when the AS rule is triggered.
//because EM_PARAM2 is just a string, you can’t access .objId directly from it. JSON.parse() turns it into an object
var params = JSON.parse(EM_PARAM2); 
// Get the document (Sord) by its object ID
var sord = sol.common.RepoUtils.getSord(params.objId); // get current document

// Use sol.common.SordUtils to get the values from the Sord object
var firstName = sol.common.SordUtils.getObjKeyValue(sord, "SNC_QM_NAME");
// Check if firstName is null or undefined
//if (!firstName) {
  //firstName = "Unknown"; // Default value if firstName is not set
//}
//creating a sord map
var map = sol.create("sol.common.SordMap", { objId: "" + params.objId });
//reading map fields
map.read();
//This retrieves the value of the IX_MAP_NACHNAMEME field from the map table.
var lastName = map.getValue ("NACHNAME");


var lastName = sol.common.SordMap(sord, "SNC_QM_LASTNAME");
var lastName =sol.create ("sol.common.SordMap" , {objId: "sordId"});
// Check if lastName is null or undefined

if (!lastName) {
lastName = "Unknown"; // Default value if lastName is not set
}
// Combine into full name
var fullName = firstName + ", " + lastName; 


map.setValue("FULLNAME", fullName);
//save the changes
map.write();

log.info("First Name: " + firstName);
log.info("Last Name: " + lastName);
log.info("Full Name: " + fullName);

sol.common.SordUtils.setObjKeyValue(sord, "SNC_QM_FULLNAME", fullName); 
if (!fullName) {
fullName = "Unknown"; 
}

// Set color to red
sord.kind = sol.common.RepoUtils.getColorId("red");

// writes changes you made to a Sord back into the repository
ixConnect.ix().checkinSord(sord, SordC.mbAll, LockC.NO);

log.info("Full Name field updated to: " + fullName);

/*try {
  // Success logic
  if (firstName !== "Unknown" && lastName !== "Unknown") {
    ruleset.setStatusMessage(JSON.stringify({
      message: "AS Direct Rule executed successfully",
      passOn: true
    }));
  } else {
    // Failure logic for missing names
    log.warn("Daten inkorrekt. Es fehlt der Vorname oder Nachname!");
    ruleset.setStatusMessage(JSON.stringify({
      message: "AS Direct Rule failed: Missing first or last name",
      passOn: false
    }));
  }
} catch (e) {
  // Catch any unexpected errors
  log.error("An unexpected error occurred: " + e.message);
  ruleset.setStatusMessage(JSON.stringify({
    message: "AS Direct Rule failed due to an unexpected error",
    passOn: false
  }));
}*/

// Final if-else clause
/*if (firstName !== "Unknown" && lastName !== "Unknown") {
  // Success logic
  ruleset.setStatusMessage(JSON.stringify({
    message: "AS Direct Rule executed successfully",
    passOn: true
  }));
} else {
  // Failure logic
  log.warn("Daten inkorrekt. Es fehlt der Vorname oder Nachname!");
  ruleset.setStatusMessage(JSON.stringify({
    message: "AS Direct Rule failed: Missing first or last name",
    passOn: false
  }));
}*/

// Log completion
log.info("Finished AS Direct Rule");
