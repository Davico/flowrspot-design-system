import { Button } from "./components/Button/Button"
import { Card } from "./components/Card/Card"
import { Input } from "./components/Input/Input"
import { Badge } from "./components/Badge/Badge"
import "./styles/tokens.css"

export default function App() {
  return (
    <div style={{background:"var(--color-background)"}}>
      <h1>FlowrSpot Dashboard</h1>
      <Card title="Latest Sightings">
        <Input placeholder="Search flowers..." />
        <div>
          <Badge label="127 sightings" />
        </div>
        <Button>New Account</Button>
      </Card>
    </div>
  )
}