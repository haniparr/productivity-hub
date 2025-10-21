"use client";

import React, { use, useEffect, useState } from "react";
import { Plus, Trash2, Check, X, Edit2 } from "lucide-react";
import { todo } from "node:test";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export default function ToDoList() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  const [inputValue, setInputValue] = useState<string>("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState<string>("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const tambahTugas = () => {
    if (inputValue.trim() === " ") {
      alert("Tugas Tidak Boleh Kosong!");
      return;
    }

    const tugasBaru: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      createdAt: new Date(),
    };

    setTodos([...todos, tugasBaru]);
    setInputValue("");
  };

  const hapusTugas = (id: number) => {
    setTodos(todos.filter((todo: Todo) => todo.id !== id));
  };

  const toggleSelesai = (id: number) => {
    setTodos(
      todos.map((todo: Todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const mulaiEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };

  const simpanEdit = (id: number) => {
    if (editingText.trim() === " ") {
      alert("Tugas tidak boleh kosong!");
      return;
    }

    setTodos(
      todos.map((todo: Todo) =>
        todo.id === id ? { ...todo, text: editingText } : todo
      )
    );

    setEditingId(null);
    setEditingText("");
  };

  const batalEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const totalTugas: number = todos.length;
  const tugasSelesai: number = todos.filter((t: Todo) => t.completed).length;
  const tugasBelum: number = totalTugas - tugasSelesai;

  return (
    <div className="h-1/2 w-1/2 backdrop-blur-md bg-white/30 border rounded-lg shadow-xs text-[#1F2937]">
      <div className="flex justify-between items-center h-16 border-b p-4">
        <div className="flex gap-4 items-center">
          <div className="h-10 w-10 rounded-lg border "></div>
          <h1 className="font-medium text-lg">Todo List</h1>
        </div>
        <button className=" px-6 py-2 bg-transparent border  dark:border-white dark:text-white  rounded-lg font-medium transform  transition duration-700">
          Tambah Tugas
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8 p-10">
        <div className="p-4 rounded bg-gray-300 text-center">
          <div className="text-4xl mx-auto mb-2">{tugasBelum}</div>
          <h1 className="mx-auto text-xl mt-2">Belum Selesai</h1>
        </div>
        <div className="p-4 rounded bg-gray-300 text-center">
          <div className="text-4xl mx-auto mb-2">{tugasSelesai}</div>
          <h1 className="mx-auto text-xl mt-2">Selesai</h1>
        </div>
        <div className="p-4 rounded bg-gray-300 text-center">
          {" "}
          <div className="text-4xl mx-auto mb-2">{totalTugas}</div>
          <h1 className="mx-auto text-xl mt-2">Total Tugas</h1>
        </div>
      </div>
      <div className="px-10">
        <div className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setInputValue(e.target.value)
            }
            onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) =>
              e.key === "Enter" && tambahTugas()
            }
            placeholder="tambah tugas.."
            className="flex-1 border-2 border-blue-100 rounded-xl py-2 px-4 focus:outline-none focus:border-blue-200 text-lg text-gray-700"
          />
          <button
            onClick={tambahTugas}
            className="bg-gradient-to-r from-blue-500 to-blue-800 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center gap-2"
          >
            <Plus size={20} />
            Tambah
          </button>
        </div>
      </div>
      <div className=" rounded-2xl  p-6">
        {todos.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p className="text-xl">Belum ada tugas nih! 🎉</p>
            <p className="text-sm mt-2">Tambahin tugas pertamamu yuk!</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {todos.map((todo: Todo) => (
              <li
                key={todo.id}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                  todo.completed
                    ? "bg-green-50 border-green-200"
                    : "bg-white border-gray-200 hover:border-purple-300"
                }`}
              >
                <button
                  onClick={() => toggleSelesai(todo.id)}
                  className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    todo.completed
                      ? "bg-green-500 border-green-500"
                      : "border-gray-300 hover:border-purple-500"
                  }`}
                >
                  {todo.completed && <Check size={16} className="text-white" />}
                </button>

                {editingId === todo.id ? (
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setEditingText(e.target.value)
                    }
                    className="flex-1 px-3 py-2 rounded-lg border-2 border-purple-500 focus:outline-none"
                    autoFocus
                  />
                ) : (
                  <span
                    className={`flex-1 ${
                      todo.completed
                        ? "line-through text-gray-400"
                        : "text-gray-700"
                    }`}
                  >
                    {todo.text}
                  </span>
                )}

                <div className="flex gap-2">
                  {editingId === todo.id ? (
                    <>
                      <button
                        onClick={() => simpanEdit(todo.id)}
                        className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
                      >
                        <Check size={16} />
                      </button>
                      <button
                        onClick={batalEdit}
                        className="p-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-all"
                      >
                        <X size={16} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => mulaiEdit(todo)}
                        className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => hapusTugas(todo.id)}
                        className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
