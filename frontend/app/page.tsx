'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <MainContent activeTab={activeTab} />
    </div>
  )
}

function Sidebar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) {
  return (
    <div className="w-64 bg-white shadow-md">
      <div className="p-4">
        <h1 className="text-xl font-bold">WhatsApp CRM</h1>
      </div>
      <nav className="mt-4">
        <button onClick={() => setActiveTab('dashboard')} className={`block w-full text-left p-4 ${activeTab === 'dashboard' ? 'bg-blue-100' : ''}`}>Dashboard</button>
        <button onClick={() => setActiveTab('contacts')} className={`block w-full text-left p-4 ${activeTab === 'contacts' ? 'bg-blue-100' : ''}`}>Contatos</button>
        <button onClick={() => setActiveTab('flows')} className={`block w-full text-left p-4 ${activeTab === 'flows' ? 'bg-blue-100' : ''}`}>Fluxos</button>
        <button onClick={() => setActiveTab('campaigns')} className={`block w-full text-left p-4 ${activeTab === 'campaigns' ? 'bg-blue-100' : ''}`}>Campanhas</button>
        <button onClick={() => setActiveTab('chat')} className={`block w-full text-left p-4 ${activeTab === 'chat' ? 'bg-blue-100' : ''}`}>Chat</button>
        <button onClick={() => setActiveTab('settings')} className={`block w-full text-left p-4 ${activeTab === 'settings' ? 'bg-blue-100' : ''}`}>Configurações</button>
      </nav>
    </div>
  )
}

function MainContent({ activeTab }: { activeTab: string }) {
  switch (activeTab) {
    case 'dashboard':
      return <Dashboard />
    case 'contacts':
      return <Contacts />
    case 'flows':
      return <Flows />
    case 'campaigns':
      return <Campaigns />
    case 'chat':
      return <Chat />
    case 'settings':
      return <Settings />
    default:
      return <Dashboard />
  }
}

function Dashboard() {
  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-bold">Contatos</h3>
          <p>2 contatos</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-bold">Fluxos</h3>
          <p>1 fluxo</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-bold">Campanhas</h3>
          <p>1 campanha ativa</p>
        </div>
      </div>
    </div>
  )
}

function Contacts() {
  const [contacts, setContacts] = useState([])

  useEffect(() => {
    fetch('http://localhost:3001/api/contacts')
      .then(res => res.json())
      .then(data => setContacts(data))
  }, [])

  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-bold mb-4">Contatos</h2>
      <ul>
        {contacts.map((contact: any) => (
          <li key={contact.id} className="bg-white p-4 mb-2 rounded shadow">
            {contact.name} - {contact.number}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Flows() {
  const [flows, setFlows] = useState([])

  useEffect(() => {
    fetch('http://localhost:3001/api/flows')
      .then(res => res.json())
      .then(data => setFlows(data))
  }, [])

  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-bold mb-4">Fluxos</h2>
      <p>Criar e gerenciar fluxos de conversa.</p>
      {flows.map((flow: any) => (
        <div key={flow.id} className="bg-white p-4 rounded shadow mb-2">
          <h3>{flow.name}</h3>
          <p>Passos: {flow.steps.length}</p>
        </div>
      ))}
    </div>
  )
}

function Campaigns() {
  const [campaigns, setCampaigns] = useState([])

  useEffect(() => {
    fetch('http://localhost:3001/api/campaigns')
      .then(res => res.json())
      .then(data => setCampaigns(data))
  }, [])

  const sendBulk = () => {
    fetch('http://localhost:3001/api/send-bulk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Mensagem de teste em massa' })
    }).then(() => alert('Mensagens enviadas!'))
  }

  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-bold mb-4">Campanhas</h2>
      {campaigns.map((campaign: any) => (
        <div key={campaign.id} className="bg-white p-4 rounded shadow mb-2">
          <h3>{campaign.name}</h3>
          <p>Status: {campaign.status}</p>
          <p>Mensagens enviadas: {campaign.sent}</p>
        </div>
      ))}
      <button onClick={sendBulk} className="bg-blue-500 text-white px-4 py-2 rounded mt-4">Enviar Mensagem em Massa</button>
    </div>
  )
}

function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Olá!', sender: 'bot' }
  ])
  const [input, setInput] = useState('')

  const sendMessage = () => {
    if (input.trim()) {
      setMessages([...messages, { id: messages.length + 1, text: input, sender: 'user' }])
      // Mock response
      setTimeout(() => {
        setMessages(prev => [...prev, { id: prev.length + 1, text: 'Resposta mock', sender: 'bot' }])
      }, 1000)
      setInput('')
    }
  }

  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-bold mb-4">Chat</h2>
      <div className="bg-white p-4 rounded shadow h-96 flex flex-col">
        <div className="flex-1 overflow-y-auto">
          {messages.map(msg => (
            <div key={msg.id} className={`mb-2 ${msg.sender === 'user' ? 'text-right' : ''}`}>
              <span className={`inline-block p-2 rounded ${msg.sender === 'user' ? 'bg-blue-100' : 'bg-gray-100'}`}>
                {msg.text}
              </span>
            </div>
          ))}
        </div>
        <div className="flex">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 p-2 border rounded"
            placeholder="Digite sua mensagem..."
          />
          <button onClick={sendMessage} className="bg-blue-500 text-white px-4 py-2 rounded ml-2">Enviar</button>
        </div>
      </div>
    </div>
  )
}

function Settings() {
  const [phoneNumber, setPhoneNumber] = useState(localStorage.getItem('whatsappNumber') || '')

  const saveNumber = () => {
    localStorage.setItem('whatsappNumber', phoneNumber)
    alert('Número salvo!')
  }

  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-bold mb-4">Configurações</h2>
      <div className="bg-white p-4 rounded shadow">
        <label className="block mb-2">Seu Número do WhatsApp:</label>
        <input
          type="text"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className="p-2 border rounded w-full"
          placeholder="Ex: 5511999999999"
        />
        <button onClick={saveNumber} className="bg-blue-500 text-white px-4 py-2 rounded mt-2">Salvar</button>
      </div>
    </div>
  )
}