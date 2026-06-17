/*we want to add a new Button in a new Tab. Tab is called 'Export' & Button 'Dokument exportieren'.

The tab only be visible when we are in the Postbox.
only be able to press the button when a document has been selected.
If two documents have been selected, you should no longer be able to press the button.
Once a folder has been selected, you should no longer be able to press the button.*/


//we declare variables we need
//var button, tab , ribbon;

// we can extend the ribbon with this function
function eloExpandRibbon(){

    var tab = ribbon.addTab(36, null, "TAB_EXPORT");// what is taskGroup?? can I write always null?
    tab.setTitle("Export");
    
    
    var band = ribbon.addBand(tab.getId(), "1","NEW_BAND"); //what is 1 here?
    band.setTitle("New band"); 

    //we want to create a button using this call with parameters 'Export' & 'Dokument Eportieren'
    var button = ribbon.addButton(tab.getId(), band.getId(),"DOCUMENT_EXPORTIEREN");
    var button = ribbon.addButton(TAB_EXPORT, NEW_BAND ,"Dokument Exportieren");
    
    //this sets the text displayed on the ribbon    
    button.setTitle("Dokument Exportieren");
    //button.setOrdinal(1);Sets a number for sorting the script button.The number specifies the order of the buttons within a band and the priority.

    //we need to store the action too and enable the button to do its job, so we use this:

    tab.setVisibleCallback(atleastOneFolder, this); 

    button.setCallback(function(){ 
        log.info("button clicked!"); }, this);

}

//make a new function because we want to see the Tab only when we are in Postox
function ShowPostbox () {

    if (workspace.getActiveView().getName() == "Intray") { //calls a method 'getActiveView()' on the workspace object, which returns the current active view
        //the getName() method is called on the result of getActiveView() to get the name of the active view
        //"Intray" checks if the name of the active view is equal to the string "Intray"
            return true;//If the name of the active view is "Intray", the function returns true, indicating that a certain condition is met
    } else {
            return false;
      }

      
        }

        //we create a new function that our button works when we choose one document
  function OneDocument (selectedItem) {//EinDocument function takes one parameter named selectedItem

    if (selectedItem.length == 1) {//It checks if the length/size of the selectedItem is equal to 1

       return true; 
    }

    else {
        
        return false;//in case of no items selected or more than one item selected

        
    }


  }
