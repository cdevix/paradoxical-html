gdjs.OptionsCode = {};
gdjs.OptionsCode.localVariables = [];
gdjs.OptionsCode.idToCallbackMap = new Map();
gdjs.OptionsCode.GDOptionsScreenTitleObjects1= [];
gdjs.OptionsCode.GDOptionsScreenTitleObjects2= [];
gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1= [];
gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects2= [];
gdjs.OptionsCode.GDMobileControlsEnabledHintObjects1= [];
gdjs.OptionsCode.GDMobileControlsEnabledHintObjects2= [];
gdjs.OptionsCode.GD_9595DebugInfoObjects1= [];
gdjs.OptionsCode.GD_9595DebugInfoObjects2= [];
gdjs.OptionsCode.GDReturnToMenuButtonObjects1= [];
gdjs.OptionsCode.GDReturnToMenuButtonObjects2= [];
gdjs.OptionsCode.GDPlayerObjects1= [];
gdjs.OptionsCode.GDPlayerObjects2= [];
gdjs.OptionsCode.GDPlayerFalledMarkerObjects1= [];
gdjs.OptionsCode.GDPlayerFalledMarkerObjects2= [];
gdjs.OptionsCode.GDMapObjects1= [];
gdjs.OptionsCode.GDMapObjects2= [];
gdjs.OptionsCode.GDParallaxObjects1= [];
gdjs.OptionsCode.GDParallaxObjects2= [];
gdjs.OptionsCode.GDBackgroundMapObjects1= [];
gdjs.OptionsCode.GDBackgroundMapObjects2= [];
gdjs.OptionsCode.GDCursorObjects1= [];
gdjs.OptionsCode.GDCursorObjects2= [];
gdjs.OptionsCode.GDFlashEffectObjects1= [];
gdjs.OptionsCode.GDFlashEffectObjects2= [];
gdjs.OptionsCode.GDHandAndGunObjects1= [];
gdjs.OptionsCode.GDHandAndGunObjects2= [];
gdjs.OptionsCode.GDAmmoHUDObjects1= [];
gdjs.OptionsCode.GDAmmoHUDObjects2= [];
gdjs.OptionsCode.GDReloadMessageObjects1= [];
gdjs.OptionsCode.GDReloadMessageObjects2= [];
gdjs.OptionsCode.GDPistolBulletObjects1= [];
gdjs.OptionsCode.GDPistolBulletObjects2= [];
gdjs.OptionsCode.GDZombieObjects1= [];
gdjs.OptionsCode.GDZombieObjects2= [];
gdjs.OptionsCode.GDPauseTextObjects1= [];
gdjs.OptionsCode.GDPauseTextObjects2= [];
gdjs.OptionsCode.GDGlitchEventObjects1= [];
gdjs.OptionsCode.GDGlitchEventObjects2= [];
gdjs.OptionsCode.GDHPBarObjects1= [];
gdjs.OptionsCode.GDHPBarObjects2= [];
gdjs.OptionsCode.GDMedicineChestObjects1= [];
gdjs.OptionsCode.GDMedicineChestObjects2= [];
gdjs.OptionsCode.GDAmmoChestObjects1= [];
gdjs.OptionsCode.GDAmmoChestObjects2= [];
gdjs.OptionsCode.GDMobileMoveControlObjects1= [];
gdjs.OptionsCode.GDMobileMoveControlObjects2= [];
gdjs.OptionsCode.GDMobileShootControlObjects1= [];
gdjs.OptionsCode.GDMobileShootControlObjects2= [];
gdjs.OptionsCode.GDDialogTriggerObjects1= [];
gdjs.OptionsCode.GDDialogTriggerObjects2= [];
gdjs.OptionsCode.GDDialogTextObjects1= [];
gdjs.OptionsCode.GDDialogTextObjects2= [];
gdjs.OptionsCode.GDStairsMapObjects1= [];
gdjs.OptionsCode.GDStairsMapObjects2= [];
gdjs.OptionsCode.GDMobileExitToMenuButtonObjects1= [];
gdjs.OptionsCode.GDMobileExitToMenuButtonObjects2= [];
gdjs.OptionsCode.GDMobilePlayerJumpButtonObjects1= [];
gdjs.OptionsCode.GDMobilePlayerJumpButtonObjects2= [];
gdjs.OptionsCode.GDLightSourceObjects1= [];
gdjs.OptionsCode.GDLightSourceObjects2= [];


