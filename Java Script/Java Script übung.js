importPackage(Packages.de.elo.ix.client);
importPackage(Packages.de.elo.ix.jscript);

function RF_snc_function_GetChildList(ec, parentId) { //we create a function to retrieve a list from another list (child from parent. it has two parameters.
    var sordNames = [], //declare a new variable. we want to have an empty list = Array to store sth in it
    list = ""; // a string variable that we want to put some data in it
    
    log.error("[SNC RF_GetChildSordList] Start Params:{ parentId:"+ parentId +"}"); //error message, show the message between ""

    var findInfo = new FindInfo(); 
    //new variable.classes are here findinfo and findchildren, these are constructor functions that create a new object
    //A constructor is a special function that creates & initializes an object instance of a class
    //In JavaScript, a constructor gets called when an object is created using the new keyword. 
    //The purpose of a constructor is to create a new object and set values for any existing object properties.
    var findChildren = new FindChildren();
    findChildren.setParentId(parentId); 
    findChildren.setMainParent(true); //true is a value?
    findInfo.setFindChildren(findChildren);
    var findResult = ixConnect.ix().findFirstSords(findInfo, 20, SordC.mbAll); //declaring a new variable to save the result in it. parameters of the method are showing the place?20?
    
    for( var i = 0; i < findResult.getSords().length; i++) //'i' variable in our for loop needs to be smaller than length of the result of the method?
    {
        sordNames.push(findResult.getSords()[i].name);	//using push method to append a name to sordnames? 
        //push method adds one or more elements to the end of an array and returns the new length of the array
    }

    list = sordNames.toString(); //to string method have kind of object takes all important data from the object and generate a string?
    log.error("[SNC RF_GetChildSordList] End result:" + list); //doe we use log.error for debugging?
    return JSON.stringify({list : list}); //JSON is JavaScript Object Notation, a standard text-based format for representing structured data based on JavaScript object syntax.
    //commonly used for transmitting data in web applications (e.g., sending some data from the server to the client. 
    //transfer the data as strings? 
}


importPackage(Packages.java.io);
importPackage(Packages.de.elo.ix.client);
importPackage(Packages.de.elo.ix.jscript);
importClass(Packages.de.elo.client.scripting.constants.CONSTANTS);

const ACCOUNTS_PARENTID = 720432, //unchangable variables with a specific value as numbers
      MASKENID = 351;

var dialog, combobox, panel,// declaring 3 new variables
    inputDlg = {}; //array initializer to store values in the array? The initializer for an array is a comma-separated list of constant expressions enclosed in braces ( { } )

function eloExpandRibbon() { //define a new function to make a new band (ribbon) in elo
    moveBand = ribbon.addBand("intray", 5, "KONTO_ANLAGEN");// this band has some parameters like direction (place) which will be determined by a number
    //it should be in postbox in elo and its name will be "KONTO_ANLAGEN"
    moveBand.setTitle("Konto/Anlagen");

    button = ribbon.addButton("intray", "KONTO_ANLAGEN", "INSERT_KONTOAUSZUG_ANLAGE"); //we make a new button in this tab which is called "Ablage Kontoauszug Anlage"
    button.title = "Ablage Kontoauszug Anlage";
    button.setIconName("ScriptButton100"); //setIconName Specifies which icon the button should use.The icon must be in the same folder as the script that creates the button.

    button.setEnabledCallback(buttonCallback, this); //Sets a JavaScript function as a callback, which controls whether this ScriptButton can be executed. 
    //this is scope of the function?
    button.setCallback(function() { //Adds a scripting callback that is called when the function is executed
        dlgWithProgressBar(); //progress bar indicates that the user's request has been received & the application is making progress toward completing the requested action?
        //a dialog window with a progress bar?
    },this); 
}

function buttonCallback(){ //Sets the JavaScript functions that should be executed when confirming or exiting the dialog.
    return true;
}

