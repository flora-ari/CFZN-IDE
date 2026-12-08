function registerGenerators (Blockly) {
    Blockly.Arduino.mindplusCompat_GetSensorList = function (block) {
        const pin = String(block.getFieldValue('PIN'));
        if (!Blockly.Device.getPinOptions('arduino_pin_readAnalogPin').some(option => String(option[1]) === pin)) {
            throw new Error('兼容传感器的模拟引脚不受当前主控支持。');
        }
        return [`analogRead(${pin})`, Blockly.Arduino.ORDER_ATOMIC];
    };
    const comparison = function (block, operator) {
        const Arduino = Blockly.Arduino;
        const argument = name => {
            const target = block.getInputTargetBlock(name);
            const code = Arduino.valueToCode(block, name, Arduino.ORDER_RELATIONAL) || '0';
            if (!target || target.type !== 'text') return code;
            // Mind+ 1.8.1 Operator.getOpParameters: text literals are coerced for
            // C++ comparison; the stored/UI text remains untouched, including ''.
            let text = code.slice(1, -1);
            if (text === '') text = '0';
            if (!isNaN(Number(text))) return String(Number(text));
            if (text[0] === '\\' && text[text.length - 1] === '"') return text.slice(1, -2) + '"';
            return '"' + text + '"';
        };
        return [`${argument('OPERAND1')} ${operator} ${argument('OPERAND2')}`, Arduino.ORDER_RELATIONAL];
    };
    Blockly.Arduino.mindplusCompat_greaterEqual = block => comparison(block, '>=');
    Blockly.Arduino.mindplusCompat_lessEqual = block => comparison(block, '<=');
    return Blockly;
}

export default registerGenerators;
