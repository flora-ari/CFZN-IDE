function registerToolboxs () {
    return `<category name="%{BKY_MINDPLUSCOMPAT_CATEGORY}" id="MINDPLUSCOMPAT_CATEGORY" colour="#AA278D" secondaryColour="#86206F">
<block type="mindplusCompat_GetSensorList"><field name="Sensor">MQ2</field><field name="PIN">36</field></block>
<block type="mindplusCompat_greaterEqual"><value name="OPERAND1"><shadow type="math_number"><field name="NUM">0</field></shadow></value><value name="OPERAND2"><shadow type="math_number"><field name="NUM">0</field></shadow></value></block>
<block type="mindplusCompat_lessEqual"><value name="OPERAND1"><shadow type="math_number"><field name="NUM">0</field></shadow></value><value name="OPERAND2"><shadow type="math_number"><field name="NUM">0</field></shadow></value></block>
</category>`;
}

export default registerToolboxs;
