'use client'
import { FC, useEffect, useState } from 'react'
// import Image from 'next/image'
// local
import { classNames } from '@/utils/classnames'
// import { lato } from '@/utils/fonts'
import { useLocalStorage } from '@/utils/useLocalStorage'
// styles
import styles from './styles.module.scss'

export const Cookies: FC = () => {
  const [agreed, setAgreed] = useLocalStorage('agreedCookies', false)

  const [classes, setClasses] = useState('')
  useEffect(() => {
    setClasses(classNames({ [styles.dNone]: agreed, [styles.o1]: !agreed }))
  }, [agreed])

  return (
    <div className={`${styles.container} ${classes} mx-auto`}>
      <div>
        <p>
          {'We use '}
          <span>{'cookies'}</span>
          {' to improve your site experience.'}
        </p>
      </div>
      <button onClick={() => setAgreed(true)} className="hover:bg-accentLight">
        {'Agree'}
      </button>
    </div>
  )
}
