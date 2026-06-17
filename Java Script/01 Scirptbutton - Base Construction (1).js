
function eloExpandRibbon() {
  var tabDev = ribbon.addTab(61, null , "TAB_DEV_TRAINING");
  tabDev.setTitle("Dev Training");

  var bandScript = ribbon.addBand("TAB_DEV_TRAINING", 7, "BAND_SCRIPT_TRAINING");
  bandScript.setTitle("Übungsskripte");

  var button = ribbon.addButton("TAB_DEV_TRAINING", "BAND_SCRIPT_TRAINING", "BUTTON_DO_SOMETHING");
  button.setTitle("Hier passiert was!");
  button.setCallback(devButtonFunction,this);
}

function devButtonFunction () {
   workspace.showInfoBox("Begrüßung", "Hello World!");
}
