//@include lib_sol.common.ix.RfUtils.js
//@include lib_sol.common.ix.ActionBase.js
//@include lib_sol.common.ix.RfUtils.js

//Declares the Registered Function (RF) entry point
function RF_snc_simple_Action(ec, args) {
  // Parse input from button (objId)
  var cfg = sol.common.ix.RfUtils.parseAndCheckParams(ec, arguments.callee.name, args, "objId");
  var wfInfo = ixConnect.ix().startWorkFlow(ec,"snc.bea.test", "Hallo Welt", cfg.objId);
  var flowId = wfInfo.flowId;
}

