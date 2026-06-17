
//in the treewalks, each result is run through twice. once on the way down & then again on the way up.
//the varibale "EM_TREE_STATE" can be used to check whether the treewalk is on the way down (EM_TREE_STATE==0)
// or back up (EM_TREE_STATE==1)

if (EM_TREE_STATE == 1 && EM_ACT_SORD.type >= 254) {
     var destFolder = sol.common.RepoUtils.createPath(
          "ARCPATH:¶" + "Firmen" + "¶" + sol.common.SordUtils.getObjKeyValue(EM_ACT_SORD, "COMPANY") + "¶Kunden¶" +
          sol.common.SordUtils.getObjKeyValue(EM_ACT_SORD, "CUSNAME").charAt(0).toUpperCase() + "¶" +
          sol.common.SordUtils.getObjKeyValue(EM_ACT_SORD, "CUSNAME") + "¶" +
          sol.common.SordUtils.getObjKeyValue(EM_ACT_SORD, "SALDOCTYPE") + "¶" +
          sol.common.SordUtils.getObjKeyValue(EM_ACT_SORD, "SALDOCDATE").slice(0, 4) + "¶" +
          sol.common.SordUtils.getObjKeyValue(EM_ACT_SORD, "SALDOCDATE").substring(4, 6)
     );
     sol.common.RepoUtils.moveSords([EM_ACT_SORD.id], destFolder, {});//moves the specified SORDs to the destination folder.
     //[EM_ACT_SORD.id]: An array containing the ID of the active SORD.
     //moveSords( objIds, dstFolderId, params )
}
//sol.common.RepoUtils.moveSords([TestOrdner.id], "Export", {});

/*example:
COMPANY: "ECompany"
CUSNAME: "Unicorn"
SALDOCTYPE: "Invoice"
SALDOCDATE: "20240520"

The path would be: "ARCPATH:¶Firmen¶ECompany¶Kunden¶S¶Unicorn¶Invoice¶2024¶05"*/


//Exporting PDF to Local Directory

if (EM_TREE_STATE == 1 && EM_ACT_SORD.type >= 254) {
     var targetPath = "C:\\Users\\bjanott\\OneDrive - SIEVERS-GROUP\\Desktop\\Export\\";//Directory path where the exported files will be saved.                             
     var editInfo = ixConnect.ix().checkoutDoc(EM_ACT_SORD.id, null, EditInfoC.mbSordDoc, LockC.NO);//Checks out the document & retrieves the document information (editInfo) based on sordIdbased on its sord ID.
     var url = editInfo.document.docs[0].url;// URL of the document file.
     var ext = "." + editInfo.document.docs[0].ext;// File extension of the document, .ext
     var fileName = fu.clearSpecialChars(editInfo.sord.name);//Clears special characters from the document name

     var temp = File.createTempFile(fileName, ext);
     ixConnect.download(url, temp);//downloads the document from the specified url to the temporary file (temp).
     var targetFile = temp;//targetFile is assigned the temporary file (temp).

     log.error(targetPath + fileName + ext);
     var destFile = new File(targetPath + fileName + ext);//Creates a new file path using the the targetPath, GUID & original file extension.
     targetFile.renameTo(destFile);//Renames the temporary file to the destination file. 

     function prepareExportPath(targetPath) { //This function prepares the export path by splitting the path on ¶, cleaning it up, and replacing ¶ with backslashes to form a valid file path.
          var pathParts = targetPath.split("¶"); //".split" splits the string into an array of substrings based on a given pattern. The exportPath string is first split into an array pathParts using the split method.
          var clearedPath = "";
          for (var i = 0; i < pathParts.length; i++) { //A for loop is initialized to iterate over each element in the pathPart.
               clearedPath += (i > 0 ? "¶" : "") + pathParts[i].trim().replaceAll("/", "_");
          }
          return clearedPath.replace(/¶/g, "\\"); //replace()returns a new string with one, some, or all matches of a pattern replaced by a replacement 
     }

     var exportFileName = fileName + "_" + editInfo.sord.id + ext;
     var sordPath = editInfo.sord.refPaths[0].toString();//the document path as an string. 
     var exportFileStructure = prepareExportPath(sordPath);
}

/*starting situation : making tree-walk structure, goes through Archive & exports the pdf file to a folder named "Export" in the local computer.

current task: modify the script so that exported document is saved in a dynamic folder. It should read from Sord the path of the docuemnts 
& creates a new folder for each path, in the Export folder. Whole path should be reconstructed.*/
var exportFileName = fileName + "_" + editInfo.sord.id + ext;
var sordPath = editInfo.sord.refPaths[0].toString();//the document path as an string.
//The toString() method is used when an object needs to be displayed as a text (like in HTML), or when an object needs to be used as a string.
var exportFileStructure = prepareExportPath(sordPath);
var exportFile = new File(targetPath + exportFileStructure + "\\" + exportFileName);// create a new file that has export directory, the structure of the file to be exported,
// "\\" & name of the file to be exported.
var newDirectory = new File(targetPath + exportFileStructure);//create a new directory

if (!newDirectory.exists())//If the new directory does not exist, it is created with newDir.mkdirs().
     newDirectory.mkdirs(); //.mkdirs creates the path inclusive this directory./mkdirs makes a new directory.

    
/*after: Extend the export with the following function:
The documents that were exported from ELO should be moved to a new directory "DONE" in ELO after the export.
"DONE" must be outside your Treewalk process folder so that the document is only exported once and not again after the code has been executed.*/







