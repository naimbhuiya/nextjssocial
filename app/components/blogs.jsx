"use client"
import compsCss from './Comp.module.css';
import { useState, useEffect } from 'react';
import Link from 'next/link';

function loadOrReloadPost(crntPage , setCrntPage , rest , criminal){
    
  return (
  <div className="loadmore-btn-sec flex justify-center items-center gap-3 mt-5">
    {crntPage > 1 && (
      <button
        className="rounded-md bg-indigo-900 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
        onClick={() => {
          const backPage = crntPage - 1;
          setCrntPage(backPage);
          rest(backPage);
        }}
      >
        Prev
      </button>
    )}

    {criminal.length > 11 ? (
      <button
        className="rounded-md bg-indigo-900 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
        onClick={() => {
          const nextPage = crntPage + 1;
          setCrntPage(nextPage);
          rest(nextPage);
        }}
        disabled={criminal.length < 12}
      >
        Load more
      </button>
    ) : (
      crntPage > 1 && (
        <span className="text-gray-500 text-sm bg-red-700 p-2.5 text-white rounded-md">
          No more posts to load
        </span>
      )
    )}
  </div>
); 
    
                    
}

export default function Blogs() {
  // usestate for this blog
  const [criminals, setCriminals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage , setCurrentPage] = useState(1);


  // Fetch Criminals function
  const fetchCriminals = async (countPage) => {
          try {
              const response = await fetch(`https://fakeapi.net/users/?page=${countPage}&limit=12`);
                  
                  if (!response.ok) {
                      throw new Error(`HTTP error! status: ${response.status}`);
                  }
                  
                  const data = await response.json();

                  console.log(data.data);
                  
                  setCriminals(data.data);
              } catch (error) {
                  console.error("Error fetching criminals:", error);
                  setError(error.message);
              } finally {
                  setLoading(false);
              }
          };

  useEffect(() => {
          fetchCriminals(currentPage);
  }, []); 


  // 
  

  if (loading) {
      return <div className="text-center py-10">Loading criminals data...</div>;
  }

  if (error) {
      return <div className="text-center py-10 text-red-500">Error: {error}</div>;
  }

  return (
      <div className={"container mx-auto px-4 py-10"}>
          <h2 className={`text-center ${compsCss.netitle}`}>Most Wanted Criminals</h2>
          
          {criminals.length > 0 ? (
              <>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                  {criminals.map((criminal) => (
                      <div key={criminal.id} className="bg-white rounded-lg shadow-md p-6">
                          <h3 className="text-xl font-bold">{criminal.name.firstname + " " + criminal.name.firstname}</h3>
                          <p className="text-gray-600 mt-2">Alias: {criminal.username || 'Unknown'}</p>
                          <p className="text-gray-600 mb-8">Crimes: {criminal.crimes?.join(', ') || 'Unknown'}</p>
                          {/*
                              <p className="text-gray-600">Reward: ${criminal.reward || '0'}</p>
                              <p className="text-gray-600 mt-2">Last Seen: {criminal.lastSeen || 'Unknown'}</p>
                          */
                          }
                          <Link href={"#"} className={"rounded-md bg-indigo-900 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"}>
                              <span>
                                  View Report
                              </span>
                          </Link>
                      </div>
                  ))}
              </div>
              {loadOrReloadPost(currentPage , setCurrentPage , fetchCriminals , criminals)}
              
              </>
          ) : (
              <p className="text-center mt-8">No criminals found</p>
          )}
      </div>
  );

}



