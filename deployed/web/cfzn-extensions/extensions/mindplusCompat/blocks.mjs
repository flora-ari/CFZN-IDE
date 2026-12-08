// Site-owned compatibility definitions. Project-supplied extension code is never executed.
function registerBlocks (Blockly) {
    const pins = () => Blockly.Device.getPinOptions('arduino_pin_readAnalogPin');
    Blockly.Blocks.mindplusCompat_GetSensorList = {init: function () {
        this.jsonInit({message0: Blockly.Msg.MINDPLUSCOMPAT_SENSOR, args0: [
            {type: 'field_dropdown', name: 'Sensor', options: [['光敏传感器', 'LightSensor'], ['雨水传感器', 'rainSensor'], ['模拟气体', 'MQ2']]},
            {type: 'field_dropdown', name: 'PIN', options: pins}
        ], colour: '#AA278D', secondaryColour: '#86206F', extensions: ['output_number']});
    }};
    Blockly.Blocks.mindplusCompat_greaterEqual = {init: function () {
        this.jsonInit({message0: '%1 ≥ %2', args0: [
            {type: 'input_value', name: 'OPERAND1'}, {type: 'input_value', name: 'OPERAND2'}
        ], colour: '#59C059', secondaryColour: '#46A646', extensions: ['output_boolean']});
    }};
    Blockly.Blocks.mindplusCompat_lessEqual = {init: function () {
        this.jsonInit({message0: '%1 ≤ %2', args0: [
            {type: 'input_value', name: 'OPERAND1'}, {type: 'input_value', name: 'OPERAND2'}
        ], colour: '#59C059', secondaryColour: '#46A646', extensions: ['output_boolean']});
    }};
    return Blockly;
}

export default registerBlocks;
