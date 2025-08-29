import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()


const app = express()
app.use(express.json())
app.use(cors())


app.get("/usuarios", async (req, res) => {
  const users = await prisma.user.findMany()
  res.status(200).json(users)
})


app.post('/usuarios', async (req, res) => {
    const user = await prisma.user.create({
        data: {
            email: req.body.email,
            age: req.body.age,
            name: req.body.name
        }
    })

    res.status(201).json(user)
})


app.put('/usuarios', async (req, res) => {


    const user = await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            email: req.body.email,
            age: req.body.age,
            name: req.body.name
        }
    })

    console.log(user)


    res.status(201).json(user)
})

app.delete('/usuarios/:id', async (req, res) => {
  try {
    console.log("ID recebido:", req.params.id); // 👀
    const user = await prisma.user.delete({
      where: { id: req.params.id }
    });
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao deletar usuário" });
  }
});

    app.listen(3000)

/*
//toropa5824
//bCRpIJiwYdOca6Ss*/

//wecan22866@0tires.com
//sccp1910gG

// gabrielsousamarall
//rXWQyOykLIKqZAgB

