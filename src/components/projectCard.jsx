'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function ProjectCard({ title, description, link, tags = [] }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700"
    >
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 dark:text-white">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>
        
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag, i) => (
              <span 
                key={i}
                className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        <Link
          href={"/"}
          className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  )
}