import { useEffect, useMemo, useState } from 'react';

const API_URL = 'http://localhost:5000/api/transactions';

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Food');
  const [filterType, setFilterType] = useState('all');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function loadTransactions() {
    try {
      setError('');
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Failed to load transactions');
      const data = await res.json();
      setTransactions(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Could not reach backend');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTransactions();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    const numericAmount = Number(amount);

    if (!title.trim() || !category.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid title, category, and positive amount.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          amount: numericAmount,
          type,
          category: category.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add transaction');

      setTransactions((prev) => [data, ...prev]);
      setTitle('');
      setAmount('');
      setCategory('Food');
      setType('expense');
    } catch (err) {
      setError(err.message || 'Error creating transaction');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    try {
      setError('');
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete transaction');
      setTransactions((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || 'Error deleting transaction');
    }
  }

  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;
    for (const t of transactions) {
      if (t.type === 'income') income += Number(t.amount) || 0;
      else expense += Number(t.amount) || 0;
    }
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const visibleTransactions = useMemo(() => {
    if (filterType === 'all') return transactions;
    return transactions.filter((t) => t.type === filterType);
  }, [transactions, filterType]);

  return (
    <div style={{ maxWidth: 760, margin: '32px auto', padding: '0 16px', fontFamily: 'sans-serif' }}>
      <h1>Expense Tracker</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
        <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
          <div>Income</div>
          <strong>₹{totals.income.toFixed(2)}</strong>
        </div>
        <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
          <div>Expenses</div>
          <strong>₹{totals.expense.toFixed(2)}</strong>
        </div>
        <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
          <div>Balance</div>
          <strong>₹{totals.balance.toFixed(2)}</strong>
        </div>
      </div>

      <form onSubmit={handleAdd} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
        <input
          placeholder="Title (e.g. Coffee)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: '2 1 180px', padding: 8 }}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ flex: '1 1 110px', padding: 8 }}
        />
        <select value={type} onChange={(e) => setType(e.target.value)} style={{ padding: 8 }}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input
          placeholder="Category (e.g. Food)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ flex: '1 1 130px', padding: 8 }}
        />
        <button type="submit" disabled={submitting} style={{ padding: '8px 14px', cursor: 'pointer' }}>
          {submitting ? 'Adding...' : 'Add'}
        </button>
      </form>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['all', 'income', 'expense'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilterType(tab)}
            style={{
              padding: '6px 12px',
              cursor: 'pointer',
              fontWeight: filterType === tab ? 'bold' : 'normal',
            }}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {error && <p style={{ color: 'crimson' }}>{error}</p>}

      {loading ? (
        <p>Loading transactions...</p>
      ) : visibleTransactions.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>
          {visibleTransactions.map((t) => (
            <li
              key={t._id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid #e5e5e5',
                borderRadius: 8,
                padding: 12,
              }}
            >
              <div>
                <strong>{t.title}</strong> · <span>{t.category}</span> · <span>{t.type}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <strong>
                  {t.type === 'income' ? '+' : '-'}₹{Number(t.amount).toFixed(2)}
                </strong>
                <button type="button" onClick={() => handleDelete(t._id)} style={{ cursor: 'pointer' }}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}