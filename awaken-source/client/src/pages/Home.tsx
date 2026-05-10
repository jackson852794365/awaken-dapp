import { useState } from "react";
import { useWallet } from "@/hooks/useWallet";
import { useContractData } from "@/hooks/useContractData";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Wallet, Zap, TrendingDown, Clock, Trophy, Shield } from "lucide-react";
import { toast } from "sonner";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663642448500/4C8yN43kCHBPtnyeyM7cwi/hero-bg-gtJ43ML5RAQ3B3TcUq6uJu.webp";
const ENERGY_CORE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663642448500/4C8yN43kCHBPtnyeyM7cwi/energy-core-VoCWmL6VGeh9KMdSLqx2LE.webp";
const AWAKENING_BURST = "https://d2xsxph8kpxj0f.cloudfront.net/310519663642448500/4C8yN43kCHBPtnyeyM7cwi/awakening-burst-b7TLm9CTH2CYV2oXeDvYqw.webp";

export default function Home() {
  const { wallet, connect, disconnect, isConnecting } = useWallet();
  const contractData = useContractData();
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState("");

  const handleTrade = () => {
    if (!wallet.isConnected) {
      toast.error("请先连接钱包");
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      toast.error("请输入有效金额");
      return;
    }
    toast.success(
      activeTab === "buy"
        ? `正在买入 AWAKEN... (交易将通过 Router 合约执行)`
        : `正在卖出 AWAKEN... (交易将通过 Router 合约执行)`
    );
    setAmount("");
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="fixed inset-0 z-0 bg-[#050a15]/60" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-border/30 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <Zap className="w-6 h-6 text-primary" />
          <h1
            className="text-xl font-bold tracking-wider text-primary text-glow-cyan"
            style={{ fontFamily: "var(--font-display)" }}
          >
            AWAKEN
          </h1>
        </div>

        {wallet.isConnected ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              {wallet.balance} ETH
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={disconnect}
              className="border-primary/40 text-primary hover:bg-primary/10"
            >
              {wallet.address?.slice(0, 6)}...{wallet.address?.slice(-4)}
            </Button>
          </div>
        ) : (
          <Button
            onClick={connect}
            disabled={isConnecting}
            className="bg-primary/20 border border-primary/50 text-primary hover:bg-primary/30 glow-cyan"
          >
            <Wallet className="w-4 h-4 mr-2" />
            {isConnecting ? "连接中..." : "连接钱包"}
          </Button>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-10 container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Energy Core + Dormant Pool Info */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center">
            {/* Energy Core Visual */}
            <motion.div
              className="relative w-64 h-64 md:w-80 md:h-80 mb-8"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src={contractData.isDormant ? ENERGY_CORE : AWAKENING_BURST}
                alt="Energy Core"
                className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,240,255,0.3)]"
              />
            </motion.div>

            {/* Status Badge */}
            <div className="mb-6">
              {contractData.isDormant ? (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/40 bg-accent/10 text-accent text-sm font-semibold animate-pulse-glow" style={{ fontFamily: "var(--font-display)" }}>
                  <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                  DORMANT — 等待唤醒
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/40 bg-primary/10 text-primary text-sm font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  ACTIVE — 池子活跃中
                </span>
              )}
            </div>

            {/* Dormant Energy Pool - The Jackpot */}
            <motion.div
              className="w-full max-w-md p-6 rounded-xl border border-accent/30 bg-card/60 backdrop-blur-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-5 h-5 text-accent" />
                <h2
                  className="text-lg font-semibold text-accent text-glow-amber"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  唤醒奖金池
                </h2>
              </div>

              <div className="text-center py-4">
                <p
                  className="text-4xl md:text-5xl font-black text-accent text-glow-amber"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {contractData.pendingReward} ETH
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  第一个交易者将获得全部奖金
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-border/30">
                <div>
                  <p className="text-xs text-muted-foreground">休眠池总量</p>
                  <p className="text-sm font-semibold text-foreground">
                    {contractData.dormantEnergy} ETH
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">历史唤醒次数</p>
                  <p className="text-sm font-semibold text-foreground">
                    {contractData.totalAwakenings} 次
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Status Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-md mt-6">
              <StatusCard
                icon={<Clock className="w-4 h-4" />}
                label="沉寂区块"
                value={contractData.blocksSinceLastTrade.toLocaleString()}
                highlight={contractData.isDormant}
              />
              <StatusCard
                icon={<TrendingDown className="w-4 h-4" />}
                label="流通量"
                value={contractData.currentSupply}
              />
              <StatusCard
                icon={<Shield className="w-4 h-4" />}
                label="储备 ETH"
                value={contractData.baseReserve}
              />
              <StatusCard
                icon={<Zap className="w-4 h-4" />}
                label="费率"
                value={`${(contractData.feeRate / 100).toFixed(2)}%`}
              />
            </div>
          </div>

          {/* Right: Trade Panel */}
          <div className="lg:col-span-5">
            <motion.div
              className="p-6 rounded-xl border border-border/50 bg-card/70 backdrop-blur-md"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h2
                className="text-lg font-semibold mb-6 text-foreground"
                style={{ fontFamily: "var(--font-display)" }}
              >
                交易 AWAKEN
              </h2>

              {/* Tab Switch */}
              <div className="flex gap-2 mb-6 p-1 rounded-lg bg-muted/50">
                <button
                  onClick={() => setActiveTab("buy")}
                  className={`flex-1 py-2.5 rounded-md text-sm font-medium transition-all ${
                    activeTab === "buy"
                      ? "bg-primary/20 text-primary border border-primary/40 glow-cyan"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  买入
                </button>
                <button
                  onClick={() => setActiveTab("sell")}
                  className={`flex-1 py-2.5 rounded-md text-sm font-medium transition-all ${
                    activeTab === "sell"
                      ? "bg-accent/20 text-accent border border-accent/40 glow-amber"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  卖出
                </button>
              </div>

              {/* Input */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">
                    {activeTab === "buy" ? "支付 ETH 数量" : "卖出 AWAKEN 数量"}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.0"
                      className="w-full px-4 py-3 rounded-lg bg-input border border-border/50 text-foreground text-lg font-medium focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      {activeTab === "buy" ? "ETH" : "AWAKEN"}
                    </span>
                  </div>
                </div>

                {/* Quick Amount Buttons */}
                {activeTab === "buy" && (
                  <div className="flex gap-2">
                    {["0.1", "0.5", "1.0", "2.0"].map((val) => (
                      <button
                        key={val}
                        onClick={() => setAmount(val)}
                        className="flex-1 py-1.5 rounded-md text-xs border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
                      >
                        {val} ETH
                      </button>
                    ))}
                  </div>
                )}

                {/* Slippage */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">滑点容忍度</span>
                  <span className="text-foreground">1.0%</span>
                </div>

                {/* Fee Info */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">交易费率</span>
                  <span className="text-foreground">
                    {contractData.isHaloActive ? (
                      <span className="text-accent">0% (觉醒者光环)</span>
                    ) : (
                      `${(contractData.feeRate / 100).toFixed(2)}%`
                    )}
                  </span>
                </div>

                {/* Dormancy Warning */}
                {contractData.isDormant && (
                  <div className="p-3 rounded-lg bg-accent/10 border border-accent/30">
                    <p className="text-sm text-accent font-medium">
                      池子正在休眠! 你将成为唤醒者
                    </p>
                    <p className="text-xs text-accent/70 mt-1">
                      唤醒奖励: {contractData.pendingReward} ETH 将直接打入你的钱包
                    </p>
                  </div>
                )}

                {/* Trade Button */}
                <Button
                  onClick={handleTrade}
                  className={`w-full py-6 text-base font-semibold rounded-lg transition-all ${
                    activeTab === "buy"
                      ? "bg-primary/80 hover:bg-primary text-primary-foreground glow-cyan"
                      : "bg-accent/80 hover:bg-accent text-accent-foreground glow-amber"
                  }`}
                  disabled={!wallet.isConnected}
                >
                  {!wallet.isConnected
                    ? "请先连接钱包"
                    : contractData.isDormant
                    ? `唤醒池子并${activeTab === "buy" ? "买入" : "卖出"}`
                    : activeTab === "buy"
                    ? "买入 AWAKEN"
                    : "卖出 AWAKEN"}
                </Button>
              </div>

              {/* Mechanism Explanation */}
              <div className="mt-6 pt-6 border-t border-border/30 space-y-3">
                <h3 className="text-sm font-semibold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                  机制说明
                </h3>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <p>
                    <span className="text-primary">唤醒奖励:</span> 池子沉寂超过 7200 区块(≈1天)后，第一个交易者获得休眠池 80% 的 ETH 奖金。
                  </p>
                  <p>
                    <span className="text-primary">觉醒者光环:</span> 唤醒者在后续 100 区块内享受 0 手续费 + 2x 铸造加成。
                  </p>
                  <p>
                    <span className="text-primary">时间衰减:</span> 池子越久没交易，代币供应自动衰减，推高价格底线。
                  </p>
                  <p>
                    <span className="text-primary">休眠池:</span> 每笔交易 0.5% 进入休眠奖金池，不断累积。
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Contract Info */}
            <motion.div
              className="mt-4 p-4 rounded-xl border border-border/30 bg-card/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                合约信息
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Token</span>
                  <span className="text-foreground font-mono">部署后显示</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Hook</span>
                  <span className="text-foreground font-mono">部署后显示</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Router</span>
                  <span className="text-foreground font-mono">部署后显示</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">网络</span>
                  <span className="text-foreground">Ethereum Mainnet</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 border-t border-border/20">
        <p className="text-xs text-muted-foreground">
          AWAKEN Token — Powered by Uniswap V4 Hook | 无预挖 · 无团队分配 · 无管理员权限
        </p>
      </footer>
    </div>
  );
}

// Status Card Component
function StatusCard({
  icon,
  label,
  value,
  highlight = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-3 rounded-lg border backdrop-blur-sm ${
        highlight
          ? "border-accent/40 bg-accent/5"
          : "border-border/30 bg-card/40"
      }`}
    >
      <div className={`mb-1 ${highlight ? "text-accent" : "text-muted-foreground"}`}>
        {icon}
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`text-sm font-semibold ${highlight ? "text-accent" : "text-foreground"}`}>
        {value}
      </p>
    </div>
  );
}
