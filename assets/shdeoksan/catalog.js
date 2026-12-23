// 上海德欧隆公司介绍，第 10 页「氢能应用」。图片展示应用部位。
const shdeoksanProducts = [
    {
        model: 'Hernon 394', name: '双极板粘接胶', photo: 'bond', caption: '双极板叠装示意',
        description: '用于燃料电池双极板之间的粘接。询价时请注明板材、表面处理方式和粘接面积，以便核对材料相容性与固化条件。',
        application: '双极板粘接', target: '双极板接合面', aliases: 'adhesive bonding'
    },
    {
        model: 'N5988L', name: '双极板密封胶', photo: 'seal', caption: '双极板密封路径示意',
        description: '用于双极板密封。资料列出 CIPG 和 FIPG 两种成型方式。询价时请提供密封槽尺寸、装配方式及工作介质。',
        application: '双极板密封', target: '双极板密封区域', aliases: 'CIPG FIPG gasket sealant',
        process: 'CIPG / FIPG'
    },
    {
        model: 'Hernon 994', name: '石墨板浸渍堵漏剂', photo: 'impregnation', caption: '双极板在燃料电池中的位置示意',
        description: '用于浸渍石墨板，封堵材料中的微孔。询价时请注明石墨牌号、板厚和气密性要求，并确认浸渍后的清洗需求。',
        application: '石墨板浸渍', target: '石墨板微孔', aliases: 'graphite porosity impregnation'
    },
    {
        model: 'Hernon 381001', name: '浸渍后表面清洗剂', photo: 'clean', caption: '板件表面示意',
        description: '用于清除浸渍后残留在板件表面的多余堵漏剂。请提供所用堵漏剂型号、板材及后续加工要求，以便核对清洗条件。',
        application: '浸渍后清洗', target: '表面多余堵漏剂', aliases: 'surface cleaner sealant residue'
    }
].map(p => ({
    id: 'shdeoksan-' + p.photo, category: 'plateMaterials', folder: 'shdeoksan',
    name: p.model + ' ' + p.name, subtitle: 'SHDEOKSAN · 上海德欧隆', badge: '双极板材料',
    aliases: '双极板材料 bipolar plate materials 德欧隆 ' + p.aliases,
    icon: 'fa-layer-group', description: p.description,
    photos: {[p.photo]: p.caption}, pages: [10], manual: '上海德欧隆《公司介绍》· 氢能应用',
    specs: [
        {key: '型号', val: p.model}, {key: '应用工序', val: p.application},
        {key: '作用对象', val: p.target},
        ...(p.process ? [{key: '成型方式', val: p.process}] : []),
        {key: '技术资料说明', val: '具体性能与使用条件请以对应型号的技术数据表（TDS）为准。'}
    ]
}));
