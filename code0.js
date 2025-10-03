gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code = {};
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.localVariables = [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDGroundObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDGroundObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDGroundObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects3= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects1= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects2= [];
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects3= [];


gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").ignoreDefaultControls(true);
}
}
}

}


};gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[k] = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2.length;i<l;++i) {
    if ( !(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_1 = true;
        gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[k] = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
isConditionTrue_1 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down"));
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
isConditionTrue_0 = isConditionTrue_1;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[i].getBehavior("Animation").setAnimationName("Run");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[k] = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
isConditionTrue_0 = isConditionTrue_1;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[i].getBehavior("Animation").setAnimationName("Jump");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_1 = true;
        gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[k] = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
isConditionTrue_0 = isConditionTrue_1;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Ducking");
}
}
}

}


};gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
isConditionTrue_1 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down"));
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
isConditionTrue_0 = isConditionTrue_1;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2);
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length;i<l;++i) {
    if ( !(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isOnFloor()) ) {
        isConditionTrue_1 = true;
        gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[k] = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
isConditionTrue_0 = isConditionTrue_1;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").abortJump();
}
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i].setY(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i].getY() + (10));
}
}
}

}


};gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDCactusObjects2Objects = Hashtable.newFrom({"Cactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects2});
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDDoubleCactusObjects2Objects = Hashtable.newFrom({"DoubleCactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects2});
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDTripleSmallCactusObjects2Objects = Hashtable.newFrom({"TripleSmallCactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects2});
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDSmallCactusObjects2Objects = Hashtable.newFrom({"SmallCactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects2});
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDDoubleSmallCactusObjects2Objects = Hashtable.newFrom({"DoubleSmallCactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects2});
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDTripleSmallCactusObjects2Objects = Hashtable.newFrom({"TripleSmallCactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects2});
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDPterodactylObjects1Objects = Hashtable.newFrom({"Pterodactyl": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1});
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9383804);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SpawnPoint"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2);
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDCactusObjects2Objects, (( gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2.length === 0 ) ? 0 :gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2[0].getPointX("")), 450, "");
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects2[i].getBehavior("Resizable").setSize(35, 67);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9384932);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SpawnPoint"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2);
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDDoubleCactusObjects2Objects, (( gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2.length === 0 ) ? 0 :gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2[0].getPointX("")), 450, "");
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects2[i].getBehavior("Resizable").setSize(71, 67);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9386620);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SpawnPoint"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2);
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDTripleSmallCactusObjects2Objects, (( gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2.length === 0 ) ? 0 :gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2[0].getPointX("")), 450, "");
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects2[i].getBehavior("Resizable").setSize(97, 67);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9388524);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SpawnPoint"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2);
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDSmallCactusObjects2Objects, (( gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2.length === 0 ) ? 0 :gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2[0].getPointX("")), 465, "");
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects2[i].getBehavior("Resizable").setSize(20, 52);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9390188);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SpawnPoint"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2);
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDDoubleSmallCactusObjects2Objects, (( gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2.length === 0 ) ? 0 :gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2[0].getPointX("")), 465, "");
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects2[i].getBehavior("Resizable").setSize(40, 52);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9392132);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SpawnPoint"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2);
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDTripleSmallCactusObjects2Objects, (( gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2.length === 0 ) ? 0 :gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2[0].getPointX("")), 465, "");
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects2[i].getBehavior("Resizable").setSize(60, 52);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9394148);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SpawnPoint"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects1);
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDPterodactylObjects1Objects, (( gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects1.length === 0 ) ? 0 :gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects1[0].getPointX("")), gdjs.randomInRange(310, 420), "");
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1[i].getBehavior("Resizable").setSize(55, 64);
}
}
}

}


};gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__RepeatEveryXSeconds__Repeat.func(runtimeScene, "Cactoid", gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)), null);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(gdjs.randomInRange(0, 6));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.randomInRange(0.8, 2));
}

