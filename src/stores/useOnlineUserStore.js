import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOnlineUserStore = defineStore('onlineUser', () => {
  const onlineCount = ref(0)
  let ws = null
  let heartbeatInterval = null
  let pongTimeout = null

  function connect() {
    ws = new WebSocket('ws://localhost:8080')

    ws.onopen = () => {
      console.log('WS connected')

      // 开始心跳，每30秒发ping
      heartbeatInterval = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'ping' }))
          // 10秒内没收到pong就重连
          pongTimeout = setTimeout(() => {
            console.warn('pong timeout, reconnecting...')
            ws.close()
          }, 10000)
        }
      }, 30000)
    }

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      if (data.type === 'onlineCount') {
        onlineCount.value = data.value
      } else if (data.type === 'pong') {
        clearTimeout(pongTimeout) // 收到pong，连接正常
      }
    }
    let reconnectAttempts = 0

    function reconnect() {
      const maxDelay = 30000 // 最大间隔30秒
      const delay = Math.min(3000 * Math.pow(2, reconnectAttempts), maxDelay)
      
      setTimeout(() => {
        connect()
        reconnectAttempts++
      }, delay)
    }

    ws.onclose = () => {
      console.log('WS closed, reconnecting in 3s...')
      clearInterval(heartbeatInterval)
      clearTimeout(pongTimeout)
      reconnect() // 使用退避算法
    }

    ws.onerror = (e) => {
      console.error('WS error', e)
      ws.close()
    }
  }

  connect()

  return { onlineCount }
})
