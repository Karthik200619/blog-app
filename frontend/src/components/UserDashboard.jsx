  import { useEffect, useState } from 'react'
  import axios from 'axios'
  import { useNavigate } from 'react-router'
  import { useAuth } from '../store/authService.js'
  import {
    articleGrid,
    articleTitle,
    articleExcerpt,
    articleMeta,
    articleCardClass,
    submitBtn
  } from '../styles/common.js'


  function UserDashboard() {

    const [articles, setArticles] = useState([])
    const logout = useAuth(state => state.logout)
    
    let navigate = useNavigate()

    useEffect(() => {
      const getArticle = async () => {
        try {
          const res = await axios.get(
            'http://localhost:4000/user-api/articles',
            { withCredentials: true }
          )
          setArticles(res.data.payload)
        } catch (err) {
          console.log(err)
        }
      }

      getArticle()
    }, [])
    function onChange(data) {
      console.log(data)
      navigate('/articleLayout', { state: data })
    }
    async function logoutCus(){
      await logout()
      navigate('/login')
    }
    return (
      <div>
        <div>
          <button onClick={logoutCus} className={submitBtn} >delete</button>
        </div>
        <div className={articleGrid}>
          {articles.map((articleObj) => (
            <div className={articleCardClass} key={articleObj._id}>
              <p className={articleTitle}>{articleObj.title}</p>
              <p className={articleMeta}>{articleObj.category}</p>
              <p className={articleExcerpt}>{articleObj.content}</p>
              <button onClick={() => onChange(articleObj)} className={submitBtn} >view more</button>
            </div>
          ))}
        </div>

      </div>

    )
  }

  export default UserDashboard