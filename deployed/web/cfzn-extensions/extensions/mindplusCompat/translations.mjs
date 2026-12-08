function registerBlocksMessages (Blockly) {
    for (const locale of Object.keys(Blockly.ScratchMsgs.locales)) {
        const chinese = locale.startsWith('zh');
        Object.assign(Blockly.ScratchMsgs.locales[locale], {
            MINDPLUSCOMPAT_CATEGORY: chinese ? 'Mind+ 兼容积木' : 'Mind+ compatibility',
            MINDPLUSCOMPAT_SENSOR: chinese ? '读取 %1 模拟引脚 %2' : 'read %1 analog pin %2'
        });
    }
    return Blockly;
}

export default registerBlocksMessages;
