const Block = require("./Block");
const Blockchain = require("./Blockchain");

console.log("====区块链测试开始========");

try {
    // 1. 测试创世区块
    console.log("1. 测试创世区块:");
    const genesis = Block.genesis;
    console.log("--索引: ", genesis.index);
    console.log("--数据: ", genesis.data);
    console.log("--哈希值: ", genesis.hash);
    console.log("--时间戳: ", genesis.timestamp);
    console.log("--nonce: ", genesis.nonce);

    // 2. 测试新增区块上链
    console.log("\n2. 测试新增区块上链:");
    const chain = new Blockchain(2);
    const block1 = chain.addBlock({ type: 'product', payload: { code: 'SP001', name: '测试商品' } });
    const block2 = chain.addBlock({ type: 'transfer', payload: { fromRole: '生产商', toRole: '仓储方' } });
    console.log("--链长度: ", chain.chain.length);
    console.log("--最新区块索引: ", chain.getLatestBlock().index);
    console.log("--区块1哈希: ", block1.hash);
    console.log("--区块2哈希: ", block2.hash);

    // 3. 测试链完整性校验
    console.log("\n3. 测试链完整性校验:");
    const result = chain.verifyChain();
    console.log("--校验结果: ", result.valid ? '链完整有效' : '链被篡改');
    console.log("--区块数量: ", result.length);
} catch (error) {
    console.log(error);
}
