gdjs.BaseMapCode = {};
gdjs.BaseMapCode.localVariables = [];
gdjs.BaseMapCode.idToCallbackMap = new Map();


gdjs.BaseMapCode.eventsList0 = function(runtimeScene) {

};

gdjs.BaseMapCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();


gdjs.BaseMapCode.eventsList0(runtimeScene);


return;

}

gdjs['BaseMapCode'] = gdjs.BaseMapCode;
