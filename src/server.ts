import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify();

server.register(cors, {
  origin: "*"
})

const teams = [
  {
    id: 1,
    name: "McLaren",
    base: "Woking, United Kingdom",
  },
  {
    id: 2,
    name: "Mercedes",
    base: "Brackley, United Kingdom",
  },
  {
    id: 3,
    name: "Red Bull Racing",
    base: "Milton Keynes, United Kingdom",
  },
  {
    id: 4,
    name: "Ferrari",
    base: "Maranello, Italy",
  },
  {
    id: 5,
    name: "Aston Martin",
    base: "Silverstone, United Kingdom",
  },
  {
    id: 6,
    name: "Alpine",
    base: "Enstone, United Kingdom",
  },
  {
    id: 7,
    name: "Williams",
    base: "Grove, United Kingdom",
  },
  {
    id: 8,
    name: "Kick Sauber",
    base: "Hinwil, Switzerland",
  },
  {
    id: 9,
    name: "Haas",
    base: "Kannapolis, United States",
  },
  {
    id: 10,
    name: "RB (Visa Cash App RB Formula One Team)",
    base: "Faenza, Italy",
  },
];

const drivers = [
  {
    id: 1,
    name: "Max Verstappen",
    team: "Red Bull Racing",
  },
  {
    id: 2,
    name: "Lewis Hamilton",
    team: "Ferrari",
  },
  {
    id: 3,
    name: "Lando Norris",
    team: "McLaren",
  },
  {
    id: 4,
    name: "George Russell",
    team: "Mercedes",
  },
  {
    id: 5,
    name: "Charles Leclerc",
    team: "Ferrari",
  },
  {
    id: 6,
    name: "Oscar Piastri",
    team: "McLaren",
  },
  {
    id: 7,
    name: "Sergio Pérez",
    team: "Red Bull Racing",
  },
  {
    id: 8,
    name: "Fernando Alonso",
    team: "Aston Martin",
  },
  {
    id: 9,
    name: "Lance Stroll",
    team: "Aston Martin",
  },
  {
    id: 10,
    name: "Esteban Ocon",
    team: "Alpine",
  },
  {
    id: 11,
    name: "Pierre Gasly",
    team: "Alpine",
  },
  {
    id: 12,
    name: "Alexander Albon",
    team: "Williams",
  },
  {
    id: 13,
    name: "Logan Sargeant",
    team: "Williams",
  },
  {
    id: 14,
    name: "Valtteri Bottas",
    team: "Kick Sauber",
  },
  {
    id: 15,
    name: "Zhou Guanyu",
    team: "Kick Sauber",
  },
  {
    id: 16,
    name: "Kevin Magnussen",
    team: "Haas",
  },
  {
    id: 17,
    name: "Nico Hülkenberg",
    team: "Haas",
  },
  {
    id: 18,
    name: "Yuki Tsunoda",
    team: "RB",
  },
  {
    id: 19,
    name: "Daniel Ricciardo",
    team: "RB",
  },
];

server.get("/teams", async (req, res) => {
  res.type("application/json").code(200);

  return { teams };
});

server.get("/drivers", async (req, res) => {
  res.type("application/json").code(200);

  return { drivers };
});

interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>("/drivers/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const driver = drivers.find((d) => d.id === id);

  if (!driver) {
    res.type("application/json").code(404);
    return { message: "Driver not found" };
  } else {
    res.type("application/json").code(200);
    return { driver };
  }
});

server.listen({ port: 3333 }, () => {
  console.log("Server is running on http://localhost:3333");
});
