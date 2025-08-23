"use client"
import { useEffect, useState } from "react"
import { SearchableSelect } from "@/components/searchable-select"
import useGetPost from "@/hooks/useGetPost"

interface Post {
  post: string
}

export default function Home() {
  const [selectedValue, setSelectedValue] = useState<string>("")
  const [postData, setPostData] = useState<Post[]>([])

  const { callGetPostData } = useGetPost()

  useEffect(() => {
    if (!selectedValue) return

    const fetchPosts = async () => {
      try {
        const posts: Post[] = await callGetPostData(selectedValue)
        setPostData(posts)
      } catch (err) {
        console.error("Error fetching posts:", err)
        setPostData([])
      }
    }

    fetchPosts()
  }, [selectedValue])

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-md mx-auto space-y-6">
        <SearchableSelect
          value={selectedValue}
          onValueChange={setSelectedValue}
          placeholder="Search technologies..."
        />
      </div>

      {postData.length > 0 && (
        <div className="max-w-3xl mx-auto mt-10">
          <h2 className="text-2xl font-bold mb-4">Fetched Posts:</h2>
          <ul className="space-y-4">
            {postData.map((item, index) => (
              <li key={index} className="p-4 bg-white rounded-lg shadow">
                {item.post}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
