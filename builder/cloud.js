window.seekProjects=async(path='',body)=>{
 const response=await fetch('https://host.seek.lu/api/builder'+path,{
  credentials:'include',cache:'no-store',method:body===undefined?'GET':'POST',
  body:body instanceof Blob?body:JSON.stringify(body)
 })
 const data=await response.json().catch(()=>({}))
 if(!response.ok)throw Error(data.error||'offline')
 return data
}

