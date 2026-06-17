
//this Script is for exporting all files from ELO into a structure identical to that in ELO

/*Setup:
* To use, create a new time-controlled AS rule with index search = TREEWALK and the desired directory.
* Settings for the export can be made using the following variables:
*
* There are the following states: 
* > init - receives a document if it has been selected for processing
* > done - receives a document if it has been exported
* > error - receives a document if an error occurred during processing
* > deleted - receives a FOLDER! if it is empty and has been removed. 
*
* Folders are removed so that the treewalk does not have to go through all the structures each time. After processing, everything must be restored.*/


var exportDir = "D:\\Mail-Export";//directory where files will be exported which is in drive D, Mail-Export?
var conn = 4; //connection ID for the database? a unique integer identifier that is assigned to each connection maintained within the Directory Server.
//A connection here refers to a session or link established between a client and the Directory Server.
//A Directory Server is a type of server that stores, organizes, and provides access to directory information.
//This can include information about users, devices, services, etc. Common examples include LDAP servers.
var exportTable = "[ELOMailExportLogs].[dbo].[eloExportLog]";// [] hereist not for array, it's just string. database table for export logs?/ a variable exportTable and assigns it the value "[ELOMailExportLogs].[dbo].[eloExportLog]"
//dbo stands for database owner,a schema in SQL Server. Schemas are a way to logically group database objects such as tables. 
//The dbo schema is a default schema for database objects owned by the database owner.
var deleteExported = true;//shows if exported files should be deleted?
//The table eloExportLog is where the export logs are stored.
//Export logs are records that track the details of data or files exported from a system,including information like export date, time, user, and status.
//They help in monitoring and auditing export activities.
var test = ["test"];

//
log.error("MailExport - Processed Sord Id: " + Sord.id + " from Structure: " + Sord.refPaths[0]);//event log. what happens. (cancatination)
//refPaths is Archive paths to this Sord. The first path, refPaths[0], contains the path to the original Sord?
//The other paths contain references to this Sord?
//It logs the ID of the processed document (Sord.id) and the structure it comes from (Sord.refPaths[0]).
if(EM_TREE_STATE == 1){//During treewalks, each result is run through twice.
    //Once on the way down and then again on the way up.
    //The variable "EM_TREE_STATE" can be used to check whether the treewalk is on the way down (EM_TREE_STATE==0) or back up (EM_TREE_STATE==1).
    if(Sord.type >= 254){//checks if the object is a document
        //get File
        var editInfo = ixConnect.ix().checkoutDoc(Sord.id, null, EditInfoC.mbSordDoc, LockC.NO);//checking out the document. "ix" to get Indexserver API object.  
        //Indexserver API object is an interface in ELO that provides methods for interacting with and managing documents, folders, and their metadata within the server.
        //Check if File is exported
        //.mbSordDoc: Sord object with SordC.mbAll, document versions, signatures.

        if (checkDocStaus(editInfo.sord.id)) {//chekcs if the document has already been processed. 
        setDocStatus(editInfo.sord.id,"init","","file");//if not processed, it sets the document stauts to 'init' & exports the file
            try {//a try statement, meaning if any errors occur, it will be caught and handled.
                //create Download File
                var url = editInfo.document.docs[0].url;//get the URL of the document to be downloaded (Uniform Resource Locator)
                var ext = "." + editInfo.document.docs[0].ext;//extension of the document to be downloaded
                var name = fu.clearSpecialChars(editInfo.sord.name);//name is filtered by removing special characters to ensure a valid filename
                var exportFileName = name + "_" + editInfo.sord.id + ext ;// constructs the filename using the filtered name and document ID.
                //Why does name show it's deprecated?
                var sordPath = editInfo.sord.refPaths[0].toString();//the document path as an string.
                //The toString() method is used when an object needs to be displayed as a text (like in HTML), or when an object needs to be used as a string.
                var exportFileStructure = prepareExportPath(sordPath);

                var exportFile = new File(exportDir + exportFileStructure +"\\"+ exportFileName);// create a new file that has expoert directory, the structure of the file to be exported,
                // "\\" & name of the file to be exported.
                var newDir  = new File(exportDir + exportFileStructure );//create a new directory
                if(!newDir.exists())//If the new directory does not exist, it is created with newDir.mkdirs().
                    newDir.mkdirs(); //.mkdirs creates the path inclusive this directory.

                //Export File
                ixConnect.download(url, exportFile);//The document is then downloaded
                setDocStatus(editInfo.sord.id,"done",exportFileStructure +"\\"+ exportFileName, "file");//The document status is updated to done if successfully downloaded.

                //If exported, delete file
                if(deleteExported){//If deleteExported is true = it happened, the document is deleted 
                    deleteExportedDocs(Sord);
                }
            } catch (error) {//if not, show the error & update the document status to "error".
                setDocStatus(editInfo.sord.id,"error",error, "file");
            }
        }else{
            if(deleteExported){
                deleteExportedDocs(Sord);
            }
        }
    }else{
        if(deleteExported){//If the item is not a document (i.e., a folder), it sets the status to deleted and deletes the folder if deleteExported is true.
            setDocStatus( Sord.id, "deleted", Sord.name ,"folder");
            deleteExportedDocs(Sord);
        }
    }
}

