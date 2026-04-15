import { useEffect, useState, useRef } from 'react'; 
/* Chamados de react Hooks
- o use Effect tem o poder de atualizar constantemente o site
- o use State permite com q o react exiba esses dados atualizados 
- o use Ref tem o poder recebr os dados e manipulados 
*/
import './style.css'
import { FaRegTrashAlt } from "react-icons/fa";
import api from "../../services/api"

function Home() {
  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  async function creatUsers(){
    await api.post("/usuarios", {
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value
    })
    getUsers()
  }

  async function deleteUsers(id){
    await api.delete(`/usuarios/${id}`)

    getUsers()
  }

  async function getUsers(){
    const usersFromApi =  await api.get("/usuarios")
    setUsers(usersFromApi.data)
  }
  useEffect(()=>{
    getUsers()
  },[])


  return(
    
  <div className='container'>
    <form >
      <h1>Cadastro de Usuarios</h1> 
      <input placeholder="Nome" name="name" type="text" ref={inputName}/>
      <input placeholder="Idade" name="age" type="text" ref={inputAge}/>
      <input placeholder="Email" name="email" type="text" ref={inputEmail}/>
      <button type='button' onClick={creatUsers}>Cadastrar</button>
      </form>
    
    {users.map(user => (
      <div key={user.id} className='card'>
        <div>
          <p>Name:<span>{user.name}</span></p>
          <p>Age:<span>{user.age}</span> </p>
          <p>Email:<span>{user.email}</span> </p>
        </div>
        <button className="button-delete" onClick={() => deleteUsers(user.id)}>
          <FaRegTrashAlt size={20} color='white'/>
        </button>
        </div>

    ))}

        
  </div>

)}

export default Home
