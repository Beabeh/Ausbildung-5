/*Im JavaClient soll ein Button unter einem neuen Reiter angelegt werden.
Der Tab soll "Export" heißen und der Button soll "Dokument exportieren" heißen.
Der Tab soll nur sichtbar sein, wenn wir uns in der Postbox befinden
Man soll den Button nur drücken können, wenn ein Dokument ausgewählt wurde.
Wenn zwei Dokumente ausgewählt wurden, darf man den Button nicht mehr drücken können.
Wenn ein Ordner ausgewählt wurde, darf man den Button nicht mehr drücken können.

A button should be created under a new tab in the JavaClient.
The tab should be called "Export" and the button should be called "Dokument exportieren
You should only be able to press the button when a document has been selected.
If two documents have been selected, you should no longer be able to press the button.
If a folder has been selected, you should no longer be able to press the button.*/



//This function controls the visibility of the "Export" tab.It makes the tab visible only when the active view is "Intray".
function MakeItVisible() {
    if (workspace.getActiveView().getName() == "Intray") {//gets the name of the current active view in the workspace.
        return true;//If the active view's name is "Intray", the function returns true, making the "Export" tab visible.
    } else {
        return false;//Otherwise, it returns false, hiding the tab.
    }
};


// we can extend the ribbon with this function
function eloExpandRibbon() {

    var tab = ribbon.addTab(42, null, "Export"); //null? creates a new tab
    tab.setTitle("Export"); //sets the name of the tab
    tab.setVisibleCallback(MakeItVisible, this);//setVisibleCallback assigns a function (MakeItVisible) that determines whether the tab should be visible or not, based on certain conditions.
    var band = ribbon.addBand(tab.getId(), "1", "New band"); //1? creates a new band within the tab
    band.setTitle("New band"); //sets the name of the band


    //creating a button
    var button = ribbon.addButton(tab.getId(), band.getId(), "Exportieren");
    button.setTitle("Exportieren");//creates a name for button
    button.setEnabledCallback(OneDocument, this); //setEnabledCallback specifies a function (OneDocument) that will determine whether the button is enabled or disabled based on certain conditions.
    //button.setCallback(function(){log.info ("buttonclicke!");}, this); //set a callback for the button click event
    button.setCallback(archivDocument, this); //setCallback assigns the exportDocument function to be executed when the button is clicked.
};



//This function controls when the "Exportieren" button should be enabled. The button is enabled only when exactly one document is selected.

function OneDocument() {
    
    if (intray.getSelectionCount() == 1 ) //checks if exactly one document is selected
        { return true;
    } else {
        return false;
    }
};


function archivDocument () {
// Before archiving, check if the target path exists.
// If the path exists, move the document to the specified path.
//If the path does not exist, display an error message to the user    

var ArchivePath = "¶PDF Export¶Ausbildung¶zum Export";
var folderMask = 1;
//var selectedDoc = intray.getFirstSelected();//The selected element in the Postbox that needs to be exported


var selectedDocument = intray.getFirstSelected();//returns the first selected mailbox document.
var exportDirectory = archive.getElementByArcpath(ArchivePath);


if (exportDirectory) { //If the folder exists

    //archive.getElement(1).addStructure("Ausbildung Zum Export");
   var ObjekId= exportDirectory.getId();
   var archivedDocument = selectedDocument.insertIntoArchive(ObjekId, "1", "from Postbox into archive")// Insert the document into the folder
  
} else {   // If the folder does not exist
    var structElement = archive.getElement(1);// 1 is the object Id
    var exportPath = structElement.addPath(ArchivePath,folderMask);
    var exportPathId  =  exportPath.getId();//returns the object ID of the archive entry

    var archivedDocument = selectedDocument.insertIntoArchive(exportPathId, "1", "from Postbox into archive")// Insert the document into the folder

    workspace.showInfoBox("Export","The archive path did not exist and has now been created. The document will be moved automatically"); //Shows an information dialog with the specified title and text.

};


//**********************************************************************************************************
var templFlowId = "8";
var objId = archivedDocument.getId(); 
var workFlowName = "snc.ausbildung.documentExport";


var workflowStarted = tasksViews.startWorkflow(objId, workFlowName, templFlowId); // tries to start the workflow on a specific archive entry

if (workflowStarted) {
    workspace.showTasksView(); // opens the "Aufgaben" view
} else {
    workspace.showInfoBox("Workflow Error", "The workflow could not be started!"); // displays an error message if the workflow could not be started
}
 
};