gdjs.OptionsCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readNumberFromJSONFile("Paradoxical_Options_Data", "MobileControlsEnabled", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(6));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("MobileControlsEnabledCheckbox"), gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1);
gdjs.copyArray(runtimeScene.getObjects("MobileControlsEnabledHint"), gdjs.OptionsCode.GDMobileControlsEnabledHintObjects1);
gdjs.copyArray(runtimeScene.getObjects("OptionsScreenTitle"), gdjs.OptionsCode.GDOptionsScreenTitleObjects1);
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenuButton"), gdjs.OptionsCode.GDReturnToMenuButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("_DebugInfo"), gdjs.OptionsCode.GD_9595DebugInfoObjects1);
{for(var i = 0, len = gdjs.OptionsCode.GDOptionsScreenTitleObjects1.length ;i < len;++i) {
    gdjs.OptionsCode.GDOptionsScreenTitleObjects1[i].setCenterXInScene(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) / 2);
}
}
{for(var i = 0, len = gdjs.OptionsCode.GDMobileControlsEnabledHintObjects1.length ;i < len;++i) {
    gdjs.OptionsCode.GDMobileControlsEnabledHintObjects1[i].setCenterXInScene(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) / 2);
}
}
{for(var i = 0, len = gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1.length ;i < len;++i) {
    gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1[i].setCenterXInScene(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) / 2);
}
}
{for(var i = 0, len = gdjs.OptionsCode.GDReturnToMenuButtonObjects1.length ;i < len;++i) {
    gdjs.OptionsCode.GDReturnToMenuButtonObjects1[i].setCenterXInScene(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) / 2);
}
}
{for(var i = 0, len = gdjs.OptionsCode.GD_9595DebugInfoObjects1.length ;i < len;++i) {
    gdjs.OptionsCode.GD_9595DebugInfoObjects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MobileControlsEnabledCheckbox"), gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1.length;i<l;++i) {
    if ( gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1[i].HasJustBeenToggled(null) ) {
        isConditionTrue_0 = true;
        gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1[k] = gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1[i];
        ++k;
    }
}
gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.variable.toggleVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(6));
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Paradoxical_Options_Data", "MobileControlsEnabled", runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber());
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ReturnToMenuButton"), gdjs.OptionsCode.GDReturnToMenuButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.OptionsCode.GDReturnToMenuButtonObjects1.length;i<l;++i) {
    if ( gdjs.OptionsCode.GDReturnToMenuButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.OptionsCode.GDReturnToMenuButtonObjects1[k] = gdjs.OptionsCode.GDReturnToMenuButtonObjects1[i];
        ++k;
    }
}
gdjs.OptionsCode.GDReturnToMenuButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "WelcomeScreen", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(6).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MobileControlsEnabledCheckbox"), gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1);
{for(var i = 0, len = gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1.length ;i < len;++i) {
    gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1[i].SetChecked(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(6).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MobileControlsEnabledCheckbox"), gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1);
{for(var i = 0, len = gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1.length ;i < len;++i) {
    gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1[i].SetChecked(true, null);
}
}
}

}


};

