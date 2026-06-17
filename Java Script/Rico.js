//Diese Methode überprüft dass nur 1 Dokument selektiert wurde
function oneDocument() {
    return intray.getSelectionCount() == 1;
}

//Diese Methode überprüft ob die aktuelle Ansicht die Postbox/Intray ist.
function findPostBox() {
    return workspace.getActiveView().getName() == 'Intray';
}

//Diese Methode exportiert das ausgewählte Dokument in einen Ordner
function my_exportFiles() {
    //Verschiebt das Dokument von der Postbox in das manuell angelegte Verzeichnis mit der Objekt-ID.
    //Sollte der Pfad nicht vorhanden sein gibt die Methode einen Fehler aus.
    /*
    try {
        //intray.getFirstSelected().insertIntoArchive(2115, "20", "Von Postbox in Archive");
    } catch (error) {
        workspace.showInfoBox('Fehlermeldung!', "Dokument konnte nicht verschoben werden.");
    }
    */

    var exportArchivePath = '#Ausbildung#zum Export'; //die Ordnerstruktur des anzulegenden Ordners
    var selectedDocument = intray.getFirstSelected(); //das selektierte Element in der Postbox welches exportiert werden soll
    
    try {
        archive.getElementByArcpath(exportArchivePath); //überprüft ob der Ordner existiert
    } catch (error) {
        workspace.showInfoBox('SNC', `Der Archivpfad "${exportArchivePath}" existierte nicht und wurde nun angelegt. Das Dokument wird automatisch verschoben`); //gibt eine Meldung aus dass der Ordner nicht existiert
        archive.getElement(1).addStructure("Ausbildung").addStructure("Zum Export"); // fügt einen Ordner mit Unterordner ins Archiv
    }
    
    var exportDirectoryId = archive.getElementByArcpath(exportArchivePath).getId(); // gibt die ID des Ordners zurück in die das Dokument soll
    selectedDocument.insertIntoArchive(exportDirectoryId, "1", "Von Postbox ins Archive"); // fügt das Dokument dem Ordner hinzu

    startMyWorkflow(); //startet die Methode
}

//Diese Methode wird standardmäig beim Start vom ELO Java Client aufgerufen
function eloExpandRibbon() {
    //-------------------------- TAB --------------------------\\
    var tab_export = ribbon.addTab(22, null, 'tab_export_id'); // erstellt einen neuen Tab
    tab_export.setTitle('Export'); //setzt den Namen des Tabs
    //-------------------------- BAND --------------------------\\
    var band_mein = ribbon.addBand(tab_export.getId(), '1', 'bnd_mein_id'); //erstellt ein neues Band
    band_mein.setTitle('Mein Band'); //setzt den Namen des Bands
    //-------------------------- BUTTON --------------------------\\
    var button_export = ribbon.addButton(
        tab_export.getId(),
        band_mein.getId(),
        'btn_export_id'
    ); //erstellt einen Button
    button_export.setOrdinal(1);
    button_export.setTitle('Dokument exportieren'); //setzt den Namen des Buttons
    button_export.setTooltip(
        `Exportiert das Dokument ins Archiv: /Ausbildung/zum Export`
        );

    var button_referenz = ribbon.addButton(
        tab_export.getId(),
        band_mein.getId(),
        'btn_ref_id'
    ); //erstellt einen Button
    button_referenz.setOrdinal(2); //Reihenfolge der Anordnung der Buttons in einer Gruppe
    button_referenz.setTitle('Referenz erstellen'); //setzt den Namen des Buttons
    button_referenz.defaultPinState = true; //setzt den Button nicht in eine Gruppe sondern einzelnd

    button_export.setEnabledCallback(oneDocument, this); //setzt den Button klickbar falls die Methode true zurückgibt
    button_referenz.setEnabledCallback(oneDocument, this); //setzt den Button klickbar falls die Methode true zurückgibt
    tab_export.setVisibleCallback(findPostBox, this); //setzt den Tab sichtbar falls die Methode true zurückgibt

    button_export.setCallback(my_exportFiles, this); //Übergibt den Button eine Funktion
}

//Diese Methode startet den Workflow
function startMyWorkflow() {
    var last_Document = workspace.getLastInsertedDocument(); //liefert die ID des zuletzt abgelegten Dokumnets im Archiv zurück
    var workflow_name = "sns.ausbildung.documentTransfer"; //Name des erstellten Workflows
    var workflowTemplateId = 7; //Id der Workflowvorlage

    try {
        tasksViews.startWorkflow(last_Document, workflow_name, workflowTemplateId) //startet einen Worklfow auf ein bestimmten Archiveintrag
        workspace.showTasksView(); //öffnet die Ansicht "Aufgaben"
    } catch (error) {
        workspace.showInfoBox("Workflow Fehler", "Der Workflow konnte nicht gestartet werden!"); //zeigt einen Fehler das der Workflow nicht gestartet werdne konnte
    }
}