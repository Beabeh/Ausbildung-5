 
// in the treewalks, each result is run through twice. once on the way down & then again on the way up.
//the varibale "EM_TREE_STATE" can can be used to check whether the treewalk is on the way down (EM_TREE_STATE==0)
// or back up (EM_TREE_STATE==1)

if (EM_TREE_STATE == 1 && EM_ACT_SORD.type >= 254) {
  var destFolder = sol.common.RepoUtils.createPath(
             "ARCPATH:¶" + "Firmen" + "¶" + sol.common.SordUtils.getObjKeyValue( EM_ACT_SORD, "COMPANY")  + "¶Kunden¶" +
             sol.common.SordUtils.getObjKeyValue( EM_ACT_SORD, "CUSNAME").charAt(0).toUpperCase() + "¶" +
             sol.common.SordUtils.getObjKeyValue( EM_ACT_SORD, "CUSNAME") + "¶" + 
             sol.common.SordUtils.getObjKeyValue( EM_ACT_SORD, "SALDOCTYPE") +"¶" + 
             sol.common.SordUtils.getObjKeyValue( EM_ACT_SORD, "SALDOCDATE").slice(0, 4) + "¶" + 
             sol.common.SordUtils.getObjKeyValue( EM_ACT_SORD, "SALDOCDATE").substring(4, 6) 
        );
   sol.common.RepoUtils.moveSords([EM_ACT_SORD.id], destFolder, {});
}



/*getObjKeyValue( sord, keyName ) : String
Returns the value of an ObjKey for a field

Parameters
sord : de.elo.ix.client.Sord
keyName : String
Name of the index field

Returns
String
The field value*/



 
