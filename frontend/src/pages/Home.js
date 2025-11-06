import React, {useEffect, useState} from 'react';
import { Link } from 'react-router-dom';
export default function Home(){
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
    fetch('/api/news').then(r=>r.json()).then(data=>{ setNews(data); setLoading(false); }).catch(err=>{ console.error(err); setLoading(false); });
  },[]);
  return (
    <div>
      <h2>Últimas noticias</h2>
      {loading ? <p>Cargando...</p> : (
        <div className="grid">
          {news.length===0 ? <p>No hay noticias.</p> : news.map(item=>(
            <article key={item._id || item.id} className="card">
              {item.image ? <img src={item.image} alt="" className="card-img" /> : null}
              <div className="card-body">
                <h3 className="card-title"><Link to={`/news/${item._id || item.id}`}>{item.title}</Link></h3>
                <p className="card-excerpt">{item.excerpt || (item.body && item.body.slice(0,120) + '...')}</p>
                <div className="card-meta">{item.category} • {new Date(item.createdAt).toLocaleDateString()}</div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
