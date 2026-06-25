"""
Servicio de IA usando Google Gemini (nuevo SDK google-genai).
"""
from app.config import settings


def get_ai_recommendation(data: dict) -> str:
    if not settings.GEMINI_API_KEY:
        return build_fallback_recommendation(data)

    try:
        from google import genai

        client = genai.Client(api_key=settings.GEMINI_API_KEY)
        prompt = build_prompt(data)
        response = client.models.generate_content(
            model="gemini-2.0-flash",
            contents=prompt,
        )
        return response.text
    except Exception as e:
        return f"Error al consultar IA: {str(e)}. Usando recomendación básica.\n\n{build_fallback_recommendation(data)}"


def build_prompt(data: dict) -> str:
    return f"""
Eres un experto jardinero botánico con experiencia en IoT y agricultura de precisión.
Analiza los siguientes datos de un lote de cultivo y da recomendaciones personalizadas.

DATOS DEL LOTE:
- Planta: {data['planta_nombre']} (Tipo: {data['planta_tipo']})
- Descripción: {data['planta_descripcion']}
- Lote: {data['lote_nombre']}
- Estado actual: {data['estado']}
- Cantidad actual de plantas: {data['cantidad_actual']} (inicial: {data['cantidad_inicial']})

VALORES ÓPTIMOS CONFIGURADOS:
- Humedad óptima: {data['humedad_optima']}%
- Temperatura óptima: {data['temperatura_optima']}°C

VALORES REALES REGISTRADOS:
- Humedad promedio: {data['avg_humedad']}% (min: {data['min_humedad']}%, max: {data['max_humedad']}%)
- Temperatura promedio: {data['avg_temperatura']}°C (min: {data['min_temperatura']}°C, max: {data['max_temperatura']}°C)
- Total de riegos registrados: {data['total_riegos']}

Basado en estos datos, proporciona:
1. Un diagnóstico del estado actual del cultivo
2. Recomendaciones específicas de riego
3. Recomendaciones de temperatura/humedad
4. Consejos para la etapa de {data['estado']}
5. Alertas o advertencias si detectas algún problema

Responde en español con un tono amigable y profesional. Usa formato markdown.
"""


def build_fallback_recommendation(data: dict) -> str:
    nombre = data["planta_nombre"]
    estado = data["estado"]
    avg_hum = data["avg_humedad"]
    avg_temp = data["avg_temperatura"]
    hum_opt = data["humedad_optima"]
    temp_opt = data["temperatura_optima"]

    recomendaciones = []

    if avg_temp and temp_opt:
        if avg_temp > temp_opt + 3:
            recomendaciones.append(f"⚠️ La temperatura promedio ({avg_temp}°C) está por encima del óptimo ({temp_opt}°C). Considera ventilación adicional.")
        elif avg_temp < temp_opt - 3:
            recomendaciones.append(f"⚠️ La temperatura promedio ({avg_temp}°C) está por debajo del óptimo ({temp_opt}°C). Considera calefacción o cobertura.")
        else:
            recomendaciones.append(f"✅ La temperatura ({avg_temp}°C) está dentro del rango óptimo ({temp_opt}°C).")

    if avg_hum and hum_opt:
        if avg_hum < hum_opt - 10:
            recomendaciones.append(f"💧 La humedad ({avg_hum}%) está baja respecto al óptimo ({hum_opt}%). Aumenta la frecuencia de riego.")
        elif avg_hum > hum_opt + 10:
            recomendaciones.append(f"💧 La humedad ({avg_hum}%) está alta. Reduce el riego para evitar hongos.")
        else:
            recomendaciones.append(f"✅ La humedad ({avg_hum}%) está dentro del rango óptimo ({hum_opt}%).")

    rec_text = "\n".join(recomendaciones) if recomendaciones else "✅ Las condiciones actuales parecen adecuadas."

    return f"""
## Recomendación para {nombre}

**Estado actual:** {estado}

Los valores registrados indican:

{rec_text}

### Recomendaciones generales:
- Monitorea diariamente las lecturas de los sensores
- Mantén un registro de cambios en las plantas
- Revisa posibles plagas semanalmente
- Para la etapa de {estado}, asegura condiciones estables
"""
