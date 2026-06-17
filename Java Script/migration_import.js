importPackage(Packages.java.io);
importPackage(Packages.java.nio.file);
importClass(Packages.org.apache.commons.io.filefilter.AgeFileFilter);

//we declared different variables related to the path of files we want to import or change their places
var SourcePath =  "D:\\Migration\\Migration\\HDL_1"; //beginning of the path?

var donePath = "D:\\Migration\\Migration_Done\\HDL_1"; //end of the path
var errorPath = "D:\\Migration\\Migration_Error\\HDL_1"; //possibilities of error or wrong path?
var adminPath = "D:\\Migration\\AdminFiles"; //place of main files we need?

// here we want to save the result in this string
var adminFileDestination = "";

//the limit/number of document we want to import is one document with a data type xml? 
//(XML is a format to store data along with its structure. This feature makes it useful for many things, including transferring data, formatting documents, creating layouts)
var dataTypeForExport = "xmelo";
var docLimitForImport = 1;

//we create an if statement to check if our file & directory exists. So it returns True if the path is a valid & is a directory
var SourcePath = new File(SourcePath);						

if(SourcePath.exists() && SourcePath.isDirectory())   
{
    var docList = SourcePath.listFiles(); //using this method for listing the files?     
    var docCount = 0;
    
    //we create a for loop using try/catch blocks which are for finding errors/solutions in our codes?. First, the code in try block will excute,
    //and if everything was okay, it will continue, but if there is an error, then the catch block will execute and try to fix our errors without crashing or stopping the process. 

    for(var j = 0; j < docList.length; j++) // check for certain conditions & repeatedly execute a block of code as long as those conditions are met.
    
    {	try{		
            var dDoc = docList[j];  
            //for example here we say if our file/Document is not in Directory try ... and if we expect an error, then do ...      
            if(!dDoc.isDirectory())   //if dDoc is not a directory? do...         
            {
                try{
                    var datatype = dDoc.name.substring(dDoc.name.lastIndexOf(".")+1); // The substring() method extracts characters, between two indices (positions), from a string, and returns the substring.
                    //The lastIndexOf() method returns the index (position) of the last occurrence of a specified value in a string. 
                    //it searches the string from the end to the beginning. result is a pdf extension.
                    var fileNamewithoutExtention =  dDoc.path.substring(0,dDoc.path.lastIndexOf("."));
                }catch(e){
                    //our datatype should be/is a string
                    var datatype = "";
                    //name of the file from the path without extension?
                    var fileNamewithoutExtention =  dDoc.path; 
                }
                //no object value?
                var ImportFile = null;
                var ImportType = "";
                //our variable fileFound is set up/equivalent to false, so we wil have a Boolean & in continue we check for example if our variable is false then continue, 
                //if not do ...
                var fileFound = false; 
                
                if(datatype == dataTypeForExport){ //==comparing the values
                    //in our if statement, we declared a new variable and made it equal to our existed variable dDoc, 
                    //maybe because in the process we don't want to make a change in dDoc,
                    //but to continue with a new variable with the same Value? 
                    var metaDataDoc = dDoc;
                    //with listFiles method can we quickly create a list of the files?
                    //it returns an array of pathnames denoting the files in the directory denoted by this pathname?
                    var docListTemp = SourcePath.listFiles();
                    //in our for loop, we check the length of our array & repeats until our specified condition evaluates to false?
                    //with k<docListTemp we evaluate the condition of the variable k to see if it's smaller than length of variable docListTemp
                    for(var k =0; k<docListTemp.length;k++){
                        // we create try & catch blocks again to check the errors & expectatios
                        var tempDoc = docListTemp[k];
                        try{
                            var tempDatatype = tempDoc.name.substring(tempDoc.name.lastIndexOf(".")+1);                                           
                            var tempfileNamewithoutExtention =  tempDoc.path.substring(0,tempDoc.path.lastIndexOf("."));
                        } catch(e) {
                            var tempDatatype = "";
                            var tempfileNamewithoutExtention = tempDoc.path;
                        }
                        //we create an if statement to executes our code if a specified condition is true. 
                        //conditions are for example if the data type of our file is not equivalent/similar to data type of tempDatatype &...
                        if(fileNamewithoutExtention == tempfileNamewithoutExtention){
                            if(datatype != tempDatatype){
                                ImportFile = tempDoc;                            
                                ImportType = tempDatatype;
                                fileFound = true;
                                break;
                            }
                        }
                    }    
                    //method as.String returns our file as string in UTF-8 format ?
                    var fileString = fu.asString(metaDataDoc.path,"UTF-8"); 
                    //we have different methods here, each doing exactly like their name (such as reading type of document, reading the mask, reading the document path,... on the object in elo? and returns a string file)          
                    var docType = sncMigration.readDocType(fileString);
                    var acl = sncMigration.readACL(fileString);
                    var mask = sncMigration.readMask(fileString);
                    var eloName = sncMigration.readEloName(fileString);
                    var docPaths = sncMigration.readDocPaths(fileString);
                    var objectKeys = sncMigration.readObjectKeys(fileString);
                    //delim is delimiter that breaks the string into the aray of substrings?
                    var delim = "¶";
                    var search = "Administration";
                    var adminFiles = sncMigration.checkStringForOccurence(docPaths[0], search, delim);
                    //with checkStringForOccurance we check if a specific substring occurs in our string?
                                    
                    if(fileFound)
                    {     
                        if(!adminFiles){  // if the file found is not part of admine files, import/move the file to the archiv ?
                            try{            
                                sncMigration.importDocToArchive(docType,acl,mask,eloName,ImportType,docPaths,objectKeys,ImportFile);
                                sncMigration.moveFile(ImportFile,donePath);
                                sncMigration.moveFile(metaDataDoc,donePath);
                            }catch(e){  // e = error?
                                log.error("Migration_Import: Es ist ein Fehler aufgetreten: " + e); 
                                //log.error will show a a red x with ared highlight in the console with the massege that an error by import happend. 
                                sncMigration.moveFile(ImportFile,errorPath);
                                sncMigration.moveFile(metaDataDoc,errorPath);
                            }
                        }else{
                            sncMigration.moveFile(ImportFile,adminPath);
                            sncMigration.moveFile(metaDataDoc,adminPath);
                        }
                    }else{ 
                        if(!adminFiles){
                            try{
                                sncMigration.importStructureToArchive(docType,acl,mask,eloName,ImportType,docPaths,objectKeys);
                                // what is the different between importDocToArchive & importStructureToArchive? what 'structure' means here?
                                sncMigration.moveFile(metaDataDoc,donePath);
                            }catch(e){
                                log.error("Migration_Import: Es ist ein Fehler aufgetreten: " + e);
                                sncMigration.moveFile(metaDataDoc,errorPath);
                            }
                        }else{
                            sncMigration.moveFile(metaDataDoc,adminPath);
                        }                
                    }

                }else{ 
                    ImportFile = dDoc;

                    var docListTemp = SourcePath.listFiles(); //Temp is the temporary variable? why we use it?
                    // In the first step, temp is assigned with the value of a . Then a variable is assigned with the value of b
                    //Finally, the variable b is assigned with the value of temp (having the initial value of a )
                    for(var k =0; k<docListTemp.length;k++){
                        var tempDoc = docListTemp[k];
                        var tempDatatype = tempDoc.name.substring(tempDoc.name.lastIndexOf(".")+1);                    
                        var tempfileNamewithoutExtention =  tempDoc.path.substring(0,tempDoc.path.lastIndexOf("."));
        

                        if(fileNamewithoutExtention == tempfileNamewithoutExtention){           
                            if(datatype != tempDatatype){                                       
                                metaDataDoc = tempDoc;                            
                                ImportType = datatype;
                                fileFound = true;
                                break;          
                            }
                        }
                    }
                    
                    var fileString = fu.asString(metaDataDoc.path,"UTF-8"); 
                    
                    var docType = sncMigration.readDocType(fileString);		
                    var acl = sncMigration.readACL(fileString);		
                    var mask = sncMigration.readMask(fileString);	
                    var eloName = sncMigration.readEloName(fileString);	
                    var docPaths = sncMigration.readDocPaths(fileString);
                    var objectKeys = sncMigration.readObjectKeys(fileString);
                    
                    var delim = "¶";
                    var search = "Administration";
                    var adminFiles = sncMigration.checkStringForOccurence(docPaths[0], search, delim);             
                    
                    if(fileFound)
                    {
                        if(!adminFiles){        
                            try{             
                                sncMigration.importDocToArchive(docType,acl,mask,eloName,ImportType,docPaths,objectKeys,ImportFile);
                                sncMigration.moveFile(ImportFile,donePath);
                                sncMigration.moveFile(metaDataDoc,donePath);                      
                            }catch(e){
                                log.error("Migration_Import: Es ist ein Fehler aufgetreten: " + e);
                                sncMigration.moveFile(ImportFile,errorPath);
                                sncMigration.moveFile(metaDataDoc,errorPath);
                            }
                        }else{
                            sncMigration.moveFile(ImportFile,adminPath);
                            sncMigration.moveFile(metaDataDoc,adminPath);
                        }
                    }                                    
                }
            }
            docCount = docCount + 1;
            if (docCount == docLimitForImport) 
            {
                break;
            }  
        } catch(e) {
            log.error("Fehler beim Import: "+ e); // elo function
            
        }
    }		
}

