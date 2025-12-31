"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ChevronLeft, Copy, CheckCircle } from "lucide-react"

interface Transaction {
  hash: string
  from: string
  to: string
  value: string
  status: string
  gas: string
  time: string
  network: string
  symbol: string
}

export default function TransactionDetailsPage({ params }: { params: { hash: string } }) {
  const [transaction, setTransaction] = useState<Transaction | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const res = await fetch(`/api/transactions?hash=${encodeURIComponent(params.hash)}`, {
          cache: "no-store",
        })
        if (res.ok) {
          const data = await res.json()
          if (data.length > 0) {
            setTransaction(data[0])
          }
        }
      } catch (error) {
        console.error("Error fetching transaction:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTransaction()
  }, [params.hash])

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopied(field)
    setTimeout(() => setCopied(null), 2000)
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center text-muted-foreground">Loading transaction details...</div>
        </div>
      </main>
    )
  }

  if (!transaction) {
    return (
      <main className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 mb-8">
            <ChevronLeft size={20} />
            Back to Transactions
          </Link>
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <div className="text-muted-foreground">Transaction not found</div>
          </div>
        </div>
      </main>
    )
  }

  const networkColors: Record<string, string> = {
    Ethereum: "bg-blue-500/20 text-blue-400 border-blue-500/50",
    Polygon: "bg-purple-500/20 text-purple-400 border-purple-500/50",
    Bitcoin: "bg-orange-500/20 text-orange-400 border-orange-500/50",
  }

  const statusColors: Record<string, string> = {
    Pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
    Confirmed: "bg-green-500/20 text-green-400 border-green-500/50",
    Failed: "bg-red-500/20 text-red-400 border-red-500/50",
  }

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 mb-8 w-fit">
          <ChevronLeft size={20} />
          Back to Transactions
        </Link>

        {/* Header */}
        <div className="bg-card border border-border rounded-lg p-6 md:p-8 mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Transaction Details</h1>

          {/* Transaction Hash */}
          <div className="flex items-center gap-3 mb-6 p-4 bg-muted rounded-lg">
            <span className="font-mono text-sm md:text-base break-all text-foreground">{transaction.hash}</span>
            <button
              onClick={() => copyToClipboard(transaction.hash, "hash")}
              className="flex-shrink-0 p-2 hover:bg-muted-foreground/10 rounded transition"
              title="Copy hash"
            >
              {copied === "hash" ? (
                <CheckCircle size={18} className="text-green-400" />
              ) : (
                <Copy size={18} className="text-muted-foreground" />
              )}
            </button>
          </div>

          {/* Status and Network */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex gap-3">
              <span className={`px-3 py-1 rounded-lg text-sm font-semibold border ${statusColors[transaction.status]}`}>
                {transaction.status}
              </span>
              <span
                className={`px-3 py-1 rounded-lg text-sm font-semibold border ${networkColors[transaction.network]}`}
              >
                {transaction.network}
              </span>
            </div>
            <div className="text-muted-foreground text-sm">{transaction.time}</div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* From Address */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">From Address</h3>
            <div className="flex items-start gap-3">
              <span className="font-mono text-sm break-all text-foreground">{transaction.from}</span>
              <button
                onClick={() => copyToClipboard(transaction.from, "from")}
                className="flex-shrink-0 p-2 hover:bg-muted-foreground/10 rounded transition"
                title="Copy address"
              >
                {copied === "from" ? (
                  <CheckCircle size={18} className="text-green-400" />
                ) : (
                  <Copy size={18} className="text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          {/* To Address */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">To Address</h3>
            <div className="flex items-start gap-3">
              <span className="font-mono text-sm break-all text-foreground">{transaction.to}</span>
              <button
                onClick={() => copyToClipboard(transaction.to, "to")}
                className="flex-shrink-0 p-2 hover:bg-muted-foreground/10 rounded transition"
                title="Copy address"
              >
                {copied === "to" ? (
                  <CheckCircle size={18} className="text-green-400" />
                ) : (
                  <Copy size={18} className="text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          {/* Amount */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Amount</h3>
            <div className="text-2xl font-bold text-foreground">
              {transaction.value} <span className="text-lg text-accent">{transaction.symbol}</span>
            </div>
          </div>

          {/* Gas Fee */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Gas Fee</h3>
            <div className="text-2xl font-bold text-foreground">{transaction.gas}</div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Transaction Hash:</span>
              <span className="font-mono text-foreground">{transaction.hash.slice(0, 20)}...</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className="font-semibold">{transaction.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Network:</span>
              <span className="font-semibold">{transaction.network}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Time:</span>
              <span className="font-semibold">{transaction.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Amount:</span>
              <span className="font-semibold">
                {transaction.value} {transaction.symbol}
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
