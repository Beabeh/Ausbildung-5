

/*we want to add a new Button in a new Tab. Tab is called 'Export' & Button 'Dokument exportieren'.

The tab only be visible when we are in the Postbox.
only be able to press the button when a document has been selected.
If two documents have been selected, you should no longer be able to press the button.
Once a folder has been selected, you should no longer be able to press the button.*/


//we declare variables we need
//var button, tab , ribbon;

// we can extend the ribbon with this function/event
function eloExpandRibbon(){

    var tab = ribbon.addTab(36, null, "Export");
    tab.setTitle("Export");
    //tab.setVisibleCallback(atleastOneFolder, this);    
    
    //we create a new band here. Positions between 21 & 29 are between New & View
    var band = ribbon.addBand(tab.getId() + "", "1", "New band");
    band.setTitle("New band"); 

    //we want to create a button using this call with parameters 'Export' & 'Dokument Eportieren'
    var button = ribbon.addButton(tab.getId() + "", band.getId() + "", "Exportieren");
    //var button = ribbon.addButton(Export, Export ,"Dokument Exportieren");
    
    //this sets the text displayed on the ribbon    
    button.setTitle("Dokument Exportieren");


    
 //we create a new function that our button works when we choose one document
  function EinDocument (selectedItem) {

    if (selectedItem.length == 1) {
       return true; 
    }
    else {  
        return false;
    } 
    }

function oneDoc(){
return workspace.getSelectionCount() == 1;
}
  
    //This function from workspace specifies that the button can only be clicked if user has selected only one document.
    //workspace.setScriptButtonEnabled("Dokument Exportieren".fctNr - nr?, true, false,
        //false, false, false, false);


    /*we need to store the action too and enable the button to do its job, so we use this:
    button.setCallback(function(){ 
    log.info("button clicked!"); }, this);  

    //button.setEnabledCallback(allFolders, this); 

    //To ensure that the button can only be activated in certain situations, we can integrate a special function:
    button.setEnabledCallback(function(selectedItems){
        return selectedItems.size() > 0;
    }, this);*/

    //make a new function because we want to see the Tab only when we are in Postox.
    function ShowPostbox () {

    if (workspace.getActiveView().getName() = "Intray") {
            return true;
    } else {
            return false;
      }
      //return workspace.getActiveView().getName() = "Intray";
        }
    }
    
//Final Elo version
// /*we want to add a new Button in a new Tab. Tab is called 'Export' & Button 'Dokument exportieren'.

// The tab only be visible when we are in the Postbox.
// only be able to press the button when a document has been selected.
// If two documents have been selected, you should no longer be able to press the button.
// Once a folder has been selected, you should no longer be able to press the button.*/


// we can extend the ribbon with this function/event
function eloExpandRibbon() {

     var tab = ribbon.addTab(36, null, "Export");
         tab.setTitle("Export");
            //tab.setVisibleCallback(atleastOneFolder, this);    

//we create a new band here. Positions between 21 & 29 are between New & View
var band = ribbon.addBand(tab.getId() + "", "1", "New band");
    band.setTitle("New band");

//we want to create a button using this call with parameters 'Export' & 'Dokument Eportieren'
var button = ribbon.addButton(tab.getId() + "", band.getId() + "", "Exportieren");
    //var button = ribbon.addButton(Export, Export ,"Dokument Exportieren");

    //this sets the text displayed on the ribbon    
    button.setTitle("Dokument Exportieren");

    tab.setVisibleCallback(showPostbox, this);
        button.setEnabledCallback(EinDocument, this);
        button.setCallback(klick, this);

    //This function from workspace specifies that the button can onlv be clicked if user has selected only one document.
    //workspace.setScriptButtonEnabled("Exportieren".fctNr - 9000, true, false,
        //false, false, false, false);

    //we need to store the action too and enable the button to do its job, so we use this:
    //button.setCallback(function(){ 
        //log.info("button clicked!"); }, this); 
}
    
function showPostbox() {
   if (workspace.getActiveView().getName() == "Intray") {
         return true;
            } else {
          return false;
  }

//return workspace.getActiveView().getName() = "Intray";
}
function EinDocument(selectedItem) {

   if (selectedItem.length == 1) {
        return true;
    }
     else {
         return false;
     }
}
function klick(selectedItem){
    workspace.showInfoBox('Titel', 'Inhalt der Infobox');

    //we use this method with three parmeters,int parentId,String version, String comment.
    klick.insertIntoArchive (2092, "1" , "Datei ins Archiv transportiert");
}


