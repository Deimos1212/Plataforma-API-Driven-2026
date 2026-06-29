const amqp = require('amqplib');

let channel;

async function connectRabbitMQ() {

    const connection =
        await amqp.connect(
            'amqp://localhost'
        );

    channel =
        await connection.createChannel();

    await channel.assertQueue(
        'usuarios'
    );

    channel.consume(
    'usuarios',
    (msg) => {

        if (msg !== null) {

            console.log(
                'Mensaje recibido:',
                msg.content.toString()
            );

            channel.ack(msg);

        }

    }
);

    console.log(
        'RabbitMQ conectado'
    );

}

function getChannel() {
    return channel;
}

module.exports = {
    connectRabbitMQ,
    getChannel
};