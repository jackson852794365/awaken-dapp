import { useState, useEffect } from "react";

// 模拟合约数据 (部署后替换为真实的合约读取)
// 这些数据展示了 AWAKEN Hook 合约的各种状态
export interface ContractData {
  dormantEnergy: string;       // 休眠池 ETH 余额
  isDormant: boolean;          // 是否处于深度休眠
  blocksSinceLastTrade: number; // 距上次交易的区块数
  currentSupply: string;       // 当前流通量
  totalMinted: string;         // 总铸造量
  totalBurned: string;         // 总销毁量
  baseReserve: string;         // 基础储备 ETH
  totalAwakenings: number;     // 历史唤醒次数
  pendingReward: string;       // 当前可领取的唤醒奖励
  currentAwakener: string;     // 当前觉醒者
  isHaloActive: boolean;       // 光环是否激活
  feeRate: number;             // 当前费率 (bps)
}

export function useContractData() {
  const [data, setData] = useState<ContractData>({
    dormantEnergy: "2.847",
    isDormant: true,
    blocksSinceLastTrade: 8432,
    currentSupply: "4,521,300",
    totalMinted: "5,200,000",
    totalBurned: "678,700",
    baseReserve: "12.5",
    totalAwakenings: 7,
    pendingReward: "2.278",
    currentAwakener: "0x0000...0000",
    isHaloActive: false,
    feeRate: 30,
  });

  // 模拟实时更新
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => ({
        ...prev,
        blocksSinceLastTrade: prev.blocksSinceLastTrade + 1,
        dormantEnergy: (parseFloat(prev.dormantEnergy) + 0.0001).toFixed(4),
        pendingReward: ((parseFloat(prev.dormantEnergy) + 0.0001) * 0.8).toFixed(4),
      }));
    }, 12000); // 每 12 秒 (约 1 个区块)

    return () => clearInterval(interval);
  }, []);

  return data;
}
