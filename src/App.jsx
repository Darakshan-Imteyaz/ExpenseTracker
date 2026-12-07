import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import ExpenseForm from './components/ExpenseForm.jsx'
import FilterBar from './components/FilterBar.jsx'
import ExpenseList from './components/ExpenseList.jsx'
import Summary from './components/Summary.jsx'
import CategorySummary from './components/CategorySummary.jsx'
import './App.css'

function loadExpensesFromStorage() {
  const savedData = localStorage.getItem('expensesList')
  if (savedData === null) {
    return []
  }
  try {
    return JSON.parse(savedData)
  } catch (error) {
    console.log('Could not read saved expenses', error)
    return []
  }
}

function App() {
  const [expensesList, setExpensesList] = useState(loadExpensesFromStorage)
  const [editingExpense, setEditingExpense] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedMonth, setSelectedMonth] = useState('')

  useEffect(function () {
    localStorage.setItem('expensesList', JSON.stringify(expensesList))
  }, [expensesList])

  function handleAddExpense(newExpense) {
    const updatedList = [...expensesList, newExpense]
    setExpensesList(updatedList)
  }

  function handleDeleteExpense(expenseId) {
    const isSure = window.confirm('Are you sure?')
    if (!isSure) {
      return
    }

    const updatedList = expensesList.filter(function (expense) {
      return expense.id !== expenseId
    })
    setExpensesList(updatedList)

    if (editingExpense !== null && editingExpense.id === expenseId) {
      setEditingExpense(null)
    }
  }

  function handleEditExpense(expense) {
    setEditingExpense(expense)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleUpdateExpense(updatedExpense) {
    const updatedList = expensesList.map(function (expense) {
      if (expense.id === updatedExpense.id) {
        return updatedExpense
      }
      return expense
    })
    setExpensesList(updatedList)
    setEditingExpense(null)
  }

  function handleCancelEdit() {
    setEditingExpense(null)
  }

  const filteredExpenses = expensesList.filter(function (expense) {
    const titleLower = expense.title.toLowerCase()
    const searchLower = searchText.trim().toLowerCase()
    if (searchLower !== '' && !titleLower.includes(searchLower)) {
      return false
    }

    if (selectedCategory !== 'All' && expense.category !== selectedCategory) {
      return false
    }

    if (selectedMonth !== '' && !expense.date.startsWith(selectedMonth)) {
      return false
    }

    return true
  })

  let emptyMessage = 'No expenses yet'
  if (expensesList.length > 0) {
    emptyMessage = 'No expenses match your filters'
  }

  let formKey = 'new'
  if (editingExpense !== null) {
    formKey = 'edit-' + editingExpense.id
  }

  return (
    <div className="app">
      <Header />
      <main className="app-content">
        <ExpenseForm
          key={formKey}
          editingExpense={editingExpense}
          onAddExpense={handleAddExpense}
          onUpdateExpense={handleUpdateExpense}
          onCancelEdit={handleCancelEdit}
        />
        <FilterBar
          searchText={searchText}
          selectedCategory={selectedCategory}
          selectedMonth={selectedMonth}
          onSearchTextChange={setSearchText}
          onCategoryChange={setSelectedCategory}
          onMonthChange={setSelectedMonth}
        />
        <Summary expensesList={filteredExpenses} />
        <div className="app-columns">
          <ExpenseList
            expensesList={filteredExpenses}
            editingExpense={editingExpense}
            emptyMessage={emptyMessage}
            onEditExpense={handleEditExpense}
            onDeleteExpense={handleDeleteExpense}
          />
          <CategorySummary expensesList={filteredExpenses} />
        </div>
      </main>
    </div>
  )
}

export default App
