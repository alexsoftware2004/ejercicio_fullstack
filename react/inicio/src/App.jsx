import { useState, useEffect } from 'react'
import inicio from './components/inicio'
import './App.css'

function App() {

  const [tarea,settarea]=useState("");
  const [respon,setresponsa] =useState("");  
  const [datos,setdatos]=useState([]);
  const [idEdit,setId]=useState(null);
  const [edicion,setEdicion]=useState(false);
  const [estados, setEstados] = useState([]);

let  eliminar=(id)=>{


  fetch(`/api/borrart/${id}`)
  .then(res=>res.json())
  .then(r=>

  {

    if(r.estado=="ok"){
      AgregarDatos()
    }else{

      alert(r.resp)
    }
  }
  )
  .catch(error => {
    console.error('Error al eliminar tarea:', error);
    alert('Error al eliminar la tarea');
  });
}

let crear=(respon, tarea)=>{

  if(!respon || !tarea){
    alert("Por favor completa todos los campos");
    return;
  }

  fetch(`/api/creart/${respon}/${tarea}`)
  .then(res=>res.json())
  .then(r=>

  {

    if(r.estado=="ok"){
      AgregarDatos()
      console.log("Tarea creada")
      settarea("");
      setresponsa("");
    }else{
       AgregarDatos()
      alert(r.resp)
    }
  }
  )
  .catch(error => {
    console.error('Error al crear tarea:', error);
    alert('Error al crear la tarea');
  });
}

let editar=(id, respon, tarea)=>{

  if(!respon || !tarea){
    alert("Por favor completa todos los campos");
    return;
  }

  fetch(`/api/editart/${id}/${respon}/${tarea}`)
  .then(res=>res.json())
  .then(r=>

  {

    if(r.estado=="ok"){
      AgregarDatos()
      alert(r.resp)
      settarea("");
      setresponsa("");
    }else{
       AgregarDatos()
      alert(r.resp)
    }
  }
  )
  .catch(error => {
    console.error('Error al editar tarea:', error);
    alert('Error al editar la tarea');
  });


}

  let AgregarDatos=()=>{
  fetch(`/api/tareas`)
    .then(res=> res.json() )
    .then(resultado=>
      {
        setdatos(resultado)
      })
    .catch(error => {
      console.error('Error al obtener tareas:', error);
    });
  }

  let obtenerEstados=()=>{
  fetch(`/api/estados`)
    .then(res=> res.json() )
    .then(resultado=>
      {
        setEstados(resultado)
      })
    .catch(error => {
      console.error('Error al obtener estados:', error);
    });
  }

  let cambiarEstado=(idTarea, nuevoEstado)=>{
    fetch(`/api/cambiarestado/${idTarea}/${nuevoEstado}`)
    .then(res=> res.json())
    .then(r=>{
      if(r.estado=="ok"){
        AgregarDatos()
      }
    })
    .catch(error => {
      console.error('Error al cambiar estado:', error);
    });
  }

  useEffect(() => {
    AgregarDatos();
    obtenerEstados();
  }, []);

  return (
    <>
<div className='container m-2'>

    <label className='col-md-3'>Nombre Tarea
        <input type="text" className='form-control' value={tarea} onChange={(e)=>{settarea(e.target.value)}} placeholder='Tarea A Realizar'  />

    </label>


    <label className='col-md-3'>Responsable
        <input type="text" value={respon}  onChange={(e)=>{setresponsa(e.target.value)}} className='form-control' placeholder='Quien Realiza'  />

    </label>

 { edicion ? (
  <label className=''>
        <input type="button" value="Guardar Cambios"  onClick={() => {editar (idEdit, respon, tarea), setEdicion(false), settarea(""), setresponsa("") }}  className='btn btn-success'/>
    </label>
  
) : (
     <label className=''>
        <input type="button" value="Agregar"  onClick={()=>{crear(respon, tarea)}}  className='btn btn-success'/>
    </label>
  )}
</div>


<div>

<table className="table">
  <thead>
    <tr>
   <th scope="col">id</th>
      <th scope="col">Tarea</th>
      <th scope="col">Responsable</th>
      <th scope="col">Estado</th>
      <th scope="col">Acción</th>
    </tr>
  </thead>
  <tbody>
    {

datos.map((v)=>{
    return  <tr key={v.id}>
        <td>{v.id}</td>
      <td>{v.NombreTarea}</td>
      <td>{v.Responsable}</td>
      <td>
        <select className='form-select' value={v.estado} onChange={(e)=>{cambiarEstado(v.id, e.target.value)}}>
          {estados.map((est)=>{
            return <option key={est.ide} value={est.ide}>{est.NombreEstado}</option>
          })}
        </select>
      </td>
      <td><input type="button" value="Eliminar"   onClick={()=>{eliminar(v.id)}}  className='btn btn-danger'   /></td>
    </tr>
})
   }
  </tbody>
</table>
</div>
    </>
  )
}

export default App
