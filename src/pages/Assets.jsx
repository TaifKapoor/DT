import React, { useEffect, useState } from 'react'
import AssetCard from '../components/AssetCard'

const Assets = () => {
  const [assetList, setAssetList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        const formattedAssets = data.slice(0, 12).map((item) => ({
          id: item.id,
          title: item.title,
          description: item.body,
          type: "article",
        }))

        setAssetList(formattedAssets)
        setLoading(false)
      })
      .catch((err) => {
        console.error("Error fetching assets:", err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <p className="p-6 text-gray-600">Loading assets...</p>
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">
        Dynamic Assets
      </h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {assetList.map((item) => (
          <AssetCard key={item.id} asset={item} />
        ))}
      </div>
    </div>
  )
}

export default Assets