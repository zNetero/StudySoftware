import express, { type Request, type Response } from 'express';
import swaggerUi from 'swagger-ui-express';
import cors from 'cors';

const app = express()
const PORT = 3000;

//Middlewares
app.use(cors());
app.use(express.json());

//Swagger
const swaggerDocument = {
    openapi: '3.0.0',
    info: {
        title: 'Study API',
        version: '1.0.0',
        description: 'API para estudos',
    },
    paths: {
        '/health': {
            get: {
                summary: 'Verifica o status da API',
                responses: {
                    '200': {
                        description: 'API rodando com sucesso',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        status: { type: 'string' },
                                        message: { type: 'string' }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', message: 'Servidor está rodando' });
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Documentação do Swagger em http://localhost:${PORT}/api-docs`);
})


