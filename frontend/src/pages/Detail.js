import React, {useEffect, useState} from 'react';
import { useParams, Link } from 'react-router-dom';
export default function Detail(){
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
    fetch(`/api/news/${id}`).then(r=>{
      if(!r.ok) throw new Error('Not found');
      return r.json();
    }).then(data=>{ setItem(data); setLoading(false); }).catch(err=>{ console.error(err); setLoading(false); });
  },[id]);
  if(loading) return <p>Cargando...</p>;
  if(!item) return <p>Noticia no encontrada. <Link to="/">Volver</Link></p>;
  return (
    <article className="detail">
      <h2>{item.title}</h2>
      <div className="meta">{item.category} • {new Date(item.createdAt).toLocaleDateString()}</div>
      {item.image ? <img src={item.image} alt="" className="detail-img" /> : null}
      <p className="detail-body">{item.body}</p>
      <p><Link to="/">← Volver</Link></p>
    </article>
  );
}