gdjs.OptionsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.OptionsCode.GDOptionsScreenTitleObjects1.length = 0;
gdjs.OptionsCode.GDOptionsScreenTitleObjects2.length = 0;
gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1.length = 0;
gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects2.length = 0;
gdjs.OptionsCode.GDMobileControlsEnabledHintObjects1.length = 0;
gdjs.OptionsCode.GDMobileControlsEnabledHintObjects2.length = 0;
gdjs.OptionsCode.GD_9595DebugInfoObjects1.length = 0;
gdjs.OptionsCode.GD_9595DebugInfoObjects2.length = 0;
gdjs.OptionsCode.GDReturnToMenuButtonObjects1.length = 0;
gdjs.OptionsCode.GDReturnToMenuButtonObjects2.length = 0;
gdjs.OptionsCode.GDPlayerObjects1.length = 0;
gdjs.OptionsCode.GDPlayerObjects2.length = 0;
gdjs.OptionsCode.GDPlayerFalledMarkerObjects1.length = 0;
gdjs.OptionsCode.GDPlayerFalledMarkerObjects2.length = 0;
gdjs.OptionsCode.GDMapObjects1.length = 0;
gdjs.OptionsCode.GDMapObjects2.length = 0;
gdjs.OptionsCode.GDParallaxObjects1.length = 0;
gdjs.OptionsCode.GDParallaxObjects2.length = 0;
gdjs.OptionsCode.GDBackgroundMapObjects1.length = 0;
gdjs.OptionsCode.GDBackgroundMapObjects2.length = 0;
gdjs.OptionsCode.GDCursorObjects1.length = 0;
gdjs.OptionsCode.GDCursorObjects2.length = 0;
gdjs.OptionsCode.GDFlashEffectObjects1.length = 0;
gdjs.OptionsCode.GDFlashEffectObjects2.length = 0;
gdjs.OptionsCode.GDHandAndGunObjects1.length = 0;
gdjs.OptionsCode.GDHandAndGunObjects2.length = 0;
gdjs.OptionsCode.GDAmmoHUDObjects1.length = 0;
gdjs.OptionsCode.GDAmmoHUDObjects2.length = 0;
gdjs.OptionsCode.GDReloadMessageObjects1.length = 0;
gdjs.OptionsCode.GDReloadMessageObjects2.length = 0;
gdjs.OptionsCode.GDPistolBulletObjects1.length = 0;
gdjs.OptionsCode.GDPistolBulletObjects2.length = 0;
gdjs.OptionsCode.GDZombieObjects1.length = 0;
gdjs.OptionsCode.GDZombieObjects2.length = 0;
gdjs.OptionsCode.GDPauseTextObjects1.length = 0;
gdjs.OptionsCode.GDPauseTextObjects2.length = 0;
gdjs.OptionsCode.GDGlitchEventObjects1.length = 0;
gdjs.OptionsCode.GDGlitchEventObjects2.length = 0;
gdjs.OptionsCode.GDHPBarObjects1.length = 0;
gdjs.OptionsCode.GDHPBarObjects2.length = 0;
gdjs.OptionsCode.GDMedicineChestObjects1.length = 0;
gdjs.OptionsCode.GDMedicineChestObjects2.length = 0;
gdjs.OptionsCode.GDAmmoChestObjects1.length = 0;
gdjs.OptionsCode.GDAmmoChestObjects2.length = 0;
gdjs.OptionsCode.GDMobileMoveControlObjects1.length = 0;
gdjs.OptionsCode.GDMobileMoveControlObjects2.length = 0;
gdjs.OptionsCode.GDMobileShootControlObjects1.length = 0;
gdjs.OptionsCode.GDMobileShootControlObjects2.length = 0;
gdjs.OptionsCode.GDDialogTriggerObjects1.length = 0;
gdjs.OptionsCode.GDDialogTriggerObjects2.length = 0;
gdjs.OptionsCode.GDDialogTextObjects1.length = 0;
gdjs.OptionsCode.GDDialogTextObjects2.length = 0;
gdjs.OptionsCode.GDStairsMapObjects1.length = 0;
gdjs.OptionsCode.GDStairsMapObjects2.length = 0;
gdjs.OptionsCode.GDMobileExitToMenuButtonObjects1.length = 0;
gdjs.OptionsCode.GDMobileExitToMenuButtonObjects2.length = 0;
gdjs.OptionsCode.GDMobilePlayerJumpButtonObjects1.length = 0;
gdjs.OptionsCode.GDMobilePlayerJumpButtonObjects2.length = 0;
gdjs.OptionsCode.GDLightSourceObjects1.length = 0;
gdjs.OptionsCode.GDLightSourceObjects2.length = 0;

