import json
from fastapi import APIRouter, WebSocket, WebSocketDisconnect

router = APIRouter(tags=["websocket"])

active_connections: dict[int, list[WebSocket]] = {}


@router.websocket("/ws/{lote_id}")
async def websocket_lote(websocket: WebSocket, lote_id: int):
    await websocket.accept()

    if lote_id not in active_connections:
        active_connections[lote_id] = []
    active_connections[lote_id].append(websocket)

    try:
        while True:
            data = await websocket.receive_text()
            # Echo received data back for now
            await websocket.send_text(data)
    except WebSocketDisconnect:
        if lote_id in active_connections:
            active_connections[lote_id].remove(websocket)
            if not active_connections[lote_id]:
                del active_connections[lote_id]


async def broadcast_sensor_data(lote_id: int, data: dict):
    if lote_id not in active_connections:
        return
    message = json.dumps(data)
    for connection in active_connections[lote_id]:
        try:
            await connection.send_text(message)
        except Exception:
            pass
