

if (EM_TREE_STATE == 1 && EM_ACT_SORD.type >= 254) {

    var targetPath = "C:\\Users\\bjanott\\OneDrive - SIEVERS-GROUP\\Desktop\\Export\\"; //Directory path where the exported files will be saved.                             
    var editInfo = ixConnect.ix().checkoutDoc(EM_ACT_SORD.id, null, EditInfoC.mbSordDoc, LockC.NO);//Checks out the document & retrieves the document information (editInfo) based on sordIdbased on its sord ID.
    var url = editInfo.document.docs[0].url;// URL of the document file.
    var ext = "." + editInfo.document.docs[0].ext;// File extension of the document, .ext
    var fileName = fu.clearSpecialChars(editInfo.sord.name);//Clears special characters from the document name

    //creating a temporary file & download
    var temp = File.createTempFile(fileName, ext);//file object, not yet a real file
    ixConnect.download(url, temp);//downloads the document from the specified url to the temporary file (temp).now we have a complete file.

    //getting the sord path
    var sordPath = editInfo.sord.refPaths[0].toString();//the document path as an string. 
    var exportFileStructure = prepareExportPath(sordPath);

    log.error(targetPath + fileName + ext);

    //creating a new directory
    var newDirectory = new File(targetPath + exportFileStructure);//create a new directory

    if (!newDirectory.exists()) {//If the new directory does not exist, it is created with newDir.mkdirs().
        newDirectory.mkdirs(); //.mkdirs creates the path inclusive this directory./mkdirs makes a new directory.
    }


    //defining the destination file path & rename the temporary file
    var exportFileName = fileName + "_" + editInfo.sord.name + ext;
    var destFile = new File(newDirectory + "\\" + exportFileName);//Creates a new file path using the the targetPath, GUID & original file extension.
    var targetFile = temp;//targetFile is assigned the temporary file (temp). it is not necessary because the contents is alike.


    if (targetFile.renameTo(destFile)) {// Check if the file was successfully renamed
        var copyInfo = new CopyInfo();
        ixConnect.ix().copySord("3475", editInfo.sord.id , copyInfo , CopySordC.MOVE );
        //ixConnect.ix().copySord is a function to copy a document (SORD) from one location to another within the ELO repository.
        //3475" is the newParentId, representing the ID of the new parent folder (the "DONE" directory) where the document should be moved.
        //"3474" is the objId, representing the ID of the document (SORD) that needs to be moved.
        //copyInfo: newCopyInfo: This parameter is supposed to be an instance of the CopyInfo class. 
        //copySordZ: mbSordDoc.MOVE: This parameter specifies what parts of the document metadata should be included in the operation. 
        
    } else { //if renaming/export fails
        throw Error("failed to export the document");
    }
        //When you create an object, you are creating an instance of a class, therefore "instantiating" a class.

        //A class is a blueprint for creating objects with specific properties and methods
        /*class Car {  
            constructor(name, year) {   //constructor is a special method for creating & initializing an object created with the class.
                this.name = name;
                this.year = year;
            }
            age() {   //a method defined inside the Car class.
                const date = new Date();    //creates a new Date object representing the current date and time.
                return date.getFullYear() - this.year;
            }*/
}  

        //Instantiation    
        //const myCar = new Car ("Fiat" , 2023);     //new Car("Fiat", 2023) creates a new instance of the Car class. The new instance myCar has the properties name set to "Fiat" and year set to 2023
        //"this car is" + myCar.age()+ " years old.") //calls the age method on the myCar instance.

        //sol.common.RepoUtils.moveSords (3474, 3475, -1 , true); //moveSords( objIds, dstFolderId, params )
        //ixConnect.ix().moveSord(sord.parentId, sord.id, LockC.NO);
   

/*starting situation : making tree-walk structure, goes through Archive & exports the pdf file to a folder named "Export" in the local computer.

current task: modify the script so that exported document is saved in a dynamic folder. It should read from Sord the path of the docuemnts 
& creates a new folder for each path, in the Export folder. Whole path should be reconstructed.*/

//The toString() method is used when an object needs to be displayed as a text (like in HTML), or when an object needs to be used as a string.

function prepareExportPath(path) { //This function prepares the export path by splitting the path on ¶, cleaning it up, and replacing ¶ with backslashes to form a valid file path.
    var pathParts = path.split("¶"); //".split" splits the string into an array of substrings based on a given pattern. The exportPath string is first split into an array pathParts using the split method.
    var clearedPath = "";

    for (var i = 0; i < pathParts.length; i++) { //A for loop is initialized to iterate over each element in the pathPart.
        clearedPath += (i > 0 ? "¶" : "") + pathParts[i].trim().replaceAll("/", "_");//? : is short form of if clause
    }
    return clearedPath.replace(/¶/g, "\\"); //replace()returns a new string with one, some, or all matches of a pattern replaced by a replacement 
}

/*after: Extend the export with the following function:
The documents that were exported from ELO should be moved to a new directory "DONE" in ELO after the export.
"DONE" must be outside your Treewalk process folder so that the document is only exported once and not again after the code has been executed.*/

/*function moveDocToDoneFolder (sordId) {
    var donePath = "ARCPATH:/BEA/PDF Export/Done"; // Define the path to the "DONE" directory in ELO
    
}*/
