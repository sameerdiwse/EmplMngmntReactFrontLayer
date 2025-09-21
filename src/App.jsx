import { useState } from 'react'
import './App.css'
import EmployeesList from './components/EmployeesList'

function App() {
	const [count, setCount] = useState(0)

	return (
		<div>
			<h1>
				Employees List
			</h1>
			<EmployeesList />
		</div>
	)
}

export default App
