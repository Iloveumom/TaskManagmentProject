<template>
         <button class="rounded px-4 py-2" :class="['rounded-100 px-5 py-2' , varients[varient]??varients.default ]"> 
                <slot></slot>
        </button>  
</template>
<script setup>
        
        const varients = {
            default:'bg-gray-300 hover:bg-gray-500 hover:text-white text-gray-800',
            danger:'bg-red-500 text-white hover:bg-red-600 ',
            primary:'bg-blue-500 text-white hover:bg-blue-600',
            success:'bg-green-500 text-white hover:bg-green-600'
        }
        defineProps({
                varient:
                {
                        type: String,
                        default: 'default'  
                }
        })
</script>