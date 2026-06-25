"""
Servicio MQTT para integración con sensores IoT (ESP32/ESP8266).
Se comunica con el broker Mosquitto para recibir lecturas de sensores en tiempo real.
"""
import json
import asyncio
import logging
from typing import Callable, Optional

from app.config import settings

logger = logging.getLogger(__name__)

mqtt_callbacks: dict[str, Callable] = {}
mqtt_client: Optional[object] = None


def on_connect(client, userdata, flags, reason_code, properties=None):
    logger.info(f"MQTT conectado: {reason_code}")
    client.subscribe("gardenos/sensors/#")
    client.subscribe("gardenos/control/#")


def on_message(client, userdata, msg):
    try:
        payload = json.loads(msg.payload.decode())
        topic = msg.topic
        logger.info(f"MQTT mensaje: topic={topic}, payload={payload}")

        for pattern, callback in mqtt_callbacks.items():
            if topic.startswith(pattern.replace("#", "")):
                callback(topic, payload)
    except Exception as e:
        logger.error(f"Error procesando mensaje MQTT: {e}")


def register_callback(pattern: str, callback: Callable):
    mqtt_callbacks[pattern] = callback


def start_mqtt():
    try:
        import paho.mqtt.client as mqtt

        client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
        client.username_pw_set(settings.MQTT_USER, settings.MQTT_PASS)
        client.on_connect = on_connect
        client.on_message = on_message

        client.connect_async(settings.MQTT_BROKER, settings.MQTT_PORT, 60)
        client.loop_start()
        logger.info("MQTT iniciado correctamente")
        return client
    except Exception as e:
        logger.warning(f"No se pudo conectar al broker MQTT: {e}. Ejecutando sin MQTT.")
        return None
