const express = require('express');
const cors = require('cors');
const Blockchain = require('./Blockchain');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// 区块链实例
const blockchain = new Blockchain(3);

// 内存业务存储（课程 demo：重启后数据清空，链回到创世区块）
const products = [];        // 商品建档
const certificates = [];     // 单证
const transfers = [];        // 流转记录

// 模拟区块链节点
const nodes = [
    { id: 'N001', name: '生产节点', address: '127.0.0.1:3001', role: '生产商', online: true, peerCount: 6 },
    { id: 'N002', name: '加工节点', address: '127.0.0.1:3002', role: '加工商', online: true, peerCount: 6 },
    { id: 'N003', name: '仓储节点', address: '127.0.0.1:3003', role: '仓储方', online: true, peerCount: 5 },
    { id: 'N004', name: '物流节点', address: '127.0.0.1:3004', role: '物流商', online: false, peerCount: 3 },
    { id: 'N005', name: '销售节点', address: '127.0.0.1:3005', role: '销售商', online: true, peerCount: 4 },
    { id: 'N006', name: '监管节点', address: '127.0.0.1:3006', role: '监管方', online: true, peerCount: 6 }
];

// 根据商品编号找商品
function findProduct(code) {
    return products.find(item => item.code === code);
}

// ---------- 商品建档 ----------
// 商品列表
app.get('/api/products', (req, res) => {
    res.json(products);
});

// 商品建档（打包上链）
app.post('/api/products', (req, res) => {
    const { code, name, origin, batch, producer } = req.body || {};
    if (!code || !name) {
        return res.status(400).json({ message: '商品编号和名称不能为空' });
    }
    if (findProduct(code)) {
        return res.status(409).json({ message: '该商品编号已存在' });
    }

    const product = {
        code,
        name,
        origin: origin || '',
        batch: batch || '',
        producer: producer || '',
        createdAt: Date.now(),
        status: '已上链'
    };
    products.push(product);

    const block = blockchain.addBlock({ type: 'product', payload: product });
    res.status(201).json({ product, block });
});

// 商品详情（含单证、流转记录）
app.get('/api/products/:code', (req, res) => {
    const product = findProduct(req.params.code);
    if (!product) {
        return res.status(404).json({ message: '商品不存在' });
    }
    res.json({
        product,
        certificates: certificates.filter(c => c.productCode === product.code),
        transfers: transfers.filter(t => t.productCode === product.code)
    });
});

// ---------- 单证 ----------
// 某商品的单证列表
app.get('/api/products/:code/certificates', (req, res) => {
    res.json(certificates.filter(c => c.productCode === req.params.code));
});

// 单证上传（打包上链）
app.post('/api/products/:code/certificates', (req, res) => {
    const product = findProduct(req.params.code);
    if (!product) {
        return res.status(404).json({ message: '商品不存在，无法上传单证' });
    }
    const { type, title, uploader, fileHash } = req.body || {};
    if (!title) {
        return res.status(400).json({ message: '单证标题不能为空' });
    }

    const certificate = {
        id: 'C' + Date.now(),
        productCode: product.code,
        type: type || '合格证',
        title,
        uploader: uploader || '',
        fileHash: fileHash || '',
        timestamp: Date.now()
    };
    certificates.push(certificate);

    const block = blockchain.addBlock({ type: 'certificate', payload: certificate });
    res.status(201).json({ certificate, block });
});

// ---------- 流转上链 ----------
// 某商品的流转记录
app.get('/api/products/:code/transfers', (req, res) => {
    res.json(transfers.filter(t => t.productCode === req.params.code));
});

// 流转上链（打包上链）
app.post('/api/products/:code/transfer', (req, res) => {
    const product = findProduct(req.params.code);
    if (!product) {
        return res.status(404).json({ message: '商品不存在，无法登记流转' });
    }
    const { fromRole, toRole, location, note, operator } = req.body || {};
    if (!toRole) {
        return res.status(400).json({ message: '下一环节角色不能为空' });
    }

    const transfer = {
        id: 'T' + Date.now(),
        productCode: product.code,
        fromRole: fromRole || '生产商',
        toRole,
        location: location || '',
        note: note || '',
        operator: operator || '',
        timestamp: Date.now()
    };
    transfers.push(transfer);

    const block = blockchain.addBlock({ type: 'transfer', payload: transfer });
    res.status(201).json({ transfer, block });
});

// ---------- 溯源查询 ----------
// 溯源时间轴：合并单证与流转记录，按时间升序
app.get('/api/trace/:code', (req, res) => {
    const product = findProduct(req.params.code);
    if (!product) {
        return res.status(404).json({ message: '商品不存在' });
    }

    const certs = certificates
        .filter(c => c.productCode === product.code)
        .map(c => ({
            kind: 'certificate',
            time: c.timestamp,
            title: c.title,
            desc: `类型：${c.type}；上传方：${c.uploader || '未知'}`,
            hash: c.fileHash
        }));

    const flow = transfers
        .filter(t => t.productCode === product.code)
        .map(t => ({
            kind: 'transfer',
            time: t.timestamp,
            title: `${t.fromRole} → ${t.toRole}`,
            desc: `地点：${t.location || '未知'}；备注：${t.note || '无'}；经办人：${t.operator || '未知'}`,
            hash: ''
        }));

    const timeline = [...certs, ...flow].sort((a, b) => a.time - b.time);
    res.json({ product, timeline });
});

// ---------- 节点与区块 ----------
app.get('/api/nodes', (req, res) => {
    res.json(nodes);
});

app.get('/api/blocks', (req, res) => {
    res.json(blockchain.chain);
});

app.get('/api/blocks/:index', (req, res) => {
    const block = blockchain.getBlock(Number(req.params.index));
    if (!block) {
        return res.status(404).json({ message: '区块不存在' });
    }
    res.json(block);
});

// 链完整性校验
app.get('/api/chain/verify', (req, res) => {
    res.json(blockchain.verifyChain());
});

app.listen(PORT, () => {
    console.log(`区块链后端服务已启动：http://localhost:${PORT}`);
});