function dlgWithProgressBar() {
    dialog = workspace.createGridDialog("Kontoauszug Ablage", 4, 6); //creates a dialog with a table layout. Input fields can be defined here. parameters are dialog title,
    //columns (4) & rows (6). this function returns the created GridDialog.
    panel = dialog.gridPanel; //gridPanel: panel with a layout grid. This can be used in internal scripting to easily expand existing dialogs.

    try { //try/catch blocks which are for finding errors/solutions in our codes. First, the code in try block will excute,
        //and if everything was okay, it will continue, but if there is an error, then the catch block will execute and try to fix our errors without crashing or stopping the process. 

        panel.addButton(3, 6, 1, "Ablage starten", "startLongRunningTask");//Inserts a button at the specified location in the "Keywording" dialog.
        //parameters are dialog title, button name, columns & rows. what is the other number for?
    } catch (error) {
        workspace.showAlertBox("Kontoauszug", "Beim Ablegen der Anlage ist foldender Fehler aufgetreten: " + error); 
        //showAlertBox Shows a warning dialog with the specified title and text. This only has the “OK” button. 
        //"Kontoauszug" is the title & "Beim Ablegen der Anlage ist foldender Fehler aufgetreten: " the text. 
    }

    var accountNumbers = ixc.executeRegisteredFunctionString("RF_snc_function_GetChildList", ACCOUNTS_PARENTID );
    
    accountNumbers =  JSON.parse(accountNumbers).list; //.parse parses a JSON string, constructing the JavaScript value or object described by the string.

    panel.addLabel(1, 5, 1, "Kontonummer : "); //Creates a text (label) and inserts it into the dialog at the specified location.
    //x position in the grid (column), y position in the grid (row), w - width in the grid , the text to display. it returned the createde lable object

    if( accountNumbers.indexOf(",") > -1){ //.indexOf returns the position of the first occurrence of a value in a string. 
        var accNumberArray = accountNumbers.split(",") // takes a pattern and divides this string into an ordered list of substrings by searching for the pattern, puts these substrings into an array, and returns the array.
        comboBox = panel.addComboBox(2, 5, 2, accNumberArray, false); 
        //Creates a ComboBox and inserts it into the dialog at the specified location. its paramerters: x position in the grid (column),y position in the grid (row), w width in the grid,
        //values - The selectable values of the ComboBox, editable - True if additional entries should be possible; if False, only a selection from the existing values is possible.
        //it returns the created button object
        inputDlg.accountNumber = accNumberArray[0];
    }
    else{
        comboBox = panel.addComboBox(2, 5, 2, [accountNumbers], false);
        inputDlg.accountNumber = accountNumbers;
    }
    comboBox.addChangeEvent("updateInput");

    dialog.setStatusYellow("Wählen Sie eine Kontonummer aus!");
    dialog.show();
}

function updateInput() {
    inputDlg.accountNumber = comboBox.text;
}


function startLongRunningTask() {
    dialog.setStatusRed("Daten werden abgefragt...");


    if (inputDlg.accountNumber == "") {
        dialog.setStatusRed("Wählen Sie eine Kontonummer aus!");
    } else {
        dialog.setStatusNormal("");
        longRunningTask();
    }
}



function longRunningTask() {
    var view = intray;
    var selectedDocs = view.allSelected;

    if (view.selectionCount != 0) {
        var accountNo = inputDlg.accountNumber

        var today = new Date();
        var day = today.getDate().toString();
        var month = (today.getMonth() + 1).toString();
        if (month.length == 1) {
            month = "0" + month;
        }
        if (day.length == 1) {
            day = "0" + day;
        }
        var year = today.getFullYear().toString();
        var isoDate = year + month + day;

        if (accountNo != "") {
            var arcPath = "¶Kontoauszüge¶" + accountNo + "¶Anlagen¶" + year + "¶" + month +"¶"+ day;

            var structureElement = archive.getElement(1);
            var parentId = structureElement.addPath(arcPath, "1");

            while (selectedDocs.hasMoreElements()) {
                var doc = selectedDocs.nextElement();
                try {
                    doc.maskId = MASKENID;
                    doc.setObjKeyValue("ACCOUNTNUMBER", accountNo);
                    doc.setObjKeyValue("ACCOUNTDOCDATE", isoDate);
                    doc.setSord(doc.sord, false);

                    doc = doc.insertIntoArchive(parentId, "", "");
                } catch (error) {
                    workspace.showInfoBox("Fehler", "Folgender Fehler ist beim Verarbeiten aufgetreten: " + error);
                }
            }
            dialog.close();
        }
        intray.refresh();
    }
}


