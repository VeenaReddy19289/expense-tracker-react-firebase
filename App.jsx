import "./App.css";
import {
  addDoc,
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
  query,
  where
} from "firebase/firestore";

import { db }
from "./firebase";
import { useState,useEffect } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import Login from "./components/Login";
import Register from "./components/Register";
function App() {
  const [title, setTitle] = useState("");
const [amount, setAmount] = useState("");
const [category, setCategory] = useState("");
const [expenses, setExpenses] = useState([]);
const [user, setUser] = useState(null);
const [showLogin, setShowLogin] = useState(true);
const addExpense = async () => {

  if (
    !title ||
    !amount ||
    !category
  ) {
    alert("Fill all fields");
    return;
  }

  await addDoc(
  collection(db, "expenses"),
  {
    title,
    amount: Number(amount),
    category,
    userId: user.uid
  }
);
await getExpenses();

  alert("Expense Added");

  setTitle("");
  setAmount("");
  setCategory("");
};
const getExpenses = async () => {

  const q = query(
    collection(db, "expenses"),
    where("userId", "==", user.uid)
  );

  const snapshot = await getDocs(q);

  const data = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

  setExpenses(data);
};
useEffect(() => {

  if(user){
    getExpenses();
  }

}, [user]);
useEffect(() => {

  const unsubscribe =
    onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

  return () => unsubscribe();

}, []);
const deleteExpense = async (id) => {

  await deleteDoc(
    doc(db, "expenses", id)
  );

  await getExpenses();
};
const total = expenses.reduce(
  (sum, item) => sum + item.amount,
  0
);
const editExpense = async (item) => {

  const newTitle =
    prompt(
      "Enter Expense Name",
      item.title
    );

  const newAmount =
    prompt(
      "Enter Amount",
      item.amount
    );

  const newCategory =
    prompt(
      "Enter Category",
      item.category
    );

  if (
    !newTitle ||
    !newAmount ||
    !newCategory
  ) return;

  await updateDoc(
    doc(db, "expenses", item.id),
    {
      title: newTitle,
      amount: Number(newAmount),
      category: newCategory
    }
  );

  await getExpenses();
};
const logoutUser = async () => {

  setExpenses([]);

  await signOut(auth);

};
if (!user) {

  return showLogin ? (

    <Login
      switchToRegister={() => setShowLogin(false)}
    />

  ) : (

    <Register
      switchToLogin={() => setShowLogin(true)}
    />

  );

}
  return (
  <div className="container">

    <h1>Expense Tracker</h1>

    <input
      type="text"
      placeholder="Expense Name"
      value={title}
      onChange={(e) =>
        setTitle(e.target.value)
      }
    />

    <br /><br />

    <input
      type="number"
      placeholder="Amount"
      value={amount}
      onChange={(e) =>
        setAmount(e.target.value)
      }
    />

    <br /><br />

    <input
      type="text"
      placeholder="Category"
      value={category}
      onChange={(e) =>
        setCategory(e.target.value)
      }
    />
    <br /><br />

<button
className="add-btn"
  onClick={addExpense}
>
  Add Expense
</button>
<h2 className="total">
  Total Spending: ₹{total}
</h2>
<h2>Expenses</h2>

{
 expenses.map((item)=>(
  <div
   className="card"
   key={item.id}
  >

   <h3>{item.title}</h3>

   <p>₹{item.amount}</p>

   <p>{item.category}</p>
<button
  className="edit-btn"
  onClick={() =>
    editExpense(item)
  }
 >
  Edit
 </button>
   <button
    className="delete-btn"
    onClick={() =>
      deleteExpense(item.id)
    }
   >
    Delete
   </button>
   

  </div>
 ))
}
<button onClick={logoutUser}>
  Logout
</button>
  </div>
);
}

export default App;