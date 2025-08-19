import { Facebook } from "lucide-react"

export function SocialMediaGroups() {
  const groups = [
    {
      name: "Programming Club",
      description: "Join our programming club for coding challenges, workshops, and collaborative projects",
      url: "https://www.facebook.com/groups/programmingclub.csebu",
      members: "500+ Members",
    },
    {
      name: "CSE Students' Welfare Association",
      description: "Official student welfare association for academic support and student activities",
      url: "https://www.facebook.com/groups/1563416103893522",
      members: "800+ Members",
    },
    {
      name: "CSE Family",
      description: "Connect with fellow CSE students, alumni, and faculty members in our community",
      url: "https://www.facebook.com/groups/464917290605590",
      members: "1200+ Members",
    },
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Join Our Community</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Connect with fellow students, participate in discussions, and stay updated with department activities
            through our Facebook groups
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {groups.map((group, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full mr-4">
                  <Facebook className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{group.name}</h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400">{group.members}</p>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{group.description}</p>

              <a
                href={group.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
              >
                <Facebook className="h-4 w-4 mr-2" />
                Join Group
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
