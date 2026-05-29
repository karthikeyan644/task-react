import { useState } from "react";
import "./App.css";

import Home from "./assets/components/Home.jsx";
import Create from "./assets/components/Create.jsx";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

function App() {
  const initialCreateData = {
    name: "",
    description: "",
    status: "",
    priority: "",
  };

  const [createData, setCreateData] = useState(initialCreateData);
  const [tableData, setTableData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleFormDataChange = (key, value) => {
    setCreateData({
      ...createData,
      [key]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex === null) {
      setTableData([...tableData, createData]);
      setCreateData(initialCreateData);
      console.log("form submit", createData);
    } else {
      const updatedData = [...tableData];
      updatedData[editIndex] = createData;

      setTableData(updatedData);
      setCreateData(initialCreateData);
      setEditIndex(null);
    }
  };

  const handleEdit = (index) => {
    console.log("which index", index);

    const clickedItem = tableData[index];
    setCreateData(clickedItem);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updatedData = [...tableData];
    updatedData.splice(index, 1);

    setTableData(updatedData);
  };

  const handleResetForm = () => {
    setCreateData(initialCreateData);
    setEditIndex(null);
  };

  // Search Filters
  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPriority, setFilterPriority] = useState("");

  const filteredTableData = tableData.filter((task) => {
    const matchesSearch = task.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesStatus =
      filterStatus === "" || task.status === filterStatus;

    const matchesPriority =
      filterPriority === "" || task.priority === filterPriority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/home"
          element={
            <Home
              tableData={filteredTableData}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
              searchText={searchText}
              setSearchText={setSearchText}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
              filterPriority={filterPriority}
              setFilterPriority={setFilterPriority}
            />
          }
        />

        <Route
          path="/create"
          element={
            <Create
              handleFormDataChange={handleFormDataChange}
              createData={createData}
              handleResetForm={handleResetForm}
              handleSubmit={handleSubmit}
              editIndex={editIndex}
            />
          }
        />

        <Route path="*" element={<Navigate to="/home" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;