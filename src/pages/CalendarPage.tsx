import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, X, Receipt } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, parseISO } from 'date-fns';

export const CalendarPage: React.FC = () => {
  const { transactions } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  // Compute daily totals
  const dailyTotals = useMemo(() => {
    const totals: Record<string, { income: number; expense: number }> = {};
    transactions.forEach(tx => {
      if (!totals[tx.date]) totals[tx.date] = { income: 0, expense: 0 };
      if (tx.type === 'expense') totals[tx.date].expense += tx.amount;
      if (tx.type === 'income') totals[tx.date].income += tx.amount;
    });
    return totals;
  }, [transactions]);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = monthStart;
  const endDate = monthEnd;

  const days = eachDayOfInterval({
    start: startDate,
    end: endDate
  });

  const selectedTransactions = useMemo(() => {
    if (!selectedDate) return [];
    const dateString = format(selectedDate, 'yyyy-MM-dd');
    return transactions.filter(t => t.date === dateString);
  }, [selectedDate, transactions]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Calendar</h2>
          <p className="text-slate-500 mt-1">Track your daily income and spending.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-2 rounded-xl shadow-xs border border-slate-200">
          <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-lg transition"><ChevronLeft className="w-5 h-5" /></button>
          <span className="font-bold min-w-[120px] text-center">{format(currentDate, 'MMMM yyyy')}</span>
          <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-lg transition"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 overflow-x-auto">
        <div className="grid grid-cols-7 gap-4 min-w-[700px]">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="text-center font-bold text-sm text-slate-400 py-2">{d}</div>
          ))}
          
          {/* Empty slots for start of month offset */}
          {Array.from({ length: monthStart.getDay() }).map((_, i) => (
             <div key={`empty-${i}`} className="p-4" />
          ))}

          {days.map(day => {
            const dateStr = format(day, 'yyyy-MM-dd');
            const totals = dailyTotals[dateStr] || { income: 0, expense: 0 };
            const isSelected = selectedDate && isSameDay(day, selectedDate);
            
            return (
              <div 
                key={dateStr}
                onClick={() => setSelectedDate(day)}
                className={`min-h-[100px] p-3 rounded-2xl border-2 transition cursor-pointer relative flex flex-col justify-between
                  ${isSelected ? 'border-indigo-600 bg-indigo-50/50 shadow-md' : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'}`}
              >
                <div className="text-sm font-bold text-slate-700">{format(day, 'd')}</div>
                <div className="mt-2 space-y-1">
                  {totals.income > 0 && (
                    <div className="text-[10px] sm:text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded text-right truncate">
                      +₹{totals.income.toLocaleString()}
                    </div>
                  )}
                  {totals.expense > 0 && (
                    <div className="text-[10px] sm:text-xs font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded text-right truncate">
                      -₹{totals.expense.toLocaleString()}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Day Modal/Tab */}
      {selectedDate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setSelectedDate(null)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50">
              <h3 className="font-bold text-slate-900">Activity on {format(selectedDate, 'MMM do, yyyy')}</h3>
              <button onClick={() => setSelectedDate(null)} className="p-2 text-slate-400 hover:bg-slate-200 hover:text-slate-700 rounded-full transition">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {selectedTransactions.length === 0 ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-slate-100 rounded-full mx-auto flex items-center justify-center mb-4">
                    <Receipt className="w-8 h-8 text-slate-400" />
                  </div>
                  <h4 className="font-bold text-slate-700">No Transactions</h4>
                  <p className="text-sm text-slate-500 mt-1">There are no records for this day.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {selectedTransactions.map(tx => (
                    <div key={tx.id} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 bg-white shadow-xs">
                      <div className="flex items-center gap-3">
                         <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg
                            ${tx.type === 'income' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                            {tx.merchant.charAt(0)}
                         </div>
                         <div>
                           <p className="font-bold text-sm text-slate-900">{tx.merchant}</p>
                           <p className="text-xs text-slate-500">{tx.category} • {tx.accountName || 'Cash'}</p>
                         </div>
                      </div>
                      <div className={`font-bold ${tx.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                        {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
