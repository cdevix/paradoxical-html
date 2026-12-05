gdjs.Map000Code = {};
gdjs.Map000Code.localVariables = [];
gdjs.Map000Code.idToCallbackMap = new Map();
gdjs.Map000Code.GDTheEndTextObjects1= [];
gdjs.Map000Code.GDTheEndTextObjects2= [];
gdjs.Map000Code.GDTheEndTextObjects3= [];
gdjs.Map000Code.GDPlayerObjects1= [];
gdjs.Map000Code.GDPlayerObjects2= [];
gdjs.Map000Code.GDPlayerObjects3= [];
gdjs.Map000Code.GDPlayerFalledMarkerObjects1= [];
gdjs.Map000Code.GDPlayerFalledMarkerObjects2= [];
gdjs.Map000Code.GDPlayerFalledMarkerObjects3= [];
gdjs.Map000Code.GDMapObjects1= [];
gdjs.Map000Code.GDMapObjects2= [];
gdjs.Map000Code.GDMapObjects3= [];
gdjs.Map000Code.GDParallaxObjects1= [];
gdjs.Map000Code.GDParallaxObjects2= [];
gdjs.Map000Code.GDParallaxObjects3= [];
gdjs.Map000Code.GDBackgroundMapObjects1= [];
gdjs.Map000Code.GDBackgroundMapObjects2= [];
gdjs.Map000Code.GDBackgroundMapObjects3= [];
gdjs.Map000Code.GDCursorObjects1= [];
gdjs.Map000Code.GDCursorObjects2= [];
gdjs.Map000Code.GDCursorObjects3= [];
gdjs.Map000Code.GDFlashEffectObjects1= [];
gdjs.Map000Code.GDFlashEffectObjects2= [];
gdjs.Map000Code.GDFlashEffectObjects3= [];
gdjs.Map000Code.GDHandAndGunObjects1= [];
gdjs.Map000Code.GDHandAndGunObjects2= [];
gdjs.Map000Code.GDHandAndGunObjects3= [];
gdjs.Map000Code.GDAmmoHUDObjects1= [];
gdjs.Map000Code.GDAmmoHUDObjects2= [];
gdjs.Map000Code.GDAmmoHUDObjects3= [];
gdjs.Map000Code.GDReloadMessageObjects1= [];
gdjs.Map000Code.GDReloadMessageObjects2= [];
gdjs.Map000Code.GDReloadMessageObjects3= [];
gdjs.Map000Code.GDPistolBulletObjects1= [];
gdjs.Map000Code.GDPistolBulletObjects2= [];
gdjs.Map000Code.GDPistolBulletObjects3= [];
gdjs.Map000Code.GDZombieObjects1= [];
gdjs.Map000Code.GDZombieObjects2= [];
gdjs.Map000Code.GDZombieObjects3= [];
gdjs.Map000Code.GDPauseTextObjects1= [];
gdjs.Map000Code.GDPauseTextObjects2= [];
gdjs.Map000Code.GDPauseTextObjects3= [];
gdjs.Map000Code.GDGlitchEventObjects1= [];
gdjs.Map000Code.GDGlitchEventObjects2= [];
gdjs.Map000Code.GDGlitchEventObjects3= [];
gdjs.Map000Code.GDHPBarObjects1= [];
gdjs.Map000Code.GDHPBarObjects2= [];
gdjs.Map000Code.GDHPBarObjects3= [];
gdjs.Map000Code.GDMedicineChestObjects1= [];
gdjs.Map000Code.GDMedicineChestObjects2= [];
gdjs.Map000Code.GDMedicineChestObjects3= [];
gdjs.Map000Code.GDAmmoChestObjects1= [];
gdjs.Map000Code.GDAmmoChestObjects2= [];
gdjs.Map000Code.GDAmmoChestObjects3= [];
gdjs.Map000Code.GDMobileMoveControlObjects1= [];
gdjs.Map000Code.GDMobileMoveControlObjects2= [];
gdjs.Map000Code.GDMobileMoveControlObjects3= [];
gdjs.Map000Code.GDMobileShootControlObjects1= [];
gdjs.Map000Code.GDMobileShootControlObjects2= [];
gdjs.Map000Code.GDMobileShootControlObjects3= [];
gdjs.Map000Code.GDDialogTriggerObjects1= [];
gdjs.Map000Code.GDDialogTriggerObjects2= [];
gdjs.Map000Code.GDDialogTriggerObjects3= [];
gdjs.Map000Code.GDDialogTextObjects1= [];
gdjs.Map000Code.GDDialogTextObjects2= [];
gdjs.Map000Code.GDDialogTextObjects3= [];
gdjs.Map000Code.GDStairsMapObjects1= [];
gdjs.Map000Code.GDStairsMapObjects2= [];
gdjs.Map000Code.GDStairsMapObjects3= [];
gdjs.Map000Code.GDMobileExitToMenuButtonObjects1= [];
gdjs.Map000Code.GDMobileExitToMenuButtonObjects2= [];
gdjs.Map000Code.GDMobileExitToMenuButtonObjects3= [];
gdjs.Map000Code.GDMobilePlayerJumpButtonObjects1= [];
gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2= [];
gdjs.Map000Code.GDMobilePlayerJumpButtonObjects3= [];
gdjs.Map000Code.GDLightSourceObjects1= [];
gdjs.Map000Code.GDLightSourceObjects2= [];
gdjs.Map000Code.GDLightSourceObjects3= [];


gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Map000Code.GDPlayerObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerFalledMarkerObjects1Objects = Hashtable.newFrom({"PlayerFalledMarker": gdjs.Map000Code.GDPlayerFalledMarkerObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Map000Code.GDPlayerObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDZombieObjects1Objects = Hashtable.newFrom({"Zombie": gdjs.Map000Code.GDZombieObjects1});
gdjs.Map000Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("AmmoHUD"), gdjs.Map000Code.GDAmmoHUDObjects2);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Map000Code.GDDialogTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("MobileExitToMenuButton"), gdjs.Map000Code.GDMobileExitToMenuButtonObjects2);
gdjs.copyArray(runtimeScene.getObjects("MobileMoveControl"), gdjs.Map000Code.GDMobileMoveControlObjects2);
gdjs.copyArray(runtimeScene.getObjects("MobilePlayerJumpButton"), gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2);
gdjs.copyArray(runtimeScene.getObjects("MobileShootControl"), gdjs.Map000Code.GDMobileShootControlObjects2);
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 4, "", 0);
}
{for(var i = 0, len = gdjs.Map000Code.GDAmmoHUDObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDAmmoHUDObjects2[i].setCharacterSize(50);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDDialogTextObjects2[i].setFontSize(30);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDMobileExitToMenuButtonObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDMobileExitToMenuButtonObjects2[i].getBehavior("Opacity").setOpacity(200);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDMobileShootControlObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDMobileShootControlObjects2[i].getBehavior("Opacity").setOpacity(200);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDMobileMoveControlObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDMobileMoveControlObjects2[i].getBehavior("Opacity").setOpacity(200);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2[i].getBehavior("Opacity").setOpacity(200);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("MobilePlayerJumpButton"), gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2);
gdjs.copyArray(runtimeScene.getObjects("MobileShootControl"), gdjs.Map000Code.GDMobileShootControlObjects2);
{for(var i = 0, len = gdjs.Map000Code.GDMobileShootControlObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDMobileShootControlObjects2[i].setX(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) - 350);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2[i].setX(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) - 400);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MobileExitToMenuButton"), gdjs.Map000Code.GDMobileExitToMenuButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDMobileExitToMenuButtonObjects2.length;i<l;++i) {
    if ( gdjs.Map000Code.GDMobileExitToMenuButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDMobileExitToMenuButtonObjects2[k] = gdjs.Map000Code.GDMobileExitToMenuButtonObjects2[i];
        ++k;
    }
}
gdjs.Map000Code.GDMobileExitToMenuButtonObjects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "WelcomeScreen", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MobilePlayerJumpButton"), gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2.length;i<l;++i) {
    if ( gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2[i].IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2[k] = gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2[i];
        ++k;
    }
}
gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects2);
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects2[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MobileMoveControl"), gdjs.Map000Code.GDMobileMoveControlObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDMobileMoveControlObjects2.length;i<l;++i) {
    if ( gdjs.Map000Code.GDMobileMoveControlObjects2[i].IsDirectionPushed8Way("UpRight", null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDMobileMoveControlObjects2[k] = gdjs.Map000Code.GDMobileMoveControlObjects2[i];
        ++k;
    }
}
gdjs.Map000Code.GDMobileMoveControlObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects2);
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects2[i].getBehavior("PlatformerObject").simulateLadderKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MobileMoveControl"), gdjs.Map000Code.GDMobileMoveControlObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDMobileMoveControlObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDMobileMoveControlObjects1[i].IsDirectionPushed8Way("UpLeft", null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDMobileMoveControlObjects1[k] = gdjs.Map000Code.GDMobileMoveControlObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDMobileMoveControlObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateLadderKey();
}
}
}

}


};gdjs.Map000Code.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Map000Code.GDPlayerObjects1, gdjs.Map000Code.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDPlayerObjects2.length;i<l;++i) {
    if ( !(gdjs.Map000Code.GDPlayerObjects2[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDPlayerObjects2[k] = gdjs.Map000Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Map000Code.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects2);
/* Reuse gdjs.Map000Code.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects2[i].getBehavior("Animation").setAnimationName("PlayerIdle");
}
}
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects2[i].hide(false);
}
}
}

}


{

/* Reuse gdjs.Map000Code.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDPlayerObjects1[k] = gdjs.Map000Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects1);
/* Reuse gdjs.Map000Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("PlayerRunning");
}
}
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].hide();
}
}
}

}


};gdjs.Map000Code.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Map000Code.GDPlayerObjects2[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDPlayerObjects2[k] = gdjs.Map000Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Map000Code.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Map000Code.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects2[i].getBehavior("Animation").setAnimationName("PlayerJumping");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDPlayerObjects1[k] = gdjs.Map000Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Map000Code.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Map000Code.eventsList3 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects2);
gdjs.copyArray(gdjs.Map000Code.GDZombieObjects1, gdjs.Map000Code.GDZombieObjects2);


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDZombieObjects2.length;i<l;++i) {
    if ( gdjs.Map000Code.GDZombieObjects2[i].getX() < (( gdjs.Map000Code.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects2[0].getPointX("")) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDZombieObjects2[k] = gdjs.Map000Code.GDZombieObjects2[i];
        ++k;
    }
}
gdjs.Map000Code.GDZombieObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Map000Code.GDZombieObjects2 */
{for(var i = 0, len = gdjs.Map000Code.GDZombieObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDZombieObjects2[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
/* Reuse gdjs.Map000Code.GDZombieObjects1 */

if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDZombieObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDZombieObjects1[i].getX() > (( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getPointX("")) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDZombieObjects1[k] = gdjs.Map000Code.GDZombieObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDZombieObjects1.length = k;
if (!elseEventsChainSatisfied && isConditionTrue_0) {
/* Reuse gdjs.Map000Code.GDZombieObjects1 */
{for(var i = 0, len = gdjs.Map000Code.GDZombieObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDZombieObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDZombieObjects1Objects = Hashtable.newFrom({"Zombie": gdjs.Map000Code.GDZombieObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPistolBulletObjects1Objects = Hashtable.newFrom({"PistolBullet": gdjs.Map000Code.GDPistolBulletObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPistolBulletObjects1Objects = Hashtable.newFrom({"PistolBullet": gdjs.Map000Code.GDPistolBulletObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPistolBulletObjects1Objects = Hashtable.newFrom({"PistolBullet": gdjs.Map000Code.GDPistolBulletObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Map000Code.GDPlayerObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDMedicineChestObjects1Objects = Hashtable.newFrom({"MedicineChest": gdjs.Map000Code.GDMedicineChestObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Map000Code.GDPlayerObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDAmmoChestObjects1Objects = Hashtable.newFrom({"AmmoChest": gdjs.Map000Code.GDAmmoChestObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Map000Code.GDPlayerObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDGlitchEventObjects1Objects = Hashtable.newFrom({"GlitchEvent": gdjs.Map000Code.GDGlitchEventObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Map000Code.GDPlayerObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDDialogTriggerObjects1Objects = Hashtable.newFrom({"DialogTrigger": gdjs.Map000Code.GDDialogTriggerObjects1});
gdjs.Map000Code.asyncCallback23633788 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Map000Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("DialogText"), gdjs.Map000Code.GDDialogTextObjects2);

{for(var i = 0, len = gdjs.Map000Code.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Map000Code.GDDialogTextObjects2[i].hide();
}
}
gdjs.Map000Code.localVariables.length = 0;
}
gdjs.Map000Code.idToCallbackMap.set(23633788, gdjs.Map000Code.asyncCallback23633788);
gdjs.Map000Code.eventsList4 = function(runtimeScene) {

{

/* Reuse gdjs.Map000Code.GDDialogTriggerObjects1 */

{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Map000Code.localVariables);
for (const obj of gdjs.Map000Code.GDDialogTextObjects1) asyncObjectsList.addObject("DialogText", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(((gdjs.Map000Code.GDDialogTriggerObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Map000Code.GDDialogTriggerObjects1[0].getVariables()).getFromIndex(1).getAsNumber()), (runtimeScene) => (gdjs.Map000Code.asyncCallback23633788(runtimeScene, asyncObjectsList)), 23633788, asyncObjectsList);
}
}

}


};gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Map000Code.GDPlayerObjects1});
gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDTheEndTextObjects1Objects = Hashtable.newFrom({"TheEndText": gdjs.Map000Code.GDTheEndTextObjects1});
gdjs.Map000Code.eventsList5 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.createObjectsFromExternalLayout(runtimeScene, "LevelBase", 0, 0, 0);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "Map001Theme.mp3", true, 50, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setString("Map001");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("AmmoHUD"), gdjs.Map000Code.GDAmmoHUDObjects1);
gdjs.copyArray(runtimeScene.getObjects("HPBar"), gdjs.Map000Code.GDHPBarObjects1);
gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 3, "", 0);
}
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").SetAmmoQuantityOp(100, null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDAmmoHUDObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDAmmoHUDObjects1[i].setPosition(16,18);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDHPBarObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHPBarObjects1[i].SetValue((( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getBehavior("Health").Health(null)), null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").SetCooldownOp(0.5, null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").SetRotateBullet(true, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerFalledMarker"), gdjs.Map000Code.GDPlayerFalledMarkerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects, gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerFalledMarkerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "YouDied", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerFalledMarker"), gdjs.Map000Code.GDPlayerFalledMarkerObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDPlayerFalledMarkerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerFalledMarkerObjects1[i].setCenterXInScene((( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getCenterXInScene()));
}
}
{for(var i = 0, len = gdjs.Map000Code.GDPlayerFalledMarkerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerFalledMarkerObjects1[i].setCenterYInScene(1025);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isScrollingUp(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtsExt__CameraZoom__ZoomWithSpeed.func(runtimeScene, 2, "", 0, null);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isScrollingDown(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtsExt__CameraZoom__ZoomWithSpeed.func(runtimeScene, 0.5, "", 0, null);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Zombie"), gdjs.Map000Code.GDZombieObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects, gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDZombieObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDZombieObjects1.length;i<l;++i) {
    if ( !(gdjs.Map000Code.GDZombieObjects1[i].getBehavior("Health").IsDead(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDZombieObjects1[k] = gdjs.Map000Code.GDZombieObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDZombieObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FlashEffect"), gdjs.Map000Code.GDFlashEffectObjects1);
gdjs.copyArray(runtimeScene.getObjects("HPBar"), gdjs.Map000Code.GDHPBarObjects1);
/* Reuse gdjs.Map000Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Health").Hit(1, true, true, null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDHPBarObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHPBarObjects1[i].SetValue((( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getBehavior("Health").Health(null)), null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDFlashEffectObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDFlashEffectObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("102;0;0", 0.5, "Flash", "Both", 100, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Health").IsDead(null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDPlayerObjects1[k] = gdjs.Map000Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "YouDied", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(6).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Map000Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(6).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MobileExitToMenuButton"), gdjs.Map000Code.GDMobileExitToMenuButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("MobileMoveControl"), gdjs.Map000Code.GDMobileMoveControlObjects1);
gdjs.copyArray(runtimeScene.getObjects("MobilePlayerJumpButton"), gdjs.Map000Code.GDMobilePlayerJumpButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("MobileShootControl"), gdjs.Map000Code.GDMobileShootControlObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDMobileMoveControlObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDMobileMoveControlObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDMobileShootControlObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDMobileShootControlObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDMobileExitToMenuButtonObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDMobileExitToMenuButtonObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDMobilePlayerJumpButtonObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDMobilePlayerJumpButtonObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);

elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Health").IsDead(null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDPlayerObjects1[k] = gdjs.Map000Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Map000Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("PlayerDead");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {

{ //Subevents
gdjs.Map000Code.eventsList2(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MobileMoveControl"), gdjs.Map000Code.GDMobileMoveControlObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDMobileMoveControlObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDMobileMoveControlObjects1[i].IsDirectionPushed4Way("Left", null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDMobileMoveControlObjects1[k] = gdjs.Map000Code.GDMobileMoveControlObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDMobileMoveControlObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MobileMoveControl"), gdjs.Map000Code.GDMobileMoveControlObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDMobileMoveControlObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDMobileMoveControlObjects1[i].IsDirectionPushed4Way("Right", null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDMobileMoveControlObjects1[k] = gdjs.Map000Code.GDMobileMoveControlObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDMobileMoveControlObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDPlayerObjects1[k] = gdjs.Map000Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "LShift");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").setMaxSpeed(200);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").setMaxSpeed(100);
}
}
elseEventsChainSatisfied = true;
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Zombie"), gdjs.Map000Code.GDZombieObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDZombieObjects1.length;i<l;++i) {
    if ( !(gdjs.Map000Code.GDZombieObjects1[i].getBehavior("Health").IsDead(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDZombieObjects1[k] = gdjs.Map000Code.GDZombieObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDZombieObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Map000Code.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PistolBullet"), gdjs.Map000Code.GDPistolBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("Zombie"), gdjs.Map000Code.GDZombieObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDZombieObjects1Objects, gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPistolBulletObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Map000Code.GDZombieObjects1 */
{for(var i = 0, len = gdjs.Map000Code.GDZombieObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDZombieObjects1[i].getBehavior("Health").Hit(40, true, true, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Zombie"), gdjs.Map000Code.GDZombieObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDZombieObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDZombieObjects1[i].getBehavior("Health").IsDead(null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDZombieObjects1[k] = gdjs.Map000Code.GDZombieObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDZombieObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Map000Code.GDZombieObjects1 */
{for(var i = 0, len = gdjs.Map000Code.GDZombieObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDZombieObjects1[i].getBehavior("Animation").setAnimationName("Dead");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDHandAndGunObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").AmmoQuantity(null) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDHandAndGunObjects1[k] = gdjs.Map000Code.GDHandAndGunObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDHandAndGunObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDHandAndGunObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").IsReadyToShoot(null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDHandAndGunObjects1[k] = gdjs.Map000Code.GDHandAndGunObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDHandAndGunObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(6).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Map000Code.GDHandAndGunObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
gdjs.Map000Code.GDPistolBulletObjects1.length = 0;

{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").FireTowardPosition((( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getPointX("")), (( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getPointY("")) + 5, gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPistolBulletObjects1Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 200, null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").SetAmmoQuantityOp((gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").AmmoQuantity(null)) - 1, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "GunShoot1.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].addForceTowardPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), -400, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects1);
gdjs.copyArray(runtimeScene.getObjects("MobileShootControl"), gdjs.Map000Code.GDMobileShootControlObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDMobileShootControlObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDMobileShootControlObjects1[i].IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDMobileShootControlObjects1[k] = gdjs.Map000Code.GDMobileShootControlObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDMobileShootControlObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDHandAndGunObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").AmmoQuantity(null) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDHandAndGunObjects1[k] = gdjs.Map000Code.GDHandAndGunObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDHandAndGunObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDHandAndGunObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").IsReadyToShoot(null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDHandAndGunObjects1[k] = gdjs.Map000Code.GDHandAndGunObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDHandAndGunObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(6).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Map000Code.GDHandAndGunObjects1 */
/* Reuse gdjs.Map000Code.GDMobileShootControlObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
gdjs.Map000Code.GDPistolBulletObjects1.length = 0;

{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").Fire((( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getPointX("")), (( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getPointY("")) + 5, gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPistolBulletObjects1Objects, (( gdjs.Map000Code.GDMobileShootControlObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDMobileShootControlObjects1[0].StickAngle(null)), 200, null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").SetAmmoQuantityOp((gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").AmmoQuantity(null)) - 1, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "GunShoot1.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].addForceTowardPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), -400, 0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(6).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].rotateTowardPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 360, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(6).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects1);
gdjs.copyArray(runtimeScene.getObjects("MobileShootControl"), gdjs.Map000Code.GDMobileShootControlObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].rotateTowardAngle((( gdjs.Map000Code.GDMobileShootControlObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDMobileShootControlObjects1[0].StickAngle(null)), 360, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("AmmoHUD"), gdjs.Map000Code.GDAmmoHUDObjects1);
gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDAmmoHUDObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDAmmoHUDObjects1[i].getBehavior("Text").setText("Ammo: " + gdjs.evtTools.common.toString((( gdjs.Map000Code.GDHandAndGunObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDHandAndGunObjects1[0].getBehavior("FireBullet").AmmoQuantity(null))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDHandAndGunObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").IsOutOfAmmo(null) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDHandAndGunObjects1[k] = gdjs.Map000Code.GDHandAndGunObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDHandAndGunObjects1.length = k;
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDPlayerObjects1.length;i<l;++i) {
    if ( !(gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDPlayerObjects1[k] = gdjs.Map000Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects1);
/* Reuse gdjs.Map000Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].setPosition((( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getPointX("")) - 1,(( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getPointY("")) + 5);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDPlayerObjects1[k] = gdjs.Map000Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects1);
/* Reuse gdjs.Map000Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].setPosition((( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getPointX("")) + 4,(( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getPointY("")) + 5);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MedicineChest"), gdjs.Map000Code.GDMedicineChestObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects, gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDMedicineChestObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Health").Health(null) < 100 ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDPlayerObjects1[k] = gdjs.Map000Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FlashEffect"), gdjs.Map000Code.GDFlashEffectObjects1);
gdjs.copyArray(runtimeScene.getObjects("HPBar"), gdjs.Map000Code.GDHPBarObjects1);
/* Reuse gdjs.Map000Code.GDMedicineChestObjects1 */
/* Reuse gdjs.Map000Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Map000Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDPlayerObjects1[i].getBehavior("Health").Heal(10, null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDHPBarObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHPBarObjects1[i].SetValue((( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getBehavior("Health").Health(null)), null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDFlashEffectObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDFlashEffectObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;102;20", 0.5, "Flash", "Both", 100, null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDMedicineChestObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDMedicineChestObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("AmmoChest"), gdjs.Map000Code.GDAmmoChestObjects1);
gdjs.copyArray(runtimeScene.getObjects("HandAndGun"), gdjs.Map000Code.GDHandAndGunObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects, gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDAmmoChestObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Map000Code.GDHandAndGunObjects1.length;i<l;++i) {
    if ( gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").AmmoQuantity(null) < 100 ) {
        isConditionTrue_0 = true;
        gdjs.Map000Code.GDHandAndGunObjects1[k] = gdjs.Map000Code.GDHandAndGunObjects1[i];
        ++k;
    }
}
gdjs.Map000Code.GDHandAndGunObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Map000Code.GDAmmoChestObjects1 */
gdjs.copyArray(runtimeScene.getObjects("FlashEffect"), gdjs.Map000Code.GDFlashEffectObjects1);
/* Reuse gdjs.Map000Code.GDHandAndGunObjects1 */
{for(var i = 0, len = gdjs.Map000Code.GDHandAndGunObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").SetAmmoQuantityOp(gdjs.Map000Code.GDHandAndGunObjects1[i].getBehavior("FireBullet").AmmoQuantity(null) + (10), null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDFlashEffectObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDFlashEffectObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("226;226;226", 0.2, "Flash", "Both", 100, null);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDAmmoChestObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDAmmoChestObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GlitchEvent"), gdjs.Map000Code.GDGlitchEventObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects, gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDGlitchEventObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DialogTrigger"), gdjs.Map000Code.GDDialogTriggerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects, gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDDialogTriggerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Map000Code.GDDialogTextObjects1);
/* Reuse gdjs.Map000Code.GDDialogTriggerObjects1 */
{for(var i = 0, len = gdjs.Map000Code.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDDialogTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Map000Code.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDDialogTextObjects1[i].setBBText(((gdjs.Map000Code.GDDialogTriggerObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Map000Code.GDDialogTriggerObjects1[0].getVariables()).getFromIndex(0).getAsString());
}
}

{ //Subevents
gdjs.Map000Code.eventsList4(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Map000Code.GDDialogTextObjects1);
{for(var i = 0, len = gdjs.Map000Code.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Map000Code.GDDialogTextObjects1[i].setCenterXInScene(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) / 2);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Sepia", "opacity", 1 - (( gdjs.Map000Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Map000Code.GDPlayerObjects1[0].getBehavior("Health").Health(null)) / 100);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "WelcomeScreen", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Map000Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("TheEndText"), gdjs.Map000Code.GDTheEndTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDPlayerObjects1Objects, gdjs.Map000Code.mapOfGDgdjs_9546Map000Code_9546GDTheEndTextObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Credits", false);
}
}

}

}

};

gdjs.Map000Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Map000Code.GDTheEndTextObjects1.length = 0;
gdjs.Map000Code.GDTheEndTextObjects2.length = 0;
gdjs.Map000Code.GDTheEndTextObjects3.length = 0;
gdjs.Map000Code.GDPlayerObjects1.length = 0;
gdjs.Map000Code.GDPlayerObjects2.length = 0;
gdjs.Map000Code.GDPlayerObjects3.length = 0;
gdjs.Map000Code.GDPlayerFalledMarkerObjects1.length = 0;
gdjs.Map000Code.GDPlayerFalledMarkerObjects2.length = 0;
gdjs.Map000Code.GDPlayerFalledMarkerObjects3.length = 0;
gdjs.Map000Code.GDMapObjects1.length = 0;
gdjs.Map000Code.GDMapObjects2.length = 0;
gdjs.Map000Code.GDMapObjects3.length = 0;
gdjs.Map000Code.GDParallaxObjects1.length = 0;
gdjs.Map000Code.GDParallaxObjects2.length = 0;
gdjs.Map000Code.GDParallaxObjects3.length = 0;
gdjs.Map000Code.GDBackgroundMapObjects1.length = 0;
gdjs.Map000Code.GDBackgroundMapObjects2.length = 0;
gdjs.Map000Code.GDBackgroundMapObjects3.length = 0;
gdjs.Map000Code.GDCursorObjects1.length = 0;
gdjs.Map000Code.GDCursorObjects2.length = 0;
gdjs.Map000Code.GDCursorObjects3.length = 0;
gdjs.Map000Code.GDFlashEffectObjects1.length = 0;
gdjs.Map000Code.GDFlashEffectObjects2.length = 0;
gdjs.Map000Code.GDFlashEffectObjects3.length = 0;
gdjs.Map000Code.GDHandAndGunObjects1.length = 0;
gdjs.Map000Code.GDHandAndGunObjects2.length = 0;
gdjs.Map000Code.GDHandAndGunObjects3.length = 0;
gdjs.Map000Code.GDAmmoHUDObjects1.length = 0;
gdjs.Map000Code.GDAmmoHUDObjects2.length = 0;
gdjs.Map000Code.GDAmmoHUDObjects3.length = 0;
gdjs.Map000Code.GDReloadMessageObjects1.length = 0;
gdjs.Map000Code.GDReloadMessageObjects2.length = 0;
gdjs.Map000Code.GDReloadMessageObjects3.length = 0;
gdjs.Map000Code.GDPistolBulletObjects1.length = 0;
gdjs.Map000Code.GDPistolBulletObjects2.length = 0;
gdjs.Map000Code.GDPistolBulletObjects3.length = 0;
gdjs.Map000Code.GDZombieObjects1.length = 0;
gdjs.Map000Code.GDZombieObjects2.length = 0;
gdjs.Map000Code.GDZombieObjects3.length = 0;
gdjs.Map000Code.GDPauseTextObjects1.length = 0;
gdjs.Map000Code.GDPauseTextObjects2.length = 0;
gdjs.Map000Code.GDPauseTextObjects3.length = 0;
gdjs.Map000Code.GDGlitchEventObjects1.length = 0;
gdjs.Map000Code.GDGlitchEventObjects2.length = 0;
gdjs.Map000Code.GDGlitchEventObjects3.length = 0;
gdjs.Map000Code.GDHPBarObjects1.length = 0;
gdjs.Map000Code.GDHPBarObjects2.length = 0;
gdjs.Map000Code.GDHPBarObjects3.length = 0;
gdjs.Map000Code.GDMedicineChestObjects1.length = 0;
gdjs.Map000Code.GDMedicineChestObjects2.length = 0;
gdjs.Map000Code.GDMedicineChestObjects3.length = 0;
gdjs.Map000Code.GDAmmoChestObjects1.length = 0;
gdjs.Map000Code.GDAmmoChestObjects2.length = 0;
gdjs.Map000Code.GDAmmoChestObjects3.length = 0;
gdjs.Map000Code.GDMobileMoveControlObjects1.length = 0;
gdjs.Map000Code.GDMobileMoveControlObjects2.length = 0;
gdjs.Map000Code.GDMobileMoveControlObjects3.length = 0;
gdjs.Map000Code.GDMobileShootControlObjects1.length = 0;
gdjs.Map000Code.GDMobileShootControlObjects2.length = 0;
gdjs.Map000Code.GDMobileShootControlObjects3.length = 0;
gdjs.Map000Code.GDDialogTriggerObjects1.length = 0;
gdjs.Map000Code.GDDialogTriggerObjects2.length = 0;
gdjs.Map000Code.GDDialogTriggerObjects3.length = 0;
gdjs.Map000Code.GDDialogTextObjects1.length = 0;
gdjs.Map000Code.GDDialogTextObjects2.length = 0;
gdjs.Map000Code.GDDialogTextObjects3.length = 0;
gdjs.Map000Code.GDStairsMapObjects1.length = 0;
gdjs.Map000Code.GDStairsMapObjects2.length = 0;
gdjs.Map000Code.GDStairsMapObjects3.length = 0;
gdjs.Map000Code.GDMobileExitToMenuButtonObjects1.length = 0;
gdjs.Map000Code.GDMobileExitToMenuButtonObjects2.length = 0;
gdjs.Map000Code.GDMobileExitToMenuButtonObjects3.length = 0;
gdjs.Map000Code.GDMobilePlayerJumpButtonObjects1.length = 0;
gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2.length = 0;
gdjs.Map000Code.GDMobilePlayerJumpButtonObjects3.length = 0;
gdjs.Map000Code.GDLightSourceObjects1.length = 0;
gdjs.Map000Code.GDLightSourceObjects2.length = 0;
gdjs.Map000Code.GDLightSourceObjects3.length = 0;

gdjs.Map000Code.eventsList5(runtimeScene);
gdjs.Map000Code.GDTheEndTextObjects1.length = 0;
gdjs.Map000Code.GDTheEndTextObjects2.length = 0;
gdjs.Map000Code.GDTheEndTextObjects3.length = 0;
gdjs.Map000Code.GDPlayerObjects1.length = 0;
gdjs.Map000Code.GDPlayerObjects2.length = 0;
gdjs.Map000Code.GDPlayerObjects3.length = 0;
gdjs.Map000Code.GDPlayerFalledMarkerObjects1.length = 0;
gdjs.Map000Code.GDPlayerFalledMarkerObjects2.length = 0;
gdjs.Map000Code.GDPlayerFalledMarkerObjects3.length = 0;
gdjs.Map000Code.GDMapObjects1.length = 0;
gdjs.Map000Code.GDMapObjects2.length = 0;
gdjs.Map000Code.GDMapObjects3.length = 0;
gdjs.Map000Code.GDParallaxObjects1.length = 0;
gdjs.Map000Code.GDParallaxObjects2.length = 0;
gdjs.Map000Code.GDParallaxObjects3.length = 0;
gdjs.Map000Code.GDBackgroundMapObjects1.length = 0;
gdjs.Map000Code.GDBackgroundMapObjects2.length = 0;
gdjs.Map000Code.GDBackgroundMapObjects3.length = 0;
gdjs.Map000Code.GDCursorObjects1.length = 0;
gdjs.Map000Code.GDCursorObjects2.length = 0;
gdjs.Map000Code.GDCursorObjects3.length = 0;
gdjs.Map000Code.GDFlashEffectObjects1.length = 0;
gdjs.Map000Code.GDFlashEffectObjects2.length = 0;
gdjs.Map000Code.GDFlashEffectObjects3.length = 0;
gdjs.Map000Code.GDHandAndGunObjects1.length = 0;
gdjs.Map000Code.GDHandAndGunObjects2.length = 0;
gdjs.Map000Code.GDHandAndGunObjects3.length = 0;
gdjs.Map000Code.GDAmmoHUDObjects1.length = 0;
gdjs.Map000Code.GDAmmoHUDObjects2.length = 0;
gdjs.Map000Code.GDAmmoHUDObjects3.length = 0;
gdjs.Map000Code.GDReloadMessageObjects1.length = 0;
gdjs.Map000Code.GDReloadMessageObjects2.length = 0;
gdjs.Map000Code.GDReloadMessageObjects3.length = 0;
gdjs.Map000Code.GDPistolBulletObjects1.length = 0;
gdjs.Map000Code.GDPistolBulletObjects2.length = 0;
gdjs.Map000Code.GDPistolBulletObjects3.length = 0;
gdjs.Map000Code.GDZombieObjects1.length = 0;
gdjs.Map000Code.GDZombieObjects2.length = 0;
gdjs.Map000Code.GDZombieObjects3.length = 0;
gdjs.Map000Code.GDPauseTextObjects1.length = 0;
gdjs.Map000Code.GDPauseTextObjects2.length = 0;
gdjs.Map000Code.GDPauseTextObjects3.length = 0;
gdjs.Map000Code.GDGlitchEventObjects1.length = 0;
gdjs.Map000Code.GDGlitchEventObjects2.length = 0;
gdjs.Map000Code.GDGlitchEventObjects3.length = 0;
gdjs.Map000Code.GDHPBarObjects1.length = 0;
gdjs.Map000Code.GDHPBarObjects2.length = 0;
gdjs.Map000Code.GDHPBarObjects3.length = 0;
gdjs.Map000Code.GDMedicineChestObjects1.length = 0;
gdjs.Map000Code.GDMedicineChestObjects2.length = 0;
gdjs.Map000Code.GDMedicineChestObjects3.length = 0;
gdjs.Map000Code.GDAmmoChestObjects1.length = 0;
gdjs.Map000Code.GDAmmoChestObjects2.length = 0;
gdjs.Map000Code.GDAmmoChestObjects3.length = 0;
gdjs.Map000Code.GDMobileMoveControlObjects1.length = 0;
gdjs.Map000Code.GDMobileMoveControlObjects2.length = 0;
gdjs.Map000Code.GDMobileMoveControlObjects3.length = 0;
gdjs.Map000Code.GDMobileShootControlObjects1.length = 0;
gdjs.Map000Code.GDMobileShootControlObjects2.length = 0;
gdjs.Map000Code.GDMobileShootControlObjects3.length = 0;
gdjs.Map000Code.GDDialogTriggerObjects1.length = 0;
gdjs.Map000Code.GDDialogTriggerObjects2.length = 0;
gdjs.Map000Code.GDDialogTriggerObjects3.length = 0;
gdjs.Map000Code.GDDialogTextObjects1.length = 0;
gdjs.Map000Code.GDDialogTextObjects2.length = 0;
gdjs.Map000Code.GDDialogTextObjects3.length = 0;
gdjs.Map000Code.GDStairsMapObjects1.length = 0;
gdjs.Map000Code.GDStairsMapObjects2.length = 0;
gdjs.Map000Code.GDStairsMapObjects3.length = 0;
gdjs.Map000Code.GDMobileExitToMenuButtonObjects1.length = 0;
gdjs.Map000Code.GDMobileExitToMenuButtonObjects2.length = 0;
gdjs.Map000Code.GDMobileExitToMenuButtonObjects3.length = 0;
gdjs.Map000Code.GDMobilePlayerJumpButtonObjects1.length = 0;
gdjs.Map000Code.GDMobilePlayerJumpButtonObjects2.length = 0;
gdjs.Map000Code.GDMobilePlayerJumpButtonObjects3.length = 0;
gdjs.Map000Code.GDLightSourceObjects1.length = 0;
gdjs.Map000Code.GDLightSourceObjects2.length = 0;
gdjs.Map000Code.GDLightSourceObjects3.length = 0;


return;

}

gdjs['Map000Code'] = gdjs.Map000Code;
