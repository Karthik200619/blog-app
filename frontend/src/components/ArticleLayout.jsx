import React from 'react'
import { useLocation } from 'react-router'
import { pageTitleClass,bodyText } from '../styles/common'

function ArticleLayout() {
    let location =useLocation()

    let article=location.state

  return (
    <div>
        <p className={pageTitleClass} >{article.title}</p>
        <p className={bodyText} >{article.content}</p>
    </div>
  )
}

export default ArticleLayout