{ //Subevents
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("DoubleCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("DoubleSmallCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Pterodactyl"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1);
gdjs.copyArray(runtimeScene.getObjects("SmallCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("TripleCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("TripleSmallCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1);
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1[i].setX(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1[i].getX() - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))));
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1[i].setX(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1[i].getX() - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))));
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1[i].setX(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1[i].getX() - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))));
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1[i].setX(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1[i].getX() - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))));
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1[i].setX(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1[i].getX() - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))));
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1[i].setX(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1[i].getX() - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))));
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1[i].setX(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1[i].getX() - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))));
}
}
}

}


};gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1});
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDSmallCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDDoubleSmallCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDTripleSmallCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDDoubleCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDTripleCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDPterodactylObjects1Objects = Hashtable.newFrom({"Cactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1, "SmallCactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1, "DoubleSmallCactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1, "TripleSmallCactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1, "DoubleCactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1, "TripleCactus": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1, "Pterodactyl": gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1});
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList6 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("DoubleCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("DoubleSmallCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Pterodactyl"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1);
gdjs.copyArray(runtimeScene.getObjects("SmallCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("TripleCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("TripleSmallCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDPlayerObjects1Objects, gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.mapOfGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDSmallCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDDoubleSmallCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDTripleSmallCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDDoubleCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDTripleCactusObjects1ObjectsGDgdjs_9546Game_959532Endless_959532Runner_959532_959540khung_959532long_959541Code_9546GDPterodactylObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9397260);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(true);
}
}

}


};gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9398380);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Pterodactyl"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1);
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Dead");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(0);
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").abortJump();
}
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").setMaxFallingSpeed(0, false);
}
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1[i].clearForces();
}
}
}

}


};gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9402324);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9403076);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("DoubleCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("DoubleSmallCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("HundredsPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects1);
gdjs.copyArray(runtimeScene.getObjects("OnesPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Pterodactyl"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1);
gdjs.copyArray(runtimeScene.getObjects("SmallCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("TenThousandsPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects1);
gdjs.copyArray(runtimeScene.getObjects("TensPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects1);
gdjs.copyArray(runtimeScene.getObjects("ThousandsPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects1);
gdjs.copyArray(runtimeScene.getObjects("TripleCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1);
gdjs.copyArray(runtimeScene.getObjects("TripleSmallCactus"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1);
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").setMaxFallingSpeed(1000, false);
}
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1[i].getBehavior("Animation").resumeAnimation();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(0);
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects1[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(false);
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects1[i].setX(760);
}
}
}

}


};gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__RepeatEveryXSeconds__Repeat.func(runtimeScene, "Score", 0.08, null);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).add(1);
}
}

}


};gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("OnesPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2);
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(5))));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList9(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() > 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9409476);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("OnesPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2);
gdjs.copyArray(runtimeScene.getObjects("TensPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects2);
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2[i].setX(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2[i].getX() - (22));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() > 99);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9410756);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HundredsPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects2);
gdjs.copyArray(runtimeScene.getObjects("OnesPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2);
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2[i].setX(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2[i].getX() - (22));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() > 999);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9412140);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("OnesPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2);
gdjs.copyArray(runtimeScene.getObjects("ThousandsPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects2);
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2[i].setX(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2[i].getX() - (22));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() > 9999);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
isConditionTrue_0 = isConditionTrue_1;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("OnesPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects1);
gdjs.copyArray(runtimeScene.getObjects("TenThousandsPlace"), gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects1);
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects1.length ;i < len;++i) {
    gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects1[i].setX(gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects1[i].getX() - (22));
}
}
}

}


};gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList11 = function(runtimeScene) {

{


gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList0(runtimeScene);
}


{


gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList1(runtimeScene);
}


{


gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList2(runtimeScene);
}


{


gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList4(runtimeScene);
}


{


gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList5(runtimeScene);
}


{


gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList6(runtimeScene);
}


{


gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList7(runtimeScene);
}


{


gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList8(runtimeScene);
}


{


gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList10(runtimeScene);
}


};

gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDGroundObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDGroundObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDGroundObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects3.length = 0;

gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.eventsList11(runtimeScene);
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPlayerObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDGroundObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDGroundObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDGroundObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSmallCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleSmallCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleSmallCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDDoubleCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTripleCactusObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDPterodactylObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDSpawnPointObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDOnesPlaceObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTensPlaceObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDHundredsPlaceObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDThousandsPlaceObjects3.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects1.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects2.length = 0;
gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code.GDTenThousandsPlaceObjects3.length = 0;


return;

}

gdjs['Game_32Endless_32Runner_32_40khung_32long_41Code'] = gdjs.Game_32Endless_32Runner_32_40khung_32long_41Code;
