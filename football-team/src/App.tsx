import { useState } from 'react'
import './App.css'
import { Users, Trophy, Plus, Trash2, Edit2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface Player {
  id: number
  name: string
  position: string
  number: number
  age: number
}

function App() {
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: 'John Smith', position: 'Goalkeeper', number: 1, age: 28 },
    { id: 2, name: 'Michael Johnson', position: 'Defender', number: 4, age: 26 },
    { id: 3, name: 'David Williams', position: 'Midfielder', number: 8, age: 24 },
    { id: 4, name: 'James Brown', position: 'Forward', number: 9, age: 25 },
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null)
  const [newPlayer, setNewPlayer] = useState({
    name: '',
    position: 'Forward',
    number: 0,
    age: 0
  })

  const positions = ['Goalkeeper', 'Defender', 'Midfielder', 'Forward']

  const handleAddPlayer = () => {
    if (newPlayer.name && newPlayer.number && newPlayer.age) {
      const player: Player = {
        id: Date.now(),
        name: newPlayer.name,
        position: newPlayer.position,
        number: newPlayer.number,
        age: newPlayer.age
      }
      setPlayers([...players, player])
      setNewPlayer({ name: '', position: 'Forward', number: 0, age: 0 })
      setIsAddDialogOpen(false)
    }
  }

  const handleEditPlayer = () => {
    if (editingPlayer) {
      setPlayers(players.map(p => p.id === editingPlayer.id ? editingPlayer : p))
      setEditingPlayer(null)
    }
  }

  const handleDeletePlayer = (id: number) => {
    setPlayers(players.filter(p => p.id !== id))
  }

  const getPositionColor = (position: string) => {
    switch (position) {
      case 'Goalkeeper': return 'bg-yellow-100 text-yellow-800'
      case 'Defender': return 'bg-blue-100 text-blue-800'
      case 'Midfielder': return 'bg-green-100 text-green-800'
      case 'Forward': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPositionCount = (position: string) => {
    return players.filter(p => p.position === position).length
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Trophy className="w-10 h-10" />
              <div>
                <h1 className="text-3xl font-bold">FC Thunder</h1>
                <p className="text-blue-100 text-sm">Team Management System</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold">{players.length}</div>
                <div className="text-xs text-blue-100">Players</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">2024</div>
                <div className="text-xs text-blue-100">Season</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {positions.map(position => (
            <Card key={position}>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">{position}s</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{getPositionCount(position)}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Players Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Team Roster
                </CardTitle>
                <CardDescription>Manage your team players and positions</CardDescription>
              </div>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Player
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Player</DialogTitle>
                    <DialogDescription>Enter the details of the new player</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        value={newPlayer.name}
                        onChange={(e) => setNewPlayer({ ...newPlayer, name: e.target.value })}
                        placeholder="Player name"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="position">Position</Label>
                      <Select
                        value={newPlayer.position}
                        onValueChange={(value) => setNewPlayer({ ...newPlayer, position: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {positions.map(pos => (
                            <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="number">Jersey Number</Label>
                      <Input
                        id="number"
                        type="number"
                        value={newPlayer.number || ''}
                        onChange={(e) => setNewPlayer({ ...newPlayer, number: parseInt(e.target.value) || 0 })}
                        placeholder="1-99"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="age">Age</Label>
                      <Input
                        id="age"
                        type="number"
                        value={newPlayer.age || ''}
                        onChange={(e) => setNewPlayer({ ...newPlayer, age: parseInt(e.target.value) || 0 })}
                        placeholder="Age"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleAddPlayer} className="bg-blue-600 hover:bg-blue-700">Add Player</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {players.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No players yet. Add your first player to get started!</p>
                </div>
              ) : (
                players.map(player => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                        {player.number}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{player.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPositionColor(player.position)}`}>
                            {player.position}
                          </span>
                          <span className="text-sm text-gray-500">Age: {player.age}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Dialog open={editingPlayer?.id === player.id} onOpenChange={(open) => !open && setEditingPlayer(null)}>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setEditingPlayer(player)}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit Player</DialogTitle>
                            <DialogDescription>Update player details</DialogDescription>
                          </DialogHeader>
                          {editingPlayer && (
                            <div className="grid gap-4 py-4">
                              <div className="grid gap-2">
                                <Label htmlFor="edit-name">Name</Label>
                                <Input
                                  id="edit-name"
                                  value={editingPlayer.name}
                                  onChange={(e) => setEditingPlayer({ ...editingPlayer, name: e.target.value })}
                                />
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="edit-position">Position</Label>
                                <Select
                                  value={editingPlayer.position}
                                  onValueChange={(value) => setEditingPlayer({ ...editingPlayer, position: value })}
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {positions.map(pos => (
                                      <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="edit-number">Jersey Number</Label>
                                <Input
                                  id="edit-number"
                                  type="number"
                                  value={editingPlayer.number}
                                  onChange={(e) => setEditingPlayer({ ...editingPlayer, number: parseInt(e.target.value) })}
                                />
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="edit-age">Age</Label>
                                <Input
                                  id="edit-age"
                                  type="number"
                                  value={editingPlayer.age}
                                  onChange={(e) => setEditingPlayer({ ...editingPlayer, age: parseInt(e.target.value) })}
                                />
                              </div>
                            </div>
                          )}
                          <DialogFooter>
                            <Button onClick={handleEditPlayer} className="bg-blue-600 hover:bg-blue-700">Save Changes</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeletePlayer(player.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          <p>© 2024 FC Thunder. Team Management System.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
