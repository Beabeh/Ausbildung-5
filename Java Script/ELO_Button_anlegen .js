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



// we can extend the ribbon with this function
function eloExpandRibbon() {

    var tab = ribbon.addTab(52, null, "Export"); //null? creates a new tab
    tab.setTitle("Export"); //sets the name of the tab
    //tab.setVisibleCallback(atleastOneFolder, this);

    var band = ribbon.addBand(tab.getID(),"1","New band"); //1? creates a new band
    band.setTitle("New band"); //sets the name of the band

    //creates a button
    var button = ribbon.addButton(tab.getId(), band.getId(), "Exportieren");
    button.setTitle("Exportieren");//creates a name for button
    button.setEnabledCalledback(allFolder, this);
    button.setCallback(function(){log.info ("buttonclicke!");}, this); 
  

};