gdjs.OptionsCode.eventsList0(runtimeScene);
gdjs.OptionsCode.GDOptionsScreenTitleObjects1.length = 0;
gdjs.OptionsCode.GDOptionsScreenTitleObjects2.length = 0;
gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects1.length = 0;
gdjs.OptionsCode.GDMobileControlsEnabledCheckboxObjects2.length = 0;
gdjs.OptionsCode.GDMobileControlsEnabledHintObjects1.length = 0;
gdjs.OptionsCode.GDMobileControlsEnabledHintObjects2.length = 0;
gdjs.OptionsCode.GD_9595DebugInfoObjects1.length = 0;
gdjs.OptionsCode.GD_9595DebugInfoObjects2.length = 0;
gdjs.OptionsCode.GDReturnToMenuButtonObjects1.length = 0;
gdjs.OptionsCode.GDReturnToMenuButtonObjects2.length = 0;
gdjs.OptionsCode.GDPlayerObjects1.length = 0;
gdjs.OptionsCode.GDPlayerObjects2.length = 0;
gdjs.OptionsCode.GDPlayerFalledMarkerObjects1.length = 0;
gdjs.OptionsCode.GDPlayerFalledMarkerObjects2.length = 0;
gdjs.OptionsCode.GDMapObjects1.length = 0;
gdjs.OptionsCode.GDMapObjects2.length = 0;
gdjs.OptionsCode.GDParallaxObjects1.length = 0;
gdjs.OptionsCode.GDParallaxObjects2.length = 0;
gdjs.OptionsCode.GDBackgroundMapObjects1.length = 0;
gdjs.OptionsCode.GDBackgroundMapObjects2.length = 0;
gdjs.OptionsCode.GDCursorObjects1.length = 0;
gdjs.OptionsCode.GDCursorObjects2.length = 0;
gdjs.OptionsCode.GDFlashEffectObjects1.length = 0;
gdjs.OptionsCode.GDFlashEffectObjects2.length = 0;
gdjs.OptionsCode.GDHandAndGunObjects1.length = 0;
gdjs.OptionsCode.GDHandAndGunObjects2.length = 0;
gdjs.OptionsCode.GDAmmoHUDObjects1.length = 0;
gdjs.OptionsCode.GDAmmoHUDObjects2.length = 0;
gdjs.OptionsCode.GDReloadMessageObjects1.length = 0;
gdjs.OptionsCode.GDReloadMessageObjects2.length = 0;
gdjs.OptionsCode.GDPistolBulletObjects1.length = 0;
gdjs.OptionsCode.GDPistolBulletObjects2.length = 0;
gdjs.OptionsCode.GDZombieObjects1.length = 0;
gdjs.OptionsCode.GDZombieObjects2.length = 0;
gdjs.OptionsCode.GDPauseTextObjects1.length = 0;
gdjs.OptionsCode.GDPauseTextObjects2.length = 0;
gdjs.OptionsCode.GDGlitchEventObjects1.length = 0;
gdjs.OptionsCode.GDGlitchEventObjects2.length = 0;
gdjs.OptionsCode.GDHPBarObjects1.length = 0;
gdjs.OptionsCode.GDHPBarObjects2.length = 0;
gdjs.OptionsCode.GDMedicineChestObjects1.length = 0;
gdjs.OptionsCode.GDMedicineChestObjects2.length = 0;
gdjs.OptionsCode.GDAmmoChestObjects1.length = 0;
gdjs.OptionsCode.GDAmmoChestObjects2.length = 0;
gdjs.OptionsCode.GDMobileMoveControlObjects1.length = 0;
gdjs.OptionsCode.GDMobileMoveControlObjects2.length = 0;
gdjs.OptionsCode.GDMobileShootControlObjects1.length = 0;
gdjs.OptionsCode.GDMobileShootControlObjects2.length = 0;
gdjs.OptionsCode.GDDialogTriggerObjects1.length = 0;
gdjs.OptionsCode.GDDialogTriggerObjects2.length = 0;
gdjs.OptionsCode.GDDialogTextObjects1.length = 0;
gdjs.OptionsCode.GDDialogTextObjects2.length = 0;
gdjs.OptionsCode.GDStairsMapObjects1.length = 0;
gdjs.OptionsCode.GDStairsMapObjects2.length = 0;
gdjs.OptionsCode.GDMobileExitToMenuButtonObjects1.length = 0;
gdjs.OptionsCode.GDMobileExitToMenuButtonObjects2.length = 0;
gdjs.OptionsCode.GDMobilePlayerJumpButtonObjects1.length = 0;
gdjs.OptionsCode.GDMobilePlayerJumpButtonObjects2.length = 0;
gdjs.OptionsCode.GDLightSourceObjects1.length = 0;
gdjs.OptionsCode.GDLightSourceObjects2.length = 0;


return;

}

gdjs['OptionsCode'] = gdjs.OptionsCode;
