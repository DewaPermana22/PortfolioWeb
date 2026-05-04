import HomeLayout from '@/layouts/home/layout'
import React from 'react'
import EmptyPageState from '../EmptyPageState'

const ListProject = () => {
    return (
        <HomeLayout heading='Project Gallery' pageTitle='Projects' description='A curated selection of my digital creations.'>
            <EmptyPageState
                title="No Projects Available"
                description="Check back later for new updates and digital works."
            />
        </HomeLayout>
    )
}

export default ListProject
