function registerToolboxs () {
    const catalog = window.CFZNOpenBlock.cppBlockDefinitions;
    const blocks = catalog.blocks.map(entry => {
        const fields = Object.entries(entry.fields).map(([name, field]) => `<field name="${name}">${field.values[0]}</field>`).join('');
        const values = Object.entries(entry.inputs).filter(([, input]) => input.kind === 'value').map(([name, input]) => input.types.length === 1 && input.types[0] === 'boolean' ? '' :
            `<value name="${name}"><shadow type="${input.types.includes('string') ? 'text' : 'math_number'}"><field name="${input.types.includes('string') ? 'TEXT' : 'NUM'}">${input.types.includes('string') ? '' : '0'}</field></shadow></value>`).join('');
        return `<block type="${entry.opcode}">${fields}${values}</block>`;
    });
    return `<category name="%{BKY_MINDPLUSCPPCORE_CATEGORY}" id="MINDPLUSCPPCORE_CATEGORY" colour="#59C059" secondaryColour="#46A646">${blocks.join('')}</category>`;
}

export default registerToolboxs;
