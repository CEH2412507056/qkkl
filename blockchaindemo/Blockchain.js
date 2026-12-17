const crypto = require('crypto');
const Block = require('./Block');

// 区块链类：维护区块链表，负责出块、挖矿、哈希计算与链校验
class Blockchain {

    constructor(difficulty = 3) {
        this.difficulty = difficulty;      // 挖矿难度：哈希前导零个数
        this.chain = [this.createGenesisBlock()];
    }

    // 创建创世区块
    createGenesisBlock() {
        return Block.genesis;
    }

    // 获取最新区块
    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    // 计算区块哈希
    calculateHash(index, previousHash, timestamp, data, nonce) {
        const content = `${index}${previousHash}${timestamp}${JSON.stringify(data)}${nonce}`;
        return crypto.createHash('sha256').update(content).digest('hex');
    }

    // 挖矿：不断递增 nonce，直到哈希满足难度要求
    mineBlock(index, previousHash, data) {
        let nonce = 0;
        const timestamp = Date.now();
        const prefix = '0'.repeat(this.difficulty);
        let hash = this.calculateHash(index, previousHash, timestamp, data, nonce);

        while (!hash.startsWith(prefix)) {
            nonce += 1;
            hash = this.calculateHash(index, previousHash, timestamp, data, nonce);
        }

        return new Block(index, previousHash, timestamp, data, hash, nonce);
    }

    // 把一笔业务数据打包上链
    addBlock(data) {
        const latest = this.getLatestBlock();
        const newBlock = this.mineBlock(latest.index + 1, latest.hash, data);
        this.chain.push(newBlock);
        return newBlock;
    }

    // 按索引取区块
    getBlock(index) {
        return this.chain.find(block => block.index === index) || null;
    }

    // 校验整条链是否被篡改
    verifyChain() {
        for (let i = 1; i < this.chain.length; i++) {
            const current = this.chain[i];
            const previous = this.chain[i - 1];
            const recomputed = this.calculateHash(
                current.index,
                current.previousHash,
                current.timestamp,
                current.data,
                current.nonce
            );

            if (current.hash !== recomputed) {
                return { valid: false, index: current.index, reason: '区块哈希不一致，数据可能被篡改' };
            }
            if (current.previousHash !== previous.hash) {
                return { valid: false, index: current.index, reason: '前区块哈希断裂，链结构异常' };
            }
        }
        return { valid: true, length: this.chain.length };
    }
}

module.exports = Blockchain;
