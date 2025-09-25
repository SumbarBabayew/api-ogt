// const axios = require('axios');
const admin = require('../firebase-config')
require('dotenv').config()
const notification_options = {
    priority: "high",
    timeToLive: 60 * 60 * 24
};
exports.sendNotificationToTopic = (topic, title, body, image) => {
    try {
        const messages = [];
        messages.push({
            notification: {
                title: title,
                body: body
            },
            data: { image: image },
            topic: topic,
        });

        admin.messaging().sendAll(messages)
            .then((response) => {
                if (response.responses[0].success == true)
                    console.log("Order notification sent");
                // res.status(200).send({
                //     status: true,
                //     messages: 'send data compelete!'
                // });
            });
    } catch (error) {
        console.error(error)
        // res.status(500).send({
        //     status: false,
        //     messages: error.messages
        // });
    }
}
exports.sendNotification = (to, title, body, image) => {
    console.log('Trying to send notification');
    var notification = {
        title, body
    };
    var data = {};
    if (image) data.image = image;
    try {
        admin.messaging().send(
            {
                notification,
                data,
                token: to,
            }
        )
            .then((response) => {
                console.log("Notification sent to device")
                // res.status(200).send({
                //     status: true,
                //     messages: 'send data compelete!'
                // });
            });
    } catch (error) {
        console.error(error)
        // res.status(500).send({
        //     status: false,
        //     messages: error.messages
        // });
    }
}
