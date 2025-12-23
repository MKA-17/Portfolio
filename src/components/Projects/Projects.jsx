 "use client"

import React, { useEffect, useState } from 'react'
import ProjectCard from './ProjectCard'


export default async function Projects() {
  const [projectData, setProjectData] = useState(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`/api/project`, {
          method: "GET",
          cache: "no-store"
        });

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProjectData(data)
      } catch (error) {
        console.error("Error fetching products:", error?.message || error);
      }
    }

    fetchData()
  }, [])

  return (
    <section id="project" className="  py-16">
  
  {
    !!projectData?.projects?.length && 
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6 underline">Projects</h2>
        {/* Add your portfolio items here */}
        <div className='flex'>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 ">
        {
          
          projectData?.projects?.map(e=>
                
                <ProjectCard {...e} id={e._id} key={e._id} /> 
              )
        }
          
        </div>
        </div>
      </div>
  }
  </section>
    

  )
}
