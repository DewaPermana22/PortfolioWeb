import HomeLayout from '@/layouts/home/layout'
import React from 'react'
import EmptyPageState from '../EmptyPageState'

const ListProject = () => {
  return (
    <HomeLayout heading='My Project' pageTitle='Projects' description='list of my project'>
        <EmptyPageState/>
    </HomeLayout>
  )
}

export default ListProject