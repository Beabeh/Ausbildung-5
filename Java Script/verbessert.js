log.info("Start AS Direct Rule");

var params, objId, sord, firstName, map, lastName, fullName;

try {

params = JSON.parse(EM_PARAM2); 
sord = sol.common.RepoUtils.getSord(params.objId); 
firstName = sol.common.SordUtils.getObjKeyValue(sord, "SNC_QM_NAME") || "Unknown";

map = sol.create("sol.common.SordMap", { objId: "" + params.objId });
map.read();
lastName = map.getValue ("NACHNAME") || "Unknown";

fullName = lastName + ", " + firstName;

map.setValue("FULLNAME", fullName);

map.write();

sol.common.SordUtils.setObjKeyValue(sord, "SNC_QM_FULLNAME", fullName); 

sord.kind = sol.common.RepoUtils.getColorId("red");

ixConnect.ix().checkinSord(sord, SordC.mbAll, LockC.NO);

ruleset.setStatusMessage(JSON.stringify({ passOn: true }));
} catch (e) {
  log.error("AS-Regel fehlgeschlagen: " + e.message);
  ruleset.setStatusMessage(JSON.stringify({ passOn: false }));
} finally {
  log.info("Finished AS Direct Rule");
}

