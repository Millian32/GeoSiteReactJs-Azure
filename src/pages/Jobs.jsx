import { useParams } from 'react-router'
import { jobCategories } from '../data/jobs.js'
import NotFound from './NotFound.jsx'

export default function Jobs() {
  const { category } = useParams()
  const jobs = jobCategories.find((c) => c.slug === category)
  if (!jobs) return <NotFound />

  return (
    <>
      <title>{`List Of Jobs - ${jobs.title}`}</title>
      <h2>List Of Jobs - {jobs.title}</h2>
      <table className="jobs">
        <thead>
          <tr>
            <th>PROJECT</th>
            <th>CITY/STATE</th>
            <th>BORES</th>
          </tr>
        </thead>
        <tbody>
          {jobs.projects.map(([name, location, bores]) => (
            <tr key={name}>
              <td>{name}</td>
              <td>{location}</td>
              <td>{bores}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
