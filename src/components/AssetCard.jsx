import React from 'react'

const AssetCard = ({ asset }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold mb-2">
        {asset.title}
      </h2>

      <p className="text-gray-600 text-sm mb-3">
        {asset.description}
      </p>

      <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 text-xs rounded">
        {asset.type}
      </span>
    </div>
  )
}

export default AssetCard

