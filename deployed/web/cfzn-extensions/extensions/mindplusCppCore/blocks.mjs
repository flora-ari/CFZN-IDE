// Site-owned definitions for the fixed reviewed C3 ABI. No Arduino factory patch or fallback generator.
function registerBlocks (Blockly) {
    const catalog = window.CFZNOpenBlock.cppBlockDefinitions;
    if (!catalog || catalog.schemaVersion !== 1) throw new Error('C3 核心积木定义清单未就绪。');
    for (const entry of catalog.blocks) {
        if (entry.opcode === 'control_if_else_special') {
            Blockly.Blocks[entry.opcode] = {
                init: function () {
                    this.cppInitializing_ = true;
                    const options = [];
                    for (let i = 1; i <= 32; i++) { options.push([`${i} 个条件`, `${i}e`]); if (i >= 2) options.push([`${i - 1} 个条件及否则`, String(i)]); }
                    this.branchCount_ = '1e';
                    this.appendDummyInput().appendField('条件分支').appendField(new Blockly.FieldDropdown(options, value => {
                        const previousGroup = Blockly.Events.getGroup();
                        if (!previousGroup && Blockly.Events.recordUndo) Blockly.Events.setGroup(true);
                        const group = Blockly.Events.getGroup();
                        try {
                            const before = Blockly.Xml.domToText(this.mutationToDom());
                            this.updateShape_(value);
                            Blockly.Events.setGroup(group);
                            const after = Blockly.Xml.domToText(this.mutationToDom());
                            if (before !== after && Blockly.Events.isEnabled()) Blockly.Events.fire(new Blockly.Events.BlockChange(this, 'mutation', null, before, after));
                            // Native onItemSelected emits the field change in this same
                            // group and closes it after the menu action completes.
                            return value;
                        } catch (error) { Blockly.Events.setGroup(previousGroup); throw error; }
                    }), 'COUNT');
                    this.setColour('#FFAB19', '#CF8B17'); this.setPreviousStatement(true); this.setNextStatement(true); this.updateShape_('1e');
                    this.cppInitializing_ = false;
                },
                updateShape_: function (value) {
                    this.branchCount_ = value;
                    const group = Blockly.Events.getGroup();
                    const count = parseInt(value, 10), hasElse = !String(value).includes('e');
                    for (let i = 0; i < 32; i++) {
                        const suffix = i ? String(i + 1) : '', condition = 'CONDITION' + suffix, body = 'SUBSTACK' + suffix;
                        const active = i < count, needsCondition = active && !(hasElse && i === count - 1);
                        if (!needsCondition && this.getInput(condition)) {
                            const input = this.getInput(condition), child = this.getInputTargetBlock(condition), automatic = child?.isShadow(), undo = Blockly.Events.recordUndo;
                            input.connection.setShadowDom(null);
                            if (automatic) Blockly.Events.recordUndo = false;
                            try { if (automatic) child.dispose(false); this.removeInput(condition); } finally { Blockly.Events.recordUndo = undo; Blockly.Events.setGroup(group); }
                        }
                        if (!active && this.getInput(body)) { Blockly.Events.setGroup(group); this.removeInput(body); Blockly.Events.setGroup(group); }
                        if (needsCondition && !this.getInput(condition)) {
                            const input = this.appendValueInput(condition).setCheck(['Boolean', 'Number']).appendField(i ? '否则如果' : '如果');
                            // The reviewed empty-condition default is false. Keep a real
                            // zero shadow so native enable/disable can traverse this input.
                            const dom = document.createElement('shadow'), field = document.createElement('field');
                            dom.setAttribute('type', 'math_number'); field.setAttribute('name', 'NUM'); field.textContent = '0'; dom.appendChild(field);
                            input.connection.setShadowDom(dom.cloneNode(true));
                            // Parent CREATE will serialize this entire initial subtree.
                            // Its child MOVE must not reach the VM before that parent exists.
                            if (this.cppInitializing_) Blockly.Events.disable();
                            const undo = Blockly.Events.recordUndo; Blockly.Events.recordUndo = false;
                            try { const shadow = Blockly.Xml.domToBlock(dom, this.workspace); input.connection.connect(shadow.outputConnection); }
                            finally { Blockly.Events.recordUndo = undo; if (this.cppInitializing_) Blockly.Events.enable(); Blockly.Events.setGroup(group); }
                        }
                        if (active && !this.getInput(body)) this.appendStatementInput(body).appendField(needsCondition ? '那么' : '否则');
                        if (needsCondition && this.getInput(body)) this.moveInputBefore(condition, body);
                    }
                },
                mutationToDom: function () { const element = document.createElement('mutation'); element.setAttribute('count', this.branchCount_); return element; },
                domToMutation: function (element) { const value = element.getAttribute('count'); if (!/^(?:[1-9]|[12]\d|3[0-2])e?$/.test(value)) throw new Error('C3 条件分支数量无效。'); this.updateShape_(value); this.setFieldValue(value, 'COUNT'); },
            };
            continue;
        }
        Blockly.Blocks[entry.opcode] = { init: function () {
            const args = [], words = [entry.label];
            const add = (name, arg) => { args.push(arg); words.push(name, '%' + args.length); };
            if (entry.symbolField) add(entry.symbolField, {type: 'field_variable', name: entry.symbolField, variable: '文本', variableTypes: [''], defaultType: ''});
            for (const [name, field] of Object.entries(entry.fields)) add(name, {type: 'field_dropdown', name, options: field.values.map(value => [({first:'开头',last:'末尾',Integer:'整数',Decimal:'小数'})[value] || value, value])});
            for (const [name, input] of Object.entries(entry.inputs)) add(name, {type: input.kind === 'statement' ? 'input_statement' : 'input_value', name,
                ...(input.kind === 'value' ? {check: input.types.map(type => ({number:'Number',string:'String',boolean:'Boolean','list-string':'Array'})[type])} : {})});
            const color = entry.opcode.startsWith('control_') ? ['#FFAB19','#CF8B17'] : entry.opcode.startsWith('data_') ? ['#FF8C1A','#DB6E00'] : ['#59C059','#46A646'];
            this.jsonInit({message0: words.join(' '), args0: args, colour: color[0], secondaryColour: color[1], extensions: [entry.shape === 'statement' ? 'shape_statement' : 'output_' + entry.shape]});
            if (entry.opcode === 'control_loop') this.setNextStatement(false);
        }};
    }
    return Blockly;
}

export default registerBlocks;