/**
 * check Status for document, if its already processed
 */
function checkDocStaus(sordId) { //This function checks the status of the document in the database to see if it has already been processed.
  var qry = "SELECT status FROM " + exportTable + " WHERE sordId='" + sordId + "'";// the document status in the database. 
  var result = db.getLine(conn, qry); //.getLine reads a string or a line from an input stream/get multiple characters from a user's input. it takes connection ID & query databse?
  if (result.status == "done") return false; //if the status of the docuemnt to be exported here is "done", return false, otherwise true.
  else return true; 
}

/**
 * 
 * Export Status: init, error, done
 */
function setDocStatus(sordId, status, fileName, type) {//This function updates the document status in the database. 
  var qry = " IF EXISTS ( Select status from " + exportTable + " where sordId='" + sordId + "' ) " + 
                " UPDATE " + exportTable + " " + 
                " SET status = '" + status + "'," +
                " filename = '" + fileName + "'" +
                " WHERE sordId = '" + sordId + "'" +
            " ELSE " +
                " INSERT INTO " + exportTable + " VALUES ('"+ sordId +"','"+ status +"','"+ fileName +"','','"+ type +"')";//It inserts a new record if one does not already exist, or updates the existing record.
  var result = db.doUpdate(conn, qry);//updates the current record 
}


function deleteExportedDocs(sord){//This function deletes the document. 
    var delOption =  new DeleteOptions();
    delOption.deleteFinally = false;//does not permanently delete the folder (deleteFinally = false).
    delOption.folderMustBeEmpty = true;//It specifies that the folder must be empty 
    ixConnect.ix().deleteSord(sord.parentId, sord.id, LockC.FORCE, delOption);//delteSord deletes an archive entry and all child entries or deletes a relation (logical copy).
    //parentId is ID or GUID of the parent entry in the archive hierarchy. May be null.
    //deleteOptions - e.g. delete finally, delete until a given date. If null, the object will be delete logically.
    //deleteSord returns true, when all traversed SORDs have been deleted successfully. false, when at least one removal failed.
}


function prepareExportPath(exportPath){ //This function prepares the export path by splitting the path on ¶, cleaning it up, and replacing ¶ with backslashes to form a valid file path.
    var pathParts = exportPath.split("¶"); //".split" splits the string into an array of substrings based on a given pattern. The exportPath string is first split into an array pathParts using the split method.
    var clearedPath = "";
    for(var i=0; i < pathParts.length;i++){ //A for loop is initialized to iterate over each element in the pathPart.
        clearedPath += (i > 0 ? "¶" : "") + pathParts[i].trim().replaceAll("/", "_"); 
        //returns a new string with all matches of a pattern replaced by a replacement .
        //clearedPath is a string that is being constructed during each iteration of the loop.
        //(i > 0 ? "¶" : "") is a ternary operator (a compact if-else statement). checks if "i" is greater than 0.
        //If "i" is greater than 0, it appends the separator "¶" to clearedPath.If i is 0, it appends an empty string "" (i.e., no separator).
        //This ensures that the separator "¶" is added between path segments but not at the beginning of the clearedPath.
        //pathParts[i] accesses the i-th element of the pathParts array. .trim() removes any leading and trailing whitespace from the current path part.
        //.replaceAll("/", "_") replaces all occurrences of the forward slash / with an underscore _.
        //This ensures that any forward slashes in the path parts are replaced with underscores, making the path suitable for use in a file system where / might be an invalid character or have a different meaning.
        // trim method removes whitespace characters from the beginning and end of a string.
        //replaceAll method searches a string for a value or a regular expression & returns a new string with all values replaced. 
    }   
    
    return clearedPath.replace(/¶/g,"\\"); //replace()returns a new string with one, some, or all matches of a pattern replaced by a replacement 
}
