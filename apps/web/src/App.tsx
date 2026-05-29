import { Button, LucideProvider } from '@workspace/ui'
import { IconHome } from '@workspace/ui/icons'

function App() {
  return (
    <LucideProvider size={16}>
      <Button>123</Button>
      <IconHome />
      <div className="font-bold text-blue-500">111</div>
    </LucideProvider>
  )
}

export default App
