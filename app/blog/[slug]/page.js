"use-client";
// import { useRouter } from 'next/router'
 
export default function page({params}) {
  return <p>Post: {params.slug}</p>
}