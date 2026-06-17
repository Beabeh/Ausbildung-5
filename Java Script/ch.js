
var params = JSON.parse(EM_PARAM2),
  sord,
  firstName,
  lastName,
  fullName;
 
try {
  sord = sol.common.RepoUtils.getSord(params.objId);
 
  firstName = sol.common.SordUtils.getObjKeyValue(sord, "SNC_QM_NAME");
  lastName = sol.common.SordUtils.getObjKeyValue(sord, "SNC_QM_NAME");
 
  if (firstName && lastName) {
    fullName = lastName + ", " + firstName;
    sol.common.SordUtils.setObjKeyValue(sord, "SNC_QM_NAME", fullName);
  } else {
    log.warn("Daten inkorrekt. Es fehlt der Vorname oder Nachname!");
    ruleset.setStatusMessage(JSON.stringify({ passOn: false }));
  }
 
  sol.common.IxUtils.execute("RF_sol_function_ChangeColor", {
    objId: sord.id,
    color: "red",
  });
 
  ixConnect.ix().checkinSord(sord, SordC.mbAll, LockC.NO);
 
  ruleset.setStatusMessage(JSON.stringify({ passOn: true }));
} catch (e) {
  log.error("SNC ERROR! : " + e);
  ruleset.setStatusMessage(JSON.stringify({ passOn: false }));